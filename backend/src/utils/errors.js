export class AppError extends Error {
  constructor(status, id, message) {
    super(message);
    this.status = status;
    this.id = id;
  }
}

export function errorHandler(error, request, response, next) {
  if (response.headersSent) return next(error);

  if (error.code === "23505") {
    const constraint = error.constraint || "";
    let id = "global";
    let message = "Já existe um cadastro com esses dados.";

    if (constraint.includes("email")) {
      id = "email";
      message = "E-mail já cadastrado.";
    } else if (constraint.includes("cpf")) {
      id = "cpf";
      message = "CPF já cadastrado.";
    }

    return response.status(409).json({ id, message });
  }

  if (error.code === "23503" || error.code === "23514") {
    return response
      .status(400)
      .json({ id: "global", message: "Os dados informados são inválidos." });
  }

  const status = error.status || 500;
  const id = error.id || "global";
  const message =
    status >= 500
      ? "Ocorreu um erro interno. Tente novamente."
      : error.message;

  if (status >= 500) console.error(error);
  return response.status(status).json({ id, message });
}

export function requireFields(body, fields) {
  for (const field of fields) {
    if (
      body[field] === undefined ||
      body[field] === null ||
      String(body[field]).trim() === ""
    ) {
      throw new AppError(400, field, "Preencha todos os campos obrigatórios.");
    }
  }
}

export function parseId(value, field = "id") {
  const id = Number(value);
  if (!Number.isSafeInteger(id) || id < 1) {
    throw new AppError(400, field, "Identificador inválido.");
  }
  return id;
}

export function normalizeEmail(value) {
  return String(value || "").trim().toLowerCase();
}

export function isValidDateOnly(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return false;
  }

  const parts = value.split("-").map(Number);
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  return (
    date.getUTCFullYear() === parts[0] &&
    date.getUTCMonth() === parts[1] - 1 &&
    date.getUTCDate() === parts[2]
  );
}
