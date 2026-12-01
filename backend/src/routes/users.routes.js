import { Router } from "express";
import bcrypt from "bcryptjs";
import pool from "../db/pool.js";
import { authenticate } from "../middlewares/auth.js";
import {
  AppError,
  normalizeEmail,
  requireFields,
} from "../utils/errors.js";

const router = Router();
const publicUserFields = "id, name, email, cpf, phone";

router.get("/user", authenticate, async (request, response) => {
  const result = await pool.query(
    "SELECT " + publicUserFields + " FROM users WHERE id = $1",
    [request.user.id]
  );
  if (!result.rows[0]) {
    throw new AppError(404, "global", "Usuário não encontrado.");
  }
  return response.json(result.rows[0]);
});

router.put("/user", authenticate, async (request, response) => {
  const body = request.body || {};
  requireFields(body, ["name", "email"]);

  const name = String(body.name).trim();
  const email = normalizeEmail(body.email);
  const cpf = body.cpf ? String(body.cpf).trim() : null;
  const phone = body.phone ? String(body.phone).trim() : null;
  const password = body.password ? String(body.password) : "";

  if (!email.includes("@")) {
    throw new AppError(400, "email", "Informe um e-mail válido.");
  }
  if (password && password.length < 8) {
    throw new AppError(400, "password", "A senha deve ter ao menos 8 caracteres.");
  }

  const values = [name, email, cpf, phone];
  let query =
    "UPDATE users SET name = $1, email = $2, cpf = $3, phone = $4, updated_at = NOW()";
  if (password) {
    values.push(await bcrypt.hash(password, 12));
    query += ", password_hash = $5";
  }
  values.push(request.user.id);
  query +=
    " WHERE id = $" + values.length + " RETURNING " + publicUserFields;

  const result = await pool.query(query, values);
  if (!result.rows[0]) {
    throw new AppError(404, "global", "Usuário não encontrado.");
  }
  return response.json(result.rows[0]);
});

export default router;
