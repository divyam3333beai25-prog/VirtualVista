import { useEffect } from "react";

// ============================================================================
// File: src/components/Modal.jsx
// Syllabus Reference: Lectures 61-66 (Modal, Tabs, Dropdowns, Accessible UI)
// Purpose: Reusable accessible modal dialog with backdrop, escape key support,
// and body scroll lock.
// ============================================================================

function Modal({ isOpen, onClose, title, children, maxWidth = "600px" }) {
  // Close modal when Escape key is pressed
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="modal-dialog"
        style={{ maxWidth }}
        onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside modal
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-headline"
      >
        <header className="modal-header">
          <h2 id="modal-headline" className="modal-title">
            {title}
          </h2>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Close dialog"
          >
            ×
          </button>
        </header>

        <div className="modal-body">{children}</div>
      </div>
    </div>
  );
}

export default Modal;
