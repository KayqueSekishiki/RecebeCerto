import { Router } from "express";
import pool from "../db/pool.js";
import { authenticate } from "../middlewares/auth.js";
import { AppError, parseId } from "../utils/errors.js";
import { validateClientValues } from "../utils/clientValidation.js";

const router = Router();
router.use(authenticate);

const clientFields = [
  "name",
  "email",
  "cpf",
  "phone",
  "cep",
  "address",
  "complement",
  "neighborhood",
  "city",
  "uf",
];

async function clientValues(body) {
  const values = validateClientValues(body, clientFields);
  const cep = values[4];
  if (!cep) return values;

  try {
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`, {
      signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error("Falha ao consultar o CEP.");
    const result = await response.json();
    if (result.erro) {
      throw new AppError(400, "cep", "CEP não encontrado. Confira os números.");
    }
    return values;
  } catch (error) {
    if (error instanceof AppError) throw error;
    throw new AppError(
      503,
      "cep",
      "Não foi possível validar o CEP agora. Tente novamente."
    );
  }
}

const clientWithChargesQuery =
  "SELECT c.id, c.user_id, c.name, c.email, c.cpf, c.phone, c.cep, " +
  "c.address, c.complement, c.neighborhood, c.city, c.uf, " +
  "COALESCE(JSON_AGG(JSON_BUILD_OBJECT(" +
  "'id', ch.id, 'client_id', ch.client_id, 'description', ch.description, " +
  "'expired_date', ch.expired_date, 'value', ch.value, 'status', ch.status" +
  ") ORDER BY ch.id) FILTER (WHERE ch.id IS NOT NULL), '[]'::json) AS charges " +
  "FROM clients c LEFT JOIN charges ch ON ch.client_id = c.id";

router.get("/clients", async (request, response) => {
  const result = await pool.query(
    clientWithChargesQuery +
      " WHERE c.user_id = $1 GROUP BY c.id ORDER BY c.name",
    [request.user.id]
  );
  return response.json(result.rows);
});

router.get("/clients/:id", async (request, response) => {
  const id = parseId(request.params.id);
  const result = await pool.query(
    clientWithChargesQuery +
      " WHERE c.user_id = $1 AND c.id = $2 GROUP BY c.id",
    [request.user.id, id]
  );
  if (!result.rows[0]) {
    throw new AppError(404, "global", "Cliente não encontrado.");
  }
  return response.json(result.rows[0]);
});

router.post("/clients", async (request, response) => {
  const values = await clientValues(request.body || {});
  const columns = clientFields.join(", ");
  const placeholders = clientFields
    .map((field, index) => "$" + (index + 2))
    .join(", ");
  const result = await pool.query(
    "INSERT INTO clients (user_id, " +
      columns +
      ") VALUES ($1, " +
      placeholders +
      ") RETURNING id, user_id, " +
      columns,
    [request.user.id, ...values]
  );
  return response.status(201).json({ ...result.rows[0], charges: [] });
});

router.put("/clients/:id", async (request, response) => {
  const id = parseId(request.params.id);
  const values = await clientValues(request.body || {});
  const assignments = clientFields
    .map((field, index) => field + " = $" + (index + 1))
    .join(", ");
  const result = await pool.query(
    "UPDATE clients SET " +
      assignments +
      ", updated_at = NOW() WHERE id = $" +
      (values.length + 1) +
      " AND user_id = $" +
      (values.length + 2) +
      " RETURNING id, user_id, " +
      clientFields.join(", "),
    [...values, id, request.user.id]
  );
  if (!result.rows[0]) {
    throw new AppError(404, "global", "Cliente não encontrado.");
  }
  return response.json(result.rows[0]);
});

export default router;
