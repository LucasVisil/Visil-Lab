import { randomUUID } from "node:crypto";
import { createWriteStream } from "node:fs";
import { unlink } from "node:fs/promises";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import type { FastifyInstance } from "fastify";
import { ACCEPTED_MIMES, UPLOADS_DIR, extensionForMime } from "../lib/uploads.js";

interface CourseBody {
  title: string;
  description: string;
  coverUrl?: string;
  objectives?: string[];
}

interface ModuleBody {
  courseId: number;
  title: string;
  orderIndex: number;
}

interface LessonBody {
  moduleId: number;
  title: string;
  textContent: string;
  videoUrl?: string;
  imageUrl?: string;
  orderIndex: number;
}

// null/"" limpam a mídia da aula — é assim que o painel remove vídeo e imagem.
interface VideoBody {
  videoUrl: string | null;
}

interface ImageBody {
  imageUrl: string | null;
}

interface QuestionBody {
  lessonId: number;
  promptText: string;
  options: string[];
  correctOption: number;
}

export default async function adminRoutes(fastify: FastifyInstance) {
  fastify.addHook("preHandler", fastify.requireAdmin);

  // Courses
  fastify.get("/courses", async (_req, reply) => {
    const courses = await fastify.prisma.course.findMany({ orderBy: { createdAt: "asc" } });
    return reply.send(courses);
  });

  fastify.post<{ Body: CourseBody }>("/courses", async (req, reply) => {
    const { title, description, coverUrl, objectives } = req.body;
    if (!title?.trim()) return reply.code(400).send({ error: "Título é obrigatório" });
    const course = await fastify.prisma.course.create({
      data: {
        title,
        description: description ?? "",
        coverUrl,
        objectives: objectives ? JSON.stringify(objectives) : undefined,
      },
    });
    return reply.code(201).send(course);
  });

  fastify.put<{ Params: { id: string }; Body: Partial<CourseBody> }>("/courses/:id", async (req, reply) => {
    const { title, description, coverUrl, objectives } = req.body;
    if (title !== undefined && !title.trim()) {
      return reply.code(400).send({ error: "Título é obrigatório" });
    }
    const course = await fastify.prisma.course.update({
      where: { id: Number(req.params.id) },
      data: {
        ...(title !== undefined ? { title } : {}),
        ...(description !== undefined ? { description } : {}),
        ...(coverUrl !== undefined ? { coverUrl: coverUrl || null } : {}),
        ...(objectives !== undefined ? { objectives: JSON.stringify(objectives) } : {}),
      },
    });
    return reply.send(course);
  });

  // Cascade do schema remove módulos, aulas, questões e progresso junto.
  fastify.delete<{ Params: { id: string } }>("/courses/:id", async (req, reply) => {
    await fastify.prisma.course.delete({ where: { id: Number(req.params.id) } });
    return reply.code(204).send();
  });

  // Modules + lessons tree, for the cascading select in the media management screen
  fastify.get<{ Params: { courseId: string } }>("/courses/:courseId/tree", async (req, reply) => {
    const modules = await fastify.prisma.module.findMany({
      where: { courseId: Number(req.params.courseId) },
      orderBy: { orderIndex: "asc" },
      include: { lessons: { orderBy: { orderIndex: "asc" }, include: { questions: true } } },
    });
    return reply.send(modules);
  });

  fastify.post<{ Body: ModuleBody }>("/modules", async (req, reply) => {
    const { courseId, title, orderIndex } = req.body;
    if (!title?.trim() || !courseId) return reply.code(400).send({ error: "Dados inválidos" });
    const module = await fastify.prisma.module.create({ data: { courseId, title, orderIndex } });
    return reply.code(201).send(module);
  });

  fastify.put<{ Params: { id: string }; Body: Partial<ModuleBody> }>("/modules/:id", async (req, reply) => {
    const module = await fastify.prisma.module.update({ where: { id: Number(req.params.id) }, data: req.body });
    return reply.send(module);
  });

  fastify.delete<{ Params: { id: string } }>("/modules/:id", async (req, reply) => {
    await fastify.prisma.module.delete({ where: { id: Number(req.params.id) } });
    return reply.code(204).send();
  });

  // Lessons
  fastify.post<{ Body: LessonBody }>("/lessons", async (req, reply) => {
    const { moduleId, title, textContent, videoUrl, imageUrl, orderIndex } = req.body;
    if (!title?.trim() || !moduleId) return reply.code(400).send({ error: "Dados inválidos" });
    const lesson = await fastify.prisma.lesson.create({
      data: { moduleId, title, textContent: textContent ?? "", videoUrl, imageUrl, orderIndex },
    });
    return reply.code(201).send(lesson);
  });

  fastify.put<{ Params: { id: string }; Body: Partial<LessonBody> }>("/lessons/:id", async (req, reply) => {
    const lesson = await fastify.prisma.lesson.update({ where: { id: Number(req.params.id) }, data: req.body });
    return reply.send(lesson);
  });

  fastify.delete<{ Params: { id: string } }>("/lessons/:id", async (req, reply) => {
    await fastify.prisma.lesson.delete({ where: { id: Number(req.params.id) } });
    return reply.code(204).send();
  });

  // Dedicated media-association endpoint (admin media management screen)
  fastify.post<{ Params: { id: string }; Body: VideoBody }>("/lessons/:id/video", async (req, reply) => {
    const videoUrl = req.body.videoUrl?.trim() || null;
    const lesson = await fastify.prisma.lesson.update({
      where: { id: Number(req.params.id) },
      data: { videoUrl },
    });
    return reply.send(lesson);
  });

  fastify.post<{ Params: { id: string }; Body: ImageBody }>("/lessons/:id/image", async (req, reply) => {
    const imageUrl = req.body.imageUrl?.trim() || null;
    const lesson = await fastify.prisma.lesson.update({
      where: { id: Number(req.params.id) },
      data: { imageUrl },
    });
    return reply.send(lesson);
  });

  // Upload de imagem: grava em UPLOADS_DIR e devolve a aula já apontando
  // para /api/uploads/<arquivo>.
  fastify.post<{ Params: { id: string } }>("/lessons/:id/image/upload", async (req, reply) => {
    const lessonId = Number(req.params.id);
    const lesson = await fastify.prisma.lesson.findUnique({ where: { id: lessonId } });
    if (!lesson) return reply.code(404).send({ error: "Aula não encontrada" });

    const file = await req.file();
    if (!file) return reply.code(400).send({ error: "Nenhum arquivo enviado" });

    const extension = extensionForMime(file.mimetype);
    if (!extension) {
      return reply.code(415).send({
        error: `Formato não suportado (${file.mimetype}). Aceitos: ${ACCEPTED_MIMES.join(", ")}`,
      });
    }

    const filename = `${randomUUID()}${extension}`;
    const destination = path.join(UPLOADS_DIR, filename);
    await pipeline(file.file, createWriteStream(destination));

    // O multipart trunca silenciosamente ao passar do limite; sem esta checagem
    // a aula ficaria apontando para uma imagem corrompida.
    if (file.file.truncated) {
      await unlink(destination).catch(() => {});
      return reply.code(413).send({ error: "Imagem acima do limite de 5 MB" });
    }

    const updated = await fastify.prisma.lesson.update({
      where: { id: lessonId },
      data: { imageUrl: `/api/uploads/${filename}` },
    });
    return reply.send(updated);
  });

  // Questions
  fastify.post<{ Body: QuestionBody }>("/questions", async (req, reply) => {
    const { lessonId, promptText, options, correctOption } = req.body;
    if (!promptText?.trim() || !Array.isArray(options) || options.length < 2) {
      return reply.code(400).send({ error: "Pergunta e ao menos duas opções são obrigatórias" });
    }
    const question = await fastify.prisma.question.create({
      data: { lessonId, promptText, optionsJson: JSON.stringify(options), correctOption },
    });
    return reply.code(201).send(question);
  });

  fastify.put<{ Params: { id: string }; Body: Partial<QuestionBody> }>("/questions/:id", async (req, reply) => {
    const { options, ...rest } = req.body;
    const question = await fastify.prisma.question.update({
      where: { id: Number(req.params.id) },
      data: { ...rest, ...(options ? { optionsJson: JSON.stringify(options) } : {}) },
    });
    return reply.send(question);
  });

  fastify.delete<{ Params: { id: string } }>("/questions/:id", async (req, reply) => {
    await fastify.prisma.question.delete({ where: { id: Number(req.params.id) } });
    return reply.code(204).send();
  });
}
