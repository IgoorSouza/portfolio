import { type FormEvent } from "react";

interface SkillFormProps {
  newSkillName: string;
  setNewSkillName: (name: string) => void;
  newSkillIconUrl: string;
  setNewSkillIconUrl: (url: string) => void;
  isSubmitting: boolean;
  handleSubmit: (e: FormEvent) => Promise<void>;
  handleCloseModal: () => void;
}

export default function SkillForm({
  newSkillName,
  setNewSkillName,
  newSkillIconUrl,
  setNewSkillIconUrl,
  isSubmitting,
  handleSubmit,
  handleCloseModal,
}: SkillFormProps) {
  return (
    <div className="modal-overlay" onClick={handleCloseModal}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Adicionar Nova Tecnologia</h3>
          <button className="close-button" onClick={handleCloseModal}>
            &times;
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="skillName">Nome da Tecnologia:</label>
            <input
              type="text"
              id="skillName"
              value={newSkillName}
              onChange={(e) => setNewSkillName(e.target.value)}
              disabled={isSubmitting}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="iconUrl">URL do Ícone (SVG/PNG):</label>
            <input
              type="url"
              id="iconUrl"
              value={newSkillIconUrl}
              onChange={(e) => setNewSkillIconUrl(e.target.value)}
              disabled={isSubmitting}
              required
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="submit-button"
          >
            {isSubmitting ? "Adicionando..." : "Salvar Habilidade"}
          </button>
        </form>
      </div>
    </div>
  );
}
