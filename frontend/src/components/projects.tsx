import React, { useState } from "react";
import type { Project } from "../types/project";
import ProjectForm from "./project-form";
import toast from "react-hot-toast";
import DeletionConfirmationModal from "./deletion-confirmation-modal";

interface ProjectsProps {
  projects: Project[];
  onAddProject: (
    title: string,
    description: string,
    githubUrl: string,
    technologies: string[]
  ) => Promise<void>;
  onUpdateProject: (
    id: string,
    title: string,
    description: string,
    githubUrl: string,
    technologies: string[],
    technologiesToRemove: string[]
  ) => Promise<void>;
  onRemoveProject: (id: string) => Promise<void>;
}

const Projects: React.FC<ProjectsProps> = ({
  projects,
  onAddProject,
  onUpdateProject,
  onRemoveProject,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [projectToEdit, setProjectToEdit] = useState<Project | null>(null);
  const [projectToRemove, setProjectToRemove] = useState<Project | null>(null);
  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);

  const handleOpenModal = (project: Project | null = null) => {
    setProjectToEdit(project);
    setIsModalOpen(true);
    setMenuOpenId(null);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setProjectToEdit(null);
  };

  const toggleMenu = (id: string) => {
    setMenuOpenId(menuOpenId === id ? null : id);
  };

  const handleRemove = async () => {
    try {
      await onRemoveProject(projectToRemove!.id);
      setMenuOpenId(null);
      setProjectToRemove(null);
    } catch (err) {
      toast.error("Ocorreu um erro ao remover o projeto.");
      console.error(err);
    }
  };

  const handleSave = async (
    id: string | undefined,
    title: string,
    description: string,
    githubUrl: string,
    technologies: string[],
    technologiesToRemove: string[]
  ) => {
    if (id) {
      await onUpdateProject(
        id,
        title,
        description,
        githubUrl,
        technologies,
        technologiesToRemove
      );
    } else {
      await onAddProject(title, description, githubUrl, technologies);
    }
  };

  React.useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (
        menuOpenId &&
        event.target instanceof HTMLElement &&
        !event.target.closest(".dropdown-menu-container")
      ) {
        setMenuOpenId(null);
      }
    };

    document.addEventListener("mousedown", handleDocumentClick);
    return () => {
      document.removeEventListener("mousedown", handleDocumentClick);
    };
  }, [menuOpenId]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2>👨‍💻 Meus Projetos</h2>

        <div className="project-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-techs">
                {project.technologies.map((tech) => (
                  <span key={tech.id}>{tech.name}</span>
                ))}
              </div>

              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link"
              >
                Ver no GitHub
              </a>

              <div className="dropdown-menu-container project-menu">
                <button
                  className="menu-icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleMenu(project.id);
                  }}
                >
                  &#x22EE;
                </button>

                {menuOpenId === project.id && (
                  <div className="dropdown-menu visible">
                    <button onClick={() => handleOpenModal(project)}>
                      Editar projeto
                    </button>
                    <button
                      onClick={() => setProjectToRemove(project)}
                      className="delete-button"
                    >
                      Remover projeto
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          <div
            className="project-card add-project-card"
            style={{
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
            }}
            onClick={() => handleOpenModal(null)}
          >
            <img
              src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0OCIgaGVpZ2h0PSI0OCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLXBsdXMtaWNvbiBsdWNpZGUtcGx1cyI+PHBhdGggZD0iTTUgMTJoMTQiLz48cGF0aCBkPSJNMTIgNXYxNCIvPjwvc3ZnPg=="
              alt="Adicionar projeto"
              style={{
                width: "48px",
                height: "48px",
                stroke: "var(--primary-color)",
              }}
            />
            <span
              style={{
                marginTop: "10px",
                fontWeight: 600,
                color: "var(--primary-color)",
              }}
            >
              Adicionar Projeto
            </span>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <ProjectForm
          initialProject={projectToEdit}
          onClose={handleCloseModal}
          onSave={handleSave}
        />
      )}

      {projectToRemove && (
        <DeletionConfirmationModal
          modalTitle="Excluir Projeto"
          skillOrProjectName={projectToRemove.title}
          onClose={() => setProjectToRemove(null)}
          onConfirmation={handleRemove}
        />
      )}
    </section>
  );
};

export default Projects;
