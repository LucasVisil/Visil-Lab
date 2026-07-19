import type { FastifyInstance } from "fastify";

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

interface VideoBody {
  videoUrl: string;
}

interface ImageBody {
  imageUrl: string;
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
    const { videoUrl } = req.body;
    if (!videoUrl?.trim()) return reply.code(400).send({ error: "URL do vídeo é obrigatória" });
    const lesson = await fastify.prisma.lesson.update({
      where: { id: Number(req.params.id) },
      data: { videoUrl },
    });
    return reply.send(lesson);
  });

  fastify.post<{ Params: { id: string }; Body: ImageBody }>("/lessons/:id/image", async (req, reply) => {
    const { imageUrl } = req.body;
    if (!imageUrl?.trim()) return reply.code(400).send({ error: "URL da imagem é obrigatória" });
    const lesson = await fastify.prisma.lesson.update({
      where: { id: Number(req.params.id) },
      data: { imageUrl },
    });
    return reply.send(lesson);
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
