import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../db/pool.js";
import {
  AppError,
  normalizeEmail,
  requireFields,
} from "../utils/errors.js";

const router = Router();

router.post("/user", async (request, response) => {
  const body = request.body || {};
  requireFields(body, ["name", "email", "password"]);

  const name = String(body.name).trim();
  const email = normalizeEmail(body.email);
  const password = String(body.password);

  if (!email.includes("@")) {
    throw new AppError(400, "email", "Informe um e-mail válido.");
  }
  if (password.length < 8) {
    throw new AppError(400, "password", "A senha deve ter ao menos 8 caracteres.");
  }
  if (body.confirmPassword && body.confirmPassword !== password) {
    throw new AppError(400, "password", "As senhas informadas são diferentes.");
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const result = await pool.query(
    "INSERT INTO users (name, email, password_hash) " +
      "VALUES ($1, $2, $3) RETURNING id, name, email, cpf, phone",
    [name, email, passwordHash]
  );
  return response.status(201).json(result.rows[0]);
});

router.post("/login", async (request, response) => {
  const body = request.body || {};
  requireFields(body, ["email", "password"]);

  const email = normalizeEmail(body.email);
  const result = await pool.query(
    "SELECT id, name, email, password_hash FROM users WHERE LOWER(email) = $1",
    [email]
  );
  const user = result.rows[0];

  if (!user || !(await bcrypt.compare(String(body.password), user.password_hash))) {
    throw new AppError(401, "global", "E-mail ou senha inválidos.");
  }

  const token = jwt.sign(
    { sub: String(user.id) },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "7d" }
  );
  return response.json({ token });
});

export default router;
