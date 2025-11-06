import * as developerService from "../services/developer-service";
import * as skillService from "../services/skill-service";
import * as projectService from "../services/project-service";
import developerData from "../utils.ts/developer-data";
import skillsData from "../utils.ts/skills-data";
import projectsData from "../utils.ts/projects-data";
import ConflictException from "../exceptions/conflict-exception";

export async function seed() {
  const developer = await developerService.getDeveloper();
  if (!developer) await developerService.createDeveloper(developerData);

  await Promise.all(
    skillsData.map(async (skill) => {
      try {
        await skillService.createSkill(skill);
      } catch (error) {
        if (error instanceof ConflictException) {
          console.info(
            `Skill ${skill.name} already exists. Skipping creation.`
          );
        }
      }
    })
  );

  await Promise.all(
    projectsData.map(async (project) => {
      try {
        await projectService.createProject(project);
      } catch (error) {
        if (error instanceof ConflictException) {
          console.info(
            `Project ${project.title} already exists. Skipping creation.`
          );
        }
      }
    })
  );
}
