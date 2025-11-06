import prisma from "../lib/prisma";
import { Project } from "../types/project";

export async function findAll() {
  return await prisma.project.findMany({
    include: {
      technologies: true,
    },
  });
}

export async function findByTitle(title: string) {
  return await prisma.project.findUnique({
    where: {
      title,
    },
  });
}

export async function create(data: Project) {
  return await prisma.project.create({ data });
}

export async function update(id: string, data: Project) {
  return await prisma.project.update({
    where: { id },
    data,
  });
}

export async function remove(id: string) {
  return await prisma.project.delete({ where: { id } });
}
