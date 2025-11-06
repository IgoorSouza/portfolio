import React, { useState, type FormEvent, useEffect } from "react";
import type { Project } from "../types/project";
import toast from "react-hot-toast";

interface ProjectFormProps {
  initialProject?: Project | null;
  onClose: () => void;
  onSave: (
    id: string | undefined,
    title: string,
    description: string,
    githubUrl: string,
    technologies: string[],
    technologiesToRemove: string[]
  ) => Promise<void>;
}

const ProjectForm: React.FC<ProjectFormProps> = ({
  initialProject,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState(initialProject?.title || "");
  const [description, setDescription] = useState(
    initialProject?.description || ""
  );
  const [githubUrl, setGithubUrl] = useState(initialProject?.githubUrl || "");
  const [techInput, setTechInput] = useState("");
  const [currentTechnologies, setCurrentTechnologies] = useState<string[]>(
    initialProject?.technologies.map((t) => t.name) || []
  );
  const [technologiesToRemove, setTechnologiesToRemove] = useState<string[]>(
    []
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (initialProject) {
      setTechnologiesToRemove([]);
    }
  }, [initialProject]);

  const handleAddTech = (e: FormEvent) => {
    e.preventDefault();
    const newTech = techInput.trim();
    if (newTech && !currentTechnologies.includes(newTech)) {
      setCurrentTechnologies([...currentTechnologies, newTech]);
      setTechInput("");
    }
  };

  const handleRemoveTech = (tech: string) => {
    setCurrentTechnologies(currentTechnologies.filter((t) => t !== tech));

    if (initialProject) {
      const techToRemove = initialProject.technologies.find(
        (t) => t.name === tech
      );
      if (techToRemove) {
        setTechnologiesToRemove((prev) => [...prev, techToRemove.id]);
      }
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (
      title.trim() === "" ||
      description.trim() === "" ||
      githubUrl.trim() === ""
    ) {
      toast.error("Título, descrição e URL do GitHub são obrigatórios.");
      return;
    }

    setIsSubmitting(true);

    try {
      await onSave(
        initialProject?.id,
        title,
        description,
        githubUrl,
        currentTechnologies,
        technologiesToRemove
      );
      onClose();
    } catch (err: any) {
      if (err.response && err.response.status === 409) {
        toast.error(`O projeto ${title} já existe no portfólio.`);
      } else {
        console.error(err);
        toast.error(
          `Erro ao ${
            initialProject ? "atualizar" : "adicionar"
          } projeto. Tente novamente.`
        );
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const modalTitle = initialProject
    ? "Editar Projeto"
    : "Adicionar Novo Projeto";
  const submitText = initialProject ? "Salvar Edição" : "Adicionar Projeto";

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{modalTitle}</h3>
          <button className="close-button" onClick={onClose}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Título do Projeto:</label>
            <input
              type="text"
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              disabled={isSubmitting}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="description">Descrição:</label>
            <textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isSubmitting}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="githubUrl">URL do GitHub:</label>
            <input
              type="url"
              id="githubUrl"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              disabled={isSubmitting}
              required
            />
          </div>

          <div className="form-group">
            <label>Tecnologias:</label>
            <div className="tech-input-group">
              <input
                type="text"
                placeholder="Ex: React, Node.js"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                disabled={isSubmitting}
              />
              <button
                type="button"
                onClick={handleAddTech}
                disabled={isSubmitting || !techInput.trim()}
              >
                Adicionar
              </button>
            </div>
            <div className="tech-list">
              {currentTechnologies.map((tech) => (
                <span key={tech} className="tech-tag">
                  {tech}
                  <button type="button" onClick={() => handleRemoveTech(tech)}>
                    &times;
                  </button>
                </span>
              ))}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="submit-button"
          >
            {isSubmitting
              ? `${initialProject ? "Salvando" : "Adicionando"}...`
              : submitText}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ProjectForm;
