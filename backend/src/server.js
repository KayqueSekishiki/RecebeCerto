import "dotenv/config";
import app from "./app.js";
import pool from "./db/pool.js";

const port = Number(process.env.PORT || 4000);

if (!process.env.DATABASE_URL) {
  throw new Error("Defina DATABASE_URL antes de iniciar a API.");
}
if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
  throw new Error("Defina JWT_SECRET com pelo menos 32 caracteres.");
}

const server = app.listen(port, () => {
  console.log("RecebeCerto API disponível na porta " + port + ".");
});

async function shutdown() {
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
