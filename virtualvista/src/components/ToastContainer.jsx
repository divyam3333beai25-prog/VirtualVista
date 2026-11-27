import { useToast } from "../hooks/useToast";

// ============================================================================
// File: src/components/ToastContainer.jsx
// Syllabus Reference: Lectures 61-66 (Toast Notifications, Accessible UI)
// Purpose: Renders active toast alerts with status icons, animations, and dismiss buttons.
// ============================================================================

function ToastContainer() {
  const { toasts, removeToast } = useToast();

  if (!toasts || toasts.length === 0) return null;

  const getIcon = (type) => {
    switch (type) {
      case "success":
        return "✓";
      case "error":
        return "✕";
      case "warning":
        return "⚠";
      case "info":
      default:
        return "ℹ";
    }
  };

  return (
    <aside className="toast-container" aria-live="polite" aria-label="Notification alerts">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`toast-alert toast-${toast.type}`}
          role="status"
        >
          <span className="toast-icon" aria-hidden="true">
            {getIcon(toast.type)}
          </span>
          <p className="toast-message">{toast.message}</p>
          <button
            type="button"
            className="toast-close-btn"
            onClick={() => removeToast(toast.id)}
            aria-label="Close notification"
          >
            ×
          </button>
        </div>
      ))}
    </aside>
  );
}

export default ToastContainer;
