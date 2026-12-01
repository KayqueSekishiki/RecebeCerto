import cors from "cors";
import express from "express";
import helmet from "helmet";
import authRoutes from "./routes/auth.routes.js";
import chargeRoutes from "./routes/charges.routes.js";
import clientRoutes from "./routes/clients.routes.js";
import userRoutes from "./routes/users.routes.js";
import { AppError, errorHandler } from "./utils/errors.js";

const app = express();
const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:3000")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.disable("x-powered-by");
app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new AppError(403, "origin", "Origem não permitida."));
    },
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/health", (request, response) => {
  response.json({ status: "ok", app: "RecebeCerto API" });
});

app.use(authRoutes);
app.use(userRoutes);
app.use(clientRoutes);
app.use(chargeRoutes);

app.use((request, response) => {
  response.status(404).json({ id: "not_found", message: "Rota não encontrada." });
});
app.use(errorHandler);

export default app;
