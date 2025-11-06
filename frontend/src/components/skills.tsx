import React, { useState, type FormEvent } from "react";
import type { Skill } from "../types/skill";
import SkillForm from "./skill-form";
import toast from "react-hot-toast";
import DeletionConfirmationModal from "./deletion-confirmation-modal";

interface AddSkillModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (e: FormEvent) => Promise<void>;
  newSkillName: string;
  setNewSkillName: (name: string) => void;
  newSkillIconUrl: string;
  setNewSkillIconUrl: (url: string) => void;
  isSubmitting: boolean;
}

const AddSkillModal: React.FC<AddSkillModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  newSkillName,
  setNewSkillName,
  newSkillIconUrl,
  setNewSkillIconUrl,
  isSubmitting,
}) => {
  if (!isOpen) return null;

  return (
    <SkillForm
      newSkillName={newSkillName}
      setNewSkillName={setNewSkillName}
      newSkillIconUrl={newSkillIconUrl}
      setNewSkillIconUrl={setNewSkillIconUrl}
      isSubmitting={isSubmitting}
      handleSubmit={onSubmit}
      handleCloseModal={onClose}
    />
  );
};

interface SkillsProps {
  skills: Skill[];
  onAddSkill: (name: string, iconUrl: string) => Promise<void>;
  onRemoveSkill: (id: string) => Promise<void>;
}

const Skills: React.FC<SkillsProps> = ({
  skills,
  onAddSkill,
  onRemoveSkill,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newSkillName, setNewSkillName] = useState("");
  const [newSkillIconUrl, setNewSkillIconUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [skillToRemove, setSkillToRemove] = useState<Skill | null>(null);

  const [menuOpenId, setMenuOpenId] = useState<string | null>(null);

  const handleOpenModal = () => {
    setIsModalOpen(true);
    setNewSkillName("");
    setNewSkillIconUrl("");
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleRemove = async () => {
    try {
      await onRemoveSkill(skillToRemove!.id);
      setMenuOpenId(null);
      setSkillToRemove(null);
    } catch (err) {
      toast.error("Ocorreu um erro ao remover a habilidade.");
      console.error(err);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (newSkillName.trim() === "" || newSkillIconUrl.trim() === "") {
      toast.error("Todos os campos são obrigatórios.");
      return;
    }

    setIsSubmitting(true);

    try {
      await onAddSkill(newSkillName, newSkillIconUrl);
      handleCloseModal();
    } catch (err: any) {
      if (err.response && err.response.status === 409) {
        toast.error(`A habilidade ${newSkillName} já existe no portfólio.`);
      } else {
        toast.error("Erro ao adicionar habilidade. Tente novamente.");
        console.error(err);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleMenu = (id: string) => {
    setMenuOpenId(menuOpenId === id ? null : id);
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
    <section id="skills" className="section">
      <div className="container">
        <h2>💎 Minhas Tecnologias</h2>

        <div className="skill-grid">
          {skills.map((skill) => (
            <div key={skill.id} className="skill-item">
              <img src={skill.iconUrl} alt={skill.name} />
              <span>{skill.name}</span>

              <div className="dropdown-menu-container">
                <button
                  className="menu-icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleMenu(skill.id);
                  }}
                >
                  &#x22EE;
                </button>

                {menuOpenId === skill.id && (
                  <div className="dropdown-menu visible">
                    <button onClick={() => setSkillToRemove(skill)}>
                      Remover habilidade
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          <div
            className="skill-item add-skill-item"
            style={{ cursor: "pointer" }}
            onClick={handleOpenModal}
          >
            <img
              src="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCIgdmlld0JveD0iMCAwIDI0IDI0IiBmaWxsPSJub25lIiBzdHJva2U9ImN1cnJlbnRDb2xvciIgc3Ryb2tlLXdpZHRoPSIyIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiIGNsYXNzPSJsdWNpZGUgbHVjaWRlLXBsdXMtaWNvbiBsdWNpZGUtcGx1cyI+PHBhdGggZD0iTTUgMTJoMTQiLz48cGF0aCBkPSJNMTIgNXYxNCIvPjwvc3ZnPg=="
              alt="Adicionar competência"
            />
            <span>Adicionar</span>
          </div>
        </div>
      </div>

      <AddSkillModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
        newSkillName={newSkillName}
        setNewSkillName={setNewSkillName}
        newSkillIconUrl={newSkillIconUrl}
        setNewSkillIconUrl={setNewSkillIconUrl}
        isSubmitting={isSubmitting}
      />

      {skillToRemove && (
        <DeletionConfirmationModal
          modalTitle="Excluir Habilidade"
          skillOrProjectName={skillToRemove.name}
          onClose={() => setSkillToRemove(null)}
          onConfirmation={handleRemove}
        />
      )}
    </section>
  );
};

export default Skills;
