import { Project } from "../types/project";

const projectsData: (Project & { technologies: string[] })[] = [
  {
    title: "Dental Clinic",
    description:
      "Um projeto simples de gerenciamento de horários de uma clínica odontológica para um Trabalho de Conclusão de Disciplina (TCD). O projeto completo foi construído com backend em Node e frontend em React, ambos utilizando Typescript.",
    githubUrl: "https://github.com/IgoorSouza/dental-clinic",
    technologies: [
      "Typescript",
      "Node",
      "Express",
      "Prisma",
      "React",
      "Vite",
      "PostgreSQL",
    ],
  },
  {
    title: "Job Finder",
    description:
      "Uma aplicação para busca de vagas de emprego, criada para transformar ideias em código.",
    githubUrl: "https://github.com/IgoorSouza/job-finder",
    technologies: [
      "React",
      "React Router DOM",
      "Express",
      "Sequelize",
      "SQLite3",
      "Typescript",
      "Tailwind CSS",
    ],
  },
  {
    title: "Todo List",
    description:
      "Uma aplicação completa de lista de tarefas, com front-end e back-end, que pode ser executada facilmente com Docker.",
    githubUrl: "https://github.com/IgoorSouza/todo-list",
    technologies: [
      "React",
      "Node.js",
      "Express",
      "Typescript",
      "Prisma",
      "Tailwind CSS",
      "Docker",
    ],
  },
  {
    title: "Netflix Landing Page",
    description:
      "Uma recriação da página inicial da Netflix, demonstrando habilidades em design responsivo e manipulação de layout. Existem duas versões, uma com Tailwind CSS e outra sem.",
    githubUrl: "https://github.com/IgoorSouza/netflix-landing-page",
    technologies: ["React", "Vite", "Tailwind CSS"],
  },
];

export default projectsData;
