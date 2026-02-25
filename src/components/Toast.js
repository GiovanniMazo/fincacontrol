import { useState, useEffect } from "react";

function Toast({ message, type = "success", onClose, duration = 3000 }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  // Iconos según el tipo de mensaje
  const getIcon = () => {
    switch (type) {
      case "success": return "✅";
      case "error": return "❌";
      case "warning": return "⚠️";
      case "info": return "ℹ️";
      default: return "✅";
    }
  };

  // Estilos según el tipo de mensaje
  const getStyles = () => {
    switch (type) {
      case "success": return { bg: "var(--success-light)", border: "var(--success)", text: "var(--success-dark, #1E8449)" };
      case "error": return { bg: "var(--danger-light)", border: "var(--danger)", text: "#C0392B" };
      case "warning": return { bg: "var(--warning-light)", border: "var(--warning)", text: "#B7950B" };
      case "info": return { bg: "var(--info-light)", border: "var(--secondary)", text: "var(--secondary-dark)" };
      default: return { bg: "var(--success-light)", border: "var(--success)", text: "var(--success-dark, #1E8449)" };
    }
  };

  const styles = getStyles();

  return (
    <div style={{
      position: "fixed",
      top: "20px",
      right: "20px",
      background: styles.bg,
      borderLeft: `4px solid ${styles.border}`,
      borderRadius: "var(--radius-md)",
      padding: "16px 20px",
      boxShadow: "var(--shadow-lg)",
      display: "flex",
      alignItems: "center",
      gap: "12px",
      minWidth: "280px",
      maxWidth: "400px",
      zIndex: 9999,
      animation: "slideIn 0.3s ease-out"
    }}>
      <span style={{ fontSize: "24px" }}>{getIcon()}</span>
      <span style={{ color: styles.text, fontWeight: 500, fontSize: "14px", flex: 1 }}>{message}</span>
      <button
        onClick={onClose}
        style={{
          background: "transparent",
          border: "none",
          cursor: "pointer",
          fontSize: "18px",
          color: styles.text,
          opacity: 0.7,
          padding: "0"
        }}
      >
        ×
      </button>
      <style>{`
        @keyframes slideIn {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}

// Contenedor de toasts para manejar múltiples mensajes
function ToastContainer({ toasts, removeToast }) {
  return (
    <div style={{ position: "fixed", top: "20px", right: "20px", zIndex: 9999 }}>
      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          type={toast.type}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </div>
  );
}

// Hook personalizado para manejar toasts
export function useToast() {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  };

  return { toasts, addToast, removeToast };
}

export { Toast, ToastContainer };
