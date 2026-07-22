import type { FastifyInstance } from "fastify";

interface AnswerBody {
  answers: { questionId: number; selectedOption: number }[];
}

async function getOrderedLessonIds(fastify: FastifyInstance, courseId: number) {
  const modules = await fastify.prisma.module.findMany({
    where: { courseId },
    orderBy: { orderIndex: "asc" },
    include: { lessons: { orderBy: { orderIndex: "asc" } } },
  });
  return modules.flatMap((m) => m.lessons.map((l) => l.id));
}

export default async function lessonsRoutes(fastify: FastifyInstance) {
  fastify.get("/courses", async (_req, reply) => {
    const courses = await fastify.prisma.course.findMany({
      orderBy: { createdAt: "asc" },
      include: { modules: { include: { lessons: true } } },
    });
    return reply.send(
      courses.map((c) => ({
        id: c.id,
        title: c.title,
        description: c.description,
        coverUrl: c.coverUrl,
        moduleCount: c.modules.length,
        lessonCount: c.modules.reduce((acc, m) => acc + m.lessons.length, 0),
      }))
    );
  });

  fastify.get<{ Params: { id: string } }>(
    "/courses/:id",
    { preHandler: fastify.optionalAuth },
    async (req, reply) => {
      const courseId = Number(req.params.id);
      const userId = req.user?.id ?? null;
      const course = await fastify.prisma.course.findUnique({
        where: { id: courseId },
        include: { modules: { orderBy: { orderIndex: "asc" }, include: { lessons: { orderBy: { orderIndex: "asc" } } } } },
      });
      if (!course) return reply.code(404).send({ error: "Curso não encontrado" });

      const orderedIds = await getOrderedLessonIds(fastify, courseId);
      const completedRows = userId
        ? await fastify.prisma.studentProgress.findMany({
            where: { userId, lessonId: { in: orderedIds }, completed: true },
          })
        : [];
      const completedSet = new Set(completedRows.map((r) => r.lessonId));

      // Visitante sem conta: devolvemos tudo destravado e o desbloqueio
      // sequencial é reaplicado no navegador a partir do progresso local.
      let unlockedReached = false;
      const statusMap = new Map<number, "completed" | "unlocked" | "locked">();
      for (const id of orderedIds) {
        if (!userId) {
          statusMap.set(id, "unlocked");
        } else if (completedSet.has(id)) {
          statusMap.set(id, "completed");
        } else if (!unlockedReached) {
          statusMap.set(id, "unlocked");
          unlockedReached = true;
        } else {
          statusMap.set(id, "locked");
        }
      }

      const progressPercent = orderedIds.length === 0 ? 0 : Math.round((completedSet.size / orderedIds.length) * 100);

      return reply.send({
        id: course.id,
        title: course.title,
        description: course.description,
        coverUrl: course.coverUrl,
        objectives: course.objectives ? (JSON.parse(course.objectives) as string[]) : [],
        progressPercent,
        modules: course.modules.map((m) => ({
          id: m.id,
          title: m.title,
          orderIndex: m.orderIndex,
          lessons: m.lessons.map((l) => ({
            id: l.id,
            title: l.title,
            orderIndex: l.orderIndex,
            status: statusMap.get(l.id) ?? "locked",
          })),
        })),
      });
    }
  );

  fastify.get<{ Params: { id: string } }>(
    "/lessons/:id",
    { preHandler: fastify.optionalAuth },
    async (req, reply) => {
      const lessonId = Number(req.params.id);
      const userId = req.user?.id ?? null;
      const lesson = await fastify.prisma.lesson.findUnique({
        where: { id: lessonId },
        include: { module: true, questions: true },
      });
      if (!lesson) return reply.code(404).send({ error: "Aula não encontrada" });

      const orderedIds = await getOrderedLessonIds(fastify, lesson.module.courseId);
      const completedRows = userId
        ? await fastify.prisma.studentProgress.findMany({
            where: { userId, lessonId: { in: orderedIds }, completed: true },
          })
        : [];
      const completedSet = new Set(completedRows.map((r) => r.lessonId));
      const idx = orderedIds.indexOf(lessonId);
      const isUnlocked =
        !userId || idx === 0 || completedSet.has(orderedIds[idx - 1] ?? -1) || completedSet.has(lessonId);

      if (!isUnlocked) {
        return reply.code(403).send({ error: "Esta aula ainda está bloqueada" });
      }

      return reply.send({
        id: lesson.id,
        title: lesson.title,
        textContent: lesson.textContent,
        videoUrl: lesson.videoUrl,
        imageUrl: lesson.imageUrl,
        completed: completedSet.has(lessonId),
        prevLessonId: orderedIds[idx - 1] ?? null,
        nextLessonId: orderedIds[idx + 1] ?? null,
        questions: lesson.questions.map((q) => ({
          id: q.id,
          promptText: q.promptText,
          options: JSON.parse(q.optionsJson) as string[],
        })),
      });
    }
  );

  fastify.post<{ Params: { id: string }; Body: AnswerBody }>(
    "/lessons/:id/complete",
    { preHandler: fastify.optionalAuth },
    async (req, reply) => {
      const lessonId = Number(req.params.id);
      const userId = req.user?.id ?? null;
      const lesson = await fastify.prisma.lesson.findUnique({
        where: { id: lessonId },
        include: { questions: true },
      });
      if (!lesson) return reply.code(404).send({ error: "Aula não encontrada" });

      const answers = req.body?.answers ?? [];
      const results = lesson.questions.map((q) => {
        const given = answers.find((a) => a.questionId === q.id);
        return { questionId: q.id, correct: given?.selectedOption === q.correctOption };
      });

      const allCorrect = results.every((r) => r.correct);
      if (lesson.questions.length > 0 && !allCorrect) {
        return reply.code(200).send({ completed: false, results });
      }

      // Sem conta o acerto é devolvido normalmente, mas quem guarda a
      // conclusão é o navegador do visitante (localStorage).
      if (userId) {
        await fastify.prisma.studentProgress.upsert({
          where: { userId_lessonId: { userId, lessonId } },
          create: { userId, lessonId, completed: true, completedAt: new Date() },
          update: { completed: true, completedAt: new Date() },
        });
      }

      return reply.send({ completed: true, results });
    }
  );
}
