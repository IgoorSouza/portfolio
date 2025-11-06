import type { ProjectTechnology } from "./project-technology";

export interface Project {
  id: string;
  title: string;
  description: string;
  githubUrl: string;
  technologies: ProjectTechnology[];
}