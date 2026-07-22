import fp from "fastify-plugin";
import jwt from "@fastify/jwt";
import type { FastifyInstance, FastifyRequest, FastifyReply } from "fastify";

export interface JwtUser {
  id: number;
  role: "student" | "admin";
}

declare module "@fastify/jwt" {
  interface FastifyJWT {
    payload: JwtUser;
    user: JwtUser;
  }
}

declare module "fastify" {
  interface FastifyInstance {
    authenticate: (req: FastifyRequest, reply: FastifyReply) => Promise<void>;
    optionalAuth: (req: FastifyRequest) => Promise<void>;
    requireAdmin: (req: FastifyRequest, reply: FastifyReply) => Promise<void>;
  }
}

export default fp(async (fastify: FastifyInstance) => {
  fastify.register(jwt, {
    secret: process.env.JWT_SECRET ?? "visil-dev-secret-change-in-production",
  });

  fastify.decorate("authenticate", async (req: FastifyRequest, reply: FastifyReply) => {
    try {
      await req.jwtVerify();
    } catch (err) {
      reply.code(401).send({ error: "Não autenticado" });
    }
  });

  // Conteúdo dos cursos é público: se vier um token válido usamos o progresso
  // salvo na conta, senão a requisição segue como visitante (req.user undefined).
  fastify.decorate("optionalAuth", async (req: FastifyRequest) => {
    try {
      await req.jwtVerify();
    } catch {
      // visitante sem conta — segue sem req.user
    }
  });

  fastify.decorate("requireAdmin", async (req: FastifyRequest, reply: FastifyReply) => {
    try {
      await req.jwtVerify();
    } catch {
      return reply.code(401).send({ error: "Não autenticado" });
    }
    if (req.user.role !== "admin") {
      return reply.code(403).send({ error: "Acesso restrito ao administrador" });
    }
  });
});
