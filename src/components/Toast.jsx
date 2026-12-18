/*
 * Lightweight toast notification banner that auto-dismisses after 3 seconds.
 */
import { useEffect } from "react";
import "../styles/Toast.css";

function Toast({ toast, onClose }) {
  // CONCEPT: useEffect cleanup - clears the 3-second auto-hide timer on unmount
  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timer = setTimeout(() => {
      onClose();
    }, 3000);

    return () => {
      clearTimeout(timer);
    };
  }, [toast, onClose]);

  // CONCEPT: Conditional rendering using early return
  if (!toast) {
    return null;
  }

  return (
    <div className={`toast toast-${toast.type}`} role="alert">
      <span>{toast.message}</span>
      <button
        type="button"
        className="toast-close"
        onClick={onClose}
        aria-label="Close notification"
      >
        ×
      </button>
    </div>
  );
}

export default Toast;
