import * as projectTechnologyRepository from "../repositories/project-technology-repository";
import { ProjectTechnology } from "../types/project-technology";

export async function getProjectTechnologyByNameAndProjectId(
  name: string,
  projectId: string
) {
  return await projectTechnologyRepository.findByNameAndProjectId(
    name,
    projectId
  );
}

export async function getProjectTechnologiesByProjectId(projectId: string) {
  return await projectTechnologyRepository.findByProjectId(projectId);
}

export async function createProjectTechnology(
  projectTechnology: ProjectTechnology
) {
  return await projectTechnologyRepository.create(projectTechnology);
}

export async function removeProjectTechnology(id: string) {
  return await projectTechnologyRepository.remove(id);
}
