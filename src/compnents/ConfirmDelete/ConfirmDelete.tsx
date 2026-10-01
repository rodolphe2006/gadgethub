import { useEffect } from "react";
import { IoTrashBinOutline } from "react-icons/io5";
import "./confirmDelete.css";

type ConfirmDeleteProps = {
  productName: string;
  isLoading: boolean;
  onCancel: () => void;
  onConfirm: () => void;
};

function ConfirmDelete({
  productName,
  isLoading,
  onCancel,
  onConfirm,
}: ConfirmDeleteProps) {
  useEffect(() => {
    function handleKeyDown(keyboardEvent: KeyboardEvent) {
      if (keyboardEvent.key === "Escape" && !isLoading) {
        onCancel();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isLoading, onCancel]);

  function handleBackdropClick(
    mouseEvent: React.MouseEvent<HTMLDivElement>,
  ) {
    if (mouseEvent.target === mouseEvent.currentTarget && !isLoading) {
      onCancel();
    }
  }

  return (
    <div className="confirm-delete-backdrop" onClick={handleBackdropClick}>
      <section
        className="confirm-delete-dialog"
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-delete-title"
        aria-describedby="confirm-delete-description"
      >
        <div className="confirm-delete-icon" aria-hidden="true">
          <IoTrashBinOutline />
        </div>
        <p className="confirm-delete-eyebrow">Confirmation</p>
        <h2 id="confirm-delete-title">Retirer cet article ?</h2>
        <p id="confirm-delete-description">
          <strong>{productName}</strong> sera supprimé de votre panier. Cette
          action ne peut pas être annulée.
        </p>
        <div className="confirm-delete-actions">
          <button
            type="button"
            className="confirm-delete-cancel"
            autoFocus
            disabled={isLoading}
            onClick={onCancel}
          >
            Garder l’article
          </button>
          <button
            type="button"
            className="confirm-delete-confirm"
            disabled={isLoading}
            onClick={onConfirm}
          >
            {isLoading ? "Suppression..." : "Oui, retirer"}
          </button>
        </div>
      </section>
    </div>
  );
}

export default ConfirmDelete;