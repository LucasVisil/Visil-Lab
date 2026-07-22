// Carrega o .env antes de qualquer import que instancie o Prisma Client.
// O Client não lê .env sozinho em runtime — só a CLI do Prisma faz isso.
import "dotenv/config";
import { buildApp } from "./app.js";

const port = Number(process.env.PORT ?? 3333);

buildApp()
  .then((app) => app.listen({ port, host: "0.0.0.0" }))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
