import Fastify from "fastify";
import cors from "@fastify/cors";
import multipart from "@fastify/multipart";
import fastifyStatic from "@fastify/static";
import prismaPlugin from "./plugins/prisma.js";
import { UPLOADS_DIR, ensureUploadsDir } from "./lib/uploads.js";
import authPlugin from "./plugins/auth.js";
import authRoutes from "./routes/auth.js";
import lessonsRoutes from "./routes/lessons.js";
import adminRoutes from "./routes/admin.js";

export async function buildApp() {
  const app = Fastify({ logger: true });

  // Em produção o Netlify faz proxy de /api/* para cá, então a chamada é
  // server-side e nem passa por CORS. CORS_ORIGINS cobre o acesso direto ao
  // domínio do Railway (ex.: testes, ou um front hospedado em outro lugar).
  const extraOrigins = (process.env.CORS_ORIGINS ?? "")
    .split(",")
    .map((origin) => origin.trim())
    .filter(Boolean);

  await app.register(cors, {
    origin: [/^http:\/\/localhost:\d+$/, /^http:\/\/127\.0\.0\.1:\d+$/, ...extraOrigins],
  });

  await app.register(multipart, {
    limits: { fileSize: 5 * 1024 * 1024, files: 1 }, // 5 MB por imagem
  });

  // Servido sob /api para que o mesmo proxy do frontend (dev e Netlify)
  // alcance as imagens enviadas, sem precisar de outra regra de redirect.
  await ensureUploadsDir();
  await app.register(fastifyStatic, {
    root: UPLOADS_DIR,
    prefix: "/api/uploads/",
  });

  await app.register(prismaPlugin);
  await app.register(authPlugin);

  await app.register(authRoutes, { prefix: "/api/auth" });
  await app.register(lessonsRoutes, { prefix: "/api" });
  await app.register(adminRoutes, { prefix: "/api/admin" });

  app.get("/health", async () => ({ status: "ok" }));

  return app;
}
