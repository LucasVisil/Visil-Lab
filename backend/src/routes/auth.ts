import type { FastifyInstance } from "fastify";
import bcrypt from "bcryptjs";

interface RegisterBody {
  name: string;
  email: string;
  password: string;
}

interface LoginBody {
  email: string;
  password: string;
}

export default async function authRoutes(fastify: FastifyInstance) {
  fastify.post<{ Body: RegisterBody }>("/register", async (req, reply) => {
    const { name, email, password } = req.body;

    if (!name?.trim() || !email?.trim() || !password || password.length < 6) {
      return reply.code(400).send({ error: "Dados inválidos. Senha deve ter ao menos 6 caracteres." });
    }

    const existing = await fastify.prisma.user.findUnique({ where: { email } });
    if (existing) {
      return reply.code(409).send({ error: "E-mail já cadastrado" });
    }

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await fastify.prisma.user.create({
      data: { name, email, passwordHash },
    });

    const token = fastify.jwt.sign({ id: user.id, role: user.role as "student" | "admin" });
    return reply.code(201).send({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  });

  fastify.post<{ Body: LoginBody }>("/login", async (req, reply) => {
    const { email, password } = req.body;

    const user = await fastify.prisma.user.findUnique({ where: { email } });
    if (!user) {
      return reply.code(401).send({ error: "Credenciais inválidas" });
    }

    const valid = await bcrypt.compare(password, user.passwordHash);
    if (!valid) {
      return reply.code(401).send({ error: "Credenciais inválidas" });
    }

    const token = fastify.jwt.sign({ id: user.id, role: user.role as "student" | "admin" });
    return reply.send({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  });

  fastify.get("/me", { preHandler: fastify.authenticate }, async (req, reply) => {
    const user = await fastify.prisma.user.findUnique({ where: { id: req.user.id } });
    if (!user) return reply.code(404).send({ error: "Usuário não encontrado" });
    return reply.send({ id: user.id, name: user.name, email: user.email, role: user.role });
  });
}
