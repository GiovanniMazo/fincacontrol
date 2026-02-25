import { useState } from "react";

function ModalConfirm({ message, onConfirm, onCancel }) {
  const [isOpen, setIsOpen] = useState(true);

  if (!isOpen) return null;

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3 style={{ marginTop: 0 }}>⚠️ Confirmar</h3>
        <p>{message}</p>
        <div style={styles.buttons}>
          <button 
            onClick={() => {
              setIsOpen(false);
              onCancel && onCancel();
            }}
            style={{ ...styles.button, backgroundColor: "#95a5a6" }}
          >
            Cancelar
          </button>
          <button 
            onClick={() => {
              setIsOpen(false);
              onConfirm();
            }}
            style={{ ...styles.button, backgroundColor: "#e74c3c" }}
          >
            Eliminar
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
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
  },
  modal: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    maxWidth: "400px",
    textAlign: "center"
  },
  buttons: {
    display: "flex",
    gap: "10px",
    marginTop: "15px",
    justifyContent: "center"
  },
  button: {
    padding: "10px 20px",
    border: "none",
    borderRadius: "5px",
    color: "white",
    cursor: "pointer"
  }
};

export default ModalConfirm;
