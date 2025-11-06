import ConflictException from "../exceptions/conflict-exception";
import * as projectRepository from "../repositories/project-repository";
import * as projectTechnologyService from "../services/project-technology-service";
import { Project } from "../types/project";

export async function getProjects() {
  return await projectRepository.findAll();
}

export async function getProjectByTitle(title: string) {
  return await projectRepository.findByTitle(title);
}

export async function createProject(
  projectData: Project & { technologies?: string[] }
) {
  const existingProject = await projectRepository.findByTitle(
    projectData.title
  );

  if (existingProject) {
    throw new ConflictException(
      `Project with title ${projectData.title} already exists.`
    );
  }

  const project = await projectRepository.create({
    title: projectData.title,
    description: projectData.description,
    githubUrl: projectData.githubUrl,
  });

  if (projectData.technologies) {
    const technologies = await Promise.all(
      projectData.technologies.map(async (technology) => {
        const projectTechnology =
          await projectTechnologyService.getProjectTechnologyByNameAndProjectId(
            technology,
            project.id
          );

        if (projectTechnology) return projectTechnology;

        return await projectTechnologyService.createProjectTechnology({
          name: technology,
          projectId: project.id,
        });
      })
    );

    return { ...project, technologies };
  }

  return project;
}

export async function updateProject(
  id: string,
  projectData: Project & {
    technologies?: string[];
    technologiesToRemove?: string[];
  }
) {
  const project = await projectRepository.update(id, {
    title: projectData.title,
    description: projectData.description,
    githubUrl: projectData.githubUrl,
  });

  if (projectData.technologies) {
    await Promise.all(
      projectData.technologies.map(async (technology) => {
        const projectTechnology =
          await projectTechnologyService.getProjectTechnologyByNameAndProjectId(
            technology,
            project.id
          );

        if (projectTechnology) return projectTechnology;

        return await projectTechnologyService.createProjectTechnology({
          name: technology,
          projectId: project.id,
        });
      })
    );
  }

  if (projectData.technologiesToRemove) {
    await Promise.all(
      projectData.technologiesToRemove.map(async (technologyId) => {
        await projectTechnologyService.removeProjectTechnology(technologyId);
      })
    );
  }

  return {
    ...project,
    technologies:
      await projectTechnologyService.getProjectTechnologiesByProjectId(
        project.id
      ),
  };
}

export async function removeProject(id: string) {
  await projectRepository.remove(id);
}
