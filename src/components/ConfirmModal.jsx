/*
 * Confirmation modal rendered outside the main DOM tree using ReactDOM.createPortal.
 */
import { useEffect } from "react";
import { createPortal } from "react-dom";
import "../styles/ConfirmModal.css";

// CONCEPT: Portal & children - renders modal body (children) outside #root via createPortal
function ConfirmModal({
  isOpen,
  title = "Confirm Action",
  confirmLabel = "Confirm",
  onConfirm,
  onCancel,
  children,
}) {
  // Close modal when user presses Escape
  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onCancel();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onCancel]);

  if (!isOpen) {
    return null;
  }

  const modalRoot = document.getElementById("modal-root") || document.body;

  // CONCEPT: createPortal renders modal UI directly under #modal-root / body
  return createPortal(
    <div className="modal-backdrop" onClick={onCancel} role="dialog" aria-modal="true">
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <h3 className="modal-title">{title}</h3>
        <div className="modal-body">{children}</div>
        <div className="modal-actions">
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn btn-danger" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    modalRoot
  );
}

export default ConfirmModal;
