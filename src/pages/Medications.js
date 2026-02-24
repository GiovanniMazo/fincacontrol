import { useState, useEffect } from "react";

function Medications() {
  const [medications, setMedications] = useState([]);
  const [form, setForm] = useState({
    disease: "",
    medication: "",
    dosage: ""
  });
  const [editingIndex, setEditingIndex] = useState(-1);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("medications")) || [];
    setMedications(stored);
  }, []);

  const diseases = [
    { name: "Fiebre Aftosa", treatment: "Antibióticos y antiinflamatorios", vaccine: "Vacuna Aftosa" },
    { name: "Mastitis", treatment: "Antibióticos intramamarios", vaccine: "Prevención higiene" },
    { name: "Brucelosis", treatment: "Antibióticos específicos", vaccine: "Vacuna RB51" },
    { name: "Parasitosis", treatment: "Antiparasitarios", vaccine: "Desparasitación regular" },
    { name: "Amanitiasis", treatment: "Rehidratación y antibióticos", vaccine: "Vacunación aviar" },
    { name: "Enfermedad Respiratoria Bovina", treatment: "Antibióticos y broncodilatadores", vaccine: "Vacuna IBR" },
    { name: "Tétanos", treatment: "Antitoxina y antibiotics", vaccine: "Vacuna tétanos" },
    { name: "Carbunco", treatment: "Antibióticos de amplio espectro", vaccine: "Vacuna Carbunco" }
  ];

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.disease || !form.medication || !form.dosage) {
      alert("Todos los campos son obligatorios");
      return;
    }

    let updatedMedications;
    if (editingIndex === -1) {
      updatedMedications = [...medications, form];
    } else {
      updatedMedications = [...medications];
      updatedMedications[editingIndex] = form;
    }

    setMedications(updatedMedications);
    localStorage.setItem("medications", JSON.stringify(updatedMedications));
    resetForm();
  }

  function editMedication(index) {
    setForm(medications[index]);
    setEditingIndex(index);
  }

  function deleteMedication(index) {
    if (confirm("¿Eliminar este medicamento?")) {
      const updated = medications.filter((_, i) => i !== index);
      setMedications(updated);
      localStorage.setItem("medications", JSON.stringify(updated));
    }
  }

  function resetForm() {
    setForm({ disease: "", medication: "", dosage: "" });
    setEditingIndex(-1);
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>💊 Control de Medicamentos y Enfermedades</h2>

      <div style={styles.section}>
        <h3 style={styles.subtitle}>📖 Guía de Enfermedades y Tratamientos</h3>
        <div style={styles.diseaseGrid}>
          {diseases.map((d, i) => (
            <div key={i} style={styles.diseaseCard}>
              <h4 style={styles.diseaseName}>{d.name}</h4>
              <p><strong>Tratamiento:</strong> {d.treatment}</p>
              <p><strong>Vacuna:</strong> {d.vaccine}</p>
            </div>
          ))}
        </div>
      </div>

      <div style={styles.section}>
        <h3 style={styles.subtitle}>➕ Agregar/Modificar Medicamento</h3>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Enfermedad:</label>
            <select
              name="disease"
              value={form.disease}
              onChange={handleChange}
              style={styles.select}
              required
            >
              <option value="">Seleccionar enfermedad</option>
              {diseases.map((d, i) => (
                <option key={i} value={d.name}>{d.name}</option>
              ))}
            </select>
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Medicamento:</label>
            <input
              type="text"
              name="medication"
              value={form.medication}
              onChange={handleChange}
              style={styles.input}
              placeholder="Nombre del medicamento"
              required
            />
          </div>

          <div style={styles.field}>
            <label style={styles.label}>Dosis:</label>
            <input
              type="text"
              name="dosage"
              value={form.dosage}
              onChange={handleChange}
              style={styles.input}
              placeholder="Dosis recomendada (ej: 10ml/kg)"
              required
            />
          </div>

          <div style={styles.buttonGroup}>
            <button type="submit" style={styles.submitButton}>
              {editingIndex === -1 ? "Agregar" : "Actualizar"}
            </button>
            {editingIndex !== -1 && (
              <button type="button" onClick={resetForm} style={styles.cancelButton}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <div style={styles.section}>
        <h3 style={styles.subtitle}>📋 Medicamentos Registrados</h3>
        {medications.length === 0 ? (
          <p style={styles.empty}>No hay medicamentos registrados</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Enfermedad</th>
                <th style={styles.th}>Medicamento</th>
                <th style={styles.th}>Dosis</th>
                <th style={styles.th}>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {medications.map((med, index) => (
                <tr key={index} style={styles.tr}>
                  <td style={styles.td}>{med.disease}</td>
                  <td style={styles.td}>{med.medication}</td>
                  <td style={styles.td}>{med.dosage}</td>
                  <td style={styles.td}>
                    <button onClick={() => editMedication(index)} style={styles.editButton}>
                      ✏️ Editar
                    </button>
                    <button onClick={() => deleteMedication(index)} style={styles.deleteButton}>
                      🗑️ Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    maxWidth: "1200px",
    margin: "0 auto"
  },
  title: {
    color: "#2c3e50",
    marginBottom: "20px"
  },
  section: {
    marginBottom: "30px",
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "8px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
  },
  subtitle: {
    color: "#555",
    marginBottom: "15px"
  },
  diseaseGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
    gap: "15px"
  },
  diseaseCard: {
    padding: "15px",
    backgroundColor: "#f9f9f9",
    borderRadius: "8px",
    borderLeft: "4px solid #4CAF50"
  },
  diseaseName: {
    color: "#2c3e50",
    marginTop: "0"
  },
  form: {
    display: "grid",
    gap: "15px",
    maxWidth: "500px"
  },
  field: {
    display: "flex",
    flexDirection: "column"
  },
  label: {
    marginBottom: "5px",
    fontWeight: "bold",
    color: "#333"
  },
  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ddd",
    fontSize: "14px"
  },
  select: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ddd",
    fontSize: "14px",
    backgroundColor: "white"
  },
  buttonGroup: {
    display: "flex",
    gap: "10px"
  },
  submitButton: {
    padding: "12px 24px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "14px"
  },
  cancelButton: {
    padding: "12px 24px",
    backgroundColor: "#ff9800",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    fontSize: "14px"
  },
  empty: {
    textAlign: "center",
    color: "#666",
    padding: "20px"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse"
  },
  th: {
    backgroundColor: "#f5f5f5",
    padding: "12px",
    textAlign: "left",
    fontWeight: "bold",
    borderBottom: "2px solid #ddd"
  },
  tr: {
    borderBottom: "1px solid #eee"
  },
  td: {
    padding: "12px"
  },
  editButton: {
    padding: "6px 12px",
    backgroundColor: "#2196F3",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    marginRight: "5px"
  },
  deleteButton: {
    padding: "6px 12px",
    backgroundColor: "#f44336",
    color: "white",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer"
  }
};

export default Medications;
