import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const adminEmail = "consultoriadolucas@gmail.com";
  const adminPasswordHash = await bcrypt.hash("visil2026", 10);

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      name: "Lucas Vinícius da Silva",
      email: adminEmail,
      passwordHash: adminPasswordHash,
      role: "admin",
    },
  });

  const course = await prisma.course.upsert({
    where: { id: 1 },
    update: {},
    create: {
      title: "Apostila - Curso de Informática Intermediária (Fase 2)",
      description: "Conteúdo teórico e prático de gestão comercial, PDV e operação de vendas.",
      objectives: JSON.stringify([
        "Compreender o fluxo completo de uma operação de vendas",
        "Operar um sistema de PDV com segurança",
        "Aplicar rotinas de gestão comercial no dia a dia",
      ]),
    },
  });

  const module1 = await prisma.module.upsert({
    where: { id: 1 },
    update: {},
    create: { courseId: course.id, title: "1. Introdução", orderIndex: 0 },
  });

  const module2 = await prisma.module.upsert({
    where: { id: 2 },
    update: {},
    create: { courseId: course.id, title: "2. Módulos 1 e 2 - Gestão Comercial e PDV", orderIndex: 1 },
  });

  const lesson1 = await prisma.lesson.upsert({
    where: { id: 1 },
    update: {},
    create: {
      moduleId: module1.id,
      title: "Boas-vindas ao curso",
      textContent: JSON.stringify([{ type: "text", content: "Bem-vindo ao curso de Informática Intermediária." }]),
      orderIndex: 0,
    },
  });

  const lesson2 = await prisma.lesson.upsert({
    where: { id: 2 },
    update: {},
    create: {
      moduleId: module2.id,
      title: "Operação de Vendas",
      textContent: JSON.stringify([
        { type: "text", content: "Nesta aula você aprenderá o passo a passo da operação de vendas no PDV." },
      ]),
      orderIndex: 0,
    },
  });

  await prisma.question.upsert({
    where: { id: 1 },
    update: {},
    create: {
      lessonId: lesson1.id,
      promptText: "Qual o objetivo principal deste curso?",
      optionsJson: JSON.stringify(["Aprender informática básica", "Aprender gestão comercial e PDV", "Aprender contabilidade"]),
      correctOption: 1,
    },
  });

  await prisma.question.upsert({
    where: { id: 2 },
    update: {},
    create: {
      lessonId: lesson2.id,
      promptText: "O que deve ser conferido antes de finalizar uma venda no PDV?",
      optionsJson: JSON.stringify(["Nada, pode finalizar direto", "Os itens e o valor total", "Apenas o nome do cliente"]),
      correctOption: 1,
    },
  });

  console.log("Seed concluído. Admin:", adminEmail, "/ senha: visil2026");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
