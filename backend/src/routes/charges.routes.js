import { Router } from "express";
import pool from "../db/pool.js";
import { authenticate } from "../middlewares/auth.js";
import {
  AppError,
  isValidDateOnly,
  parseId,
  requireFields,
} from "../utils/errors.js";

const router = Router();
router.use(authenticate);

const chargeQuery =
  "SELECT ch.id, ch.client_id, ch.description, ch.expired_date, " +
  "ch.value, ch.status, c.name FROM charges ch " +
  "JOIN clients c ON c.id = ch.client_id";

function chargeValues(body) {
  requireFields(body, [
    "client_id",
    "description",
    "expired_date",
    "value",
    "status",
  ]);
  const clientId = parseId(body.client_id, "client_id");
  const description = String(body.description).trim();
  const value = Number(body.value);
  const status = String(body.status);

  if (!description) {
    throw new AppError(400, "description", "Informe uma descrição.");
  }
  if (!isValidDateOnly(String(body.expired_date))) {
    throw new AppError(400, "expired_date", "Informe uma data válida.");
  }
  if (!Number.isSafeInteger(value) || value < 1) {
    throw new AppError(400, "value", "O valor deve ser informado em centavos.");
  }
  if (!["Pago", "Pendente"].includes(status)) {
    throw new AppError(400, "status", "Status de cobrança inválido.");
  }
  return [clientId, description, body.expired_date, value, status];
}

async function ensureClientBelongsToUser(clientId, userId) {
  const result = await pool.query(
    "SELECT id FROM clients WHERE id = $1 AND user_id = $2",
    [clientId, userId]
  );
  if (!result.rows[0]) {
    throw new AppError(404, "client_id", "Cliente não encontrado.");
  }
}

router.get("/charges", async (request, response) => {
  const result = await pool.query(
    chargeQuery + " WHERE c.user_id = $1 ORDER BY ch.expired_date, ch.id",
    [request.user.id]
  );
  return response.json(result.rows);
});

router.get("/charges/:id", async (request, response) => {
  const id = parseId(request.params.id);
  const result = await pool.query(
    chargeQuery + " WHERE c.user_id = $1 AND ch.id = $2",
    [request.user.id, id]
  );
  if (!result.rows[0]) {
    throw new AppError(404, "global", "Cobrança não encontrada.");
  }
  return response.json([result.rows[0]]);
});

router.post("/charges", async (request, response) => {
  const values = chargeValues(request.body || {});
  await ensureClientBelongsToUser(values[0], request.user.id);

  const result = await pool.query(
    "INSERT INTO charges (client_id, description, expired_date, value, status) " +
      "VALUES ($1, $2, $3, $4, $5) " +
      "RETURNING id, client_id, description, expired_date, value, status",
    values
  );
  const client = await pool.query("SELECT name FROM clients WHERE id = $1", [
    values[0],
  ]);
  return response.status(201).json({
    ...result.rows[0],
    name: client.rows[0].name,
  });
});

router.put("/charges/:id", async (request, response) => {
  const id = parseId(request.params.id);
  const values = chargeValues(request.body || {});
  await ensureClientBelongsToUser(values[0], request.user.id);

  const result = await pool.query(
    "UPDATE charges ch " +
      "SET client_id = $1, description = $2, expired_date = $3, " +
      "value = $4, status = $5, updated_at = NOW() " +
      "FROM clients c " +
      "WHERE ch.id = $6 AND c.id = ch.client_id AND c.user_id = $7 " +
      "RETURNING ch.id, ch.client_id, ch.description, ch.expired_date, " +
      "ch.value, ch.status",
    [...values, id, request.user.id]
  );
  if (!result.rows[0]) {
    throw new AppError(404, "global", "Cobrança não encontrada.");
  }

  const client = await pool.query("SELECT name FROM clients WHERE id = $1", [
    values[0],
  ]);
  return response.json({ ...result.rows[0], name: client.rows[0].name });
});

router.delete("/charges/:id", async (request, response) => {
  const id = parseId(request.params.id);
  const result = await pool.query(
    "SELECT ch.status, ch.expired_date >= " +
      "(NOW() AT TIME ZONE 'America/Sao_Paulo')::date AS is_upcoming " +
      "FROM charges ch JOIN clients c ON c.id = ch.client_id " +
      "WHERE ch.id = $1 AND c.user_id = $2",
    [id, request.user.id]
  );
  const charge = result.rows[0];

  if (!charge) {
    throw new AppError(404, "global", "Cobrança não encontrada.");
  }
  if (charge.status !== "Pendente" || !charge.is_upcoming) {
    throw new AppError(409, "global", "Esta cobrança não pode ser excluída.");
  }

  await pool.query("DELETE FROM charges WHERE id = $1", [id]);
  return response.status(204).send();
});

export default router;
