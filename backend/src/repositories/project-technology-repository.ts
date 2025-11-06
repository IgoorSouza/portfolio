import prisma from "../lib/prisma";
import { ProjectTechnology } from "../types/project-technology";

export async function findByNameAndProjectId(name: string, projectId: string) {
  return await prisma.projectTechnology.findUnique({
    where: {
      name_projectId: {
        name,
        projectId,
      },
    },
  });
}

export async function findByProjectId(projectId: string) {
  return await prisma.projectTechnology.findMany({ where: { projectId } });
}

export async function create(data: ProjectTechnology) {
  return await prisma.projectTechnology.create({ data });
}

export async function remove(id: string) {
  return await prisma.projectTechnology.delete({ where: { id } });
}
