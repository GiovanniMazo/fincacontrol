import { useState } from "react";

function ModalConfirm({ message, onConfirm, onCancel }) {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: "rgba(0,0,0,0.5)",
      zIndex: 1000
    }}>
      <div className="card" style={{ maxWidth: "400px", textAlign: "center", padding: '24px' }}>
        <div style={{ marginBottom: '16px' }}>
          <span style={{ fontSize: '48px' }}>⚠️</span>
        </div>
        <h3 style={{ margin: '0 0 12px', color: 'var(--text-primary)', fontSize: '18px' }}>Confirmar</h3>
        <p style={{ margin: '0 0 20px', color: 'var(--text-secondary)' }}>{message}</p>
        <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
          <button 
            onClick={() => {
              setIsOpen(false);
              onCancel && onCancel();
            }}
            className="btn btn-outline"
            style={{ minWidth: '100px' }}
          >
            Cancelar
          </button>
          <button 
            onClick={() => {
              setIsOpen(false);
              onConfirm();
            }}
            className="btn btn-danger"
            style={{ minWidth: '100px' }}
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalConfirm;
