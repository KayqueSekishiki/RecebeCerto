import jwt from "jsonwebtoken";
import { AppError } from "../utils/errors.js";

export function authenticate(request, response, next) {
  const authorization = request.get("authorization") || "";
  const token = authorization.startsWith("Bearer ")
    ? authorization.slice(7)
    : "";

  if (!token) {
    return next(new AppError(401, "global", "Faça login para continuar."));
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    const userId = Number(payload.sub);
    if (!Number.isSafeInteger(userId) || userId < 1) {
      throw new Error("Invalid token subject");
    }
    request.user = { id: userId };
    return next();
  } catch {
    return next(
      new AppError(401, "global", "Sua sessão expirou. Entre novamente.")
    );
  }
}
