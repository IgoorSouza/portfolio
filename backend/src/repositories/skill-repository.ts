import prisma from "../lib/prisma";
import { Skill } from "../types/skill";

export async function findAll() {
  return await prisma.skill.findMany();
}

export async function findByName(name: string) {
  return await prisma.skill.findUnique({
    where: {
      name,
    },
  });
}

export async function create(data: Skill) {
  return await prisma.skill.create({ data });
}

export async function remove(id: string) {
  return await prisma.skill.delete({ where: { id } });
}
