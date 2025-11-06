import { useState } from "react";

interface DeletionConfirmationModalProps {
  modalTitle: string;
  skillOrProjectName: string;
  onClose: () => void;
  onConfirmation: () => Promise<void>;
}

export default function DeletionConfirmationModal({
  modalTitle,
  skillOrProjectName,
  onConfirmation,
  onClose,
}: DeletionConfirmationModalProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  async function handleRemove() {
    setIsDeleting(true);
    await onConfirmation();
    setIsDeleting(false);
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{modalTitle}</h3>
          <button className="close-button" onClick={onClose}>
            &times;
          </button>
        </div>

        <p style={{ margin: 0 }}>
          Tem certeza que deseja excluir <strong>{skillOrProjectName}</strong>?
        </p>

        <div style={{ justifySelf: "end", display: "flex", gap: "10px" }}>
          <button
            type="button"
            disabled={isDeleting}
            className="submit-button"
            style={{ padding: "10px 15px" }}
            onClick={onClose}
          >
            Não
          </button>

          <button
            type="button"
            disabled={isDeleting}
            className="submit-button deletion-confirmation-button"
            style={{ padding: "10px 15px" }}
            onClick={handleRemove}
          >
            Sim
          </button>
        </div>
      </div>
    </div>
  );
}
