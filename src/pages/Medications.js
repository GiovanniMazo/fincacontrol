import { useState, useEffect } from "react";
import ModalConfirm from "../components/ModalConfirm";
import { useToastContext } from "../App";
import useAuth from "../hooks/useAuth";

function Medications() {
  const { addToast } = useToastContext();
  const { isAdmin } = useAuth();
  const [medications, setMedications] = useState([]);
  const [form, setForm] = useState({
    disease: "",
    medication: "",
    dosage: ""
  });
  const [editingIndex, setEditingIndex] = useState(-1);
  const [deleteIndex, setDeleteIndex] = useState(null);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("medications")) || [];
    setMedications(stored);
  }, []);

  // Lista de enfermedades comunes en ganado
  const diseases = [
    { name: "Fiebre Aftosa", treatment: "Antibióticos y antiinflamatorios", vaccine: "Vacuna Aftosa" },
    { name: "Mastitis", treatment: "Antibióticos intramamarios", vaccine: "Prevención higiene" },
    { name: "Brucelosis", treatment: "Antibióticos específicos", vaccine: "Vacuna RB51" },
    { name: "Parasitosis", treatment: "Antiparasitarios", vaccine: "Desparasitación regular" },
    { name: "Amanitiasis", treatment: "Rehidratación y antibióticos", vaccine: "Vacunación aviar" },
    { name: "Enfermedad Respiratoria Bovina", treatment: "Antibióticos y broncodilatadores", vaccine: "Vacuna IBR" },
    { name: "Tétanos", treatment: "Antitoxina y antibióticos", vaccine: "Vacuna tétanos" },
    { name: "Carbunco", treatment: "Antibióticos de amplio espectro", vaccine: "Vacuna Carbunco" }
  ];

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

function handleSubmit(e) {
    e.preventDefault();
    if (!form.disease || !form.medication || !form.dosage) {
      addToast("Todos los campos son obligatorios", "error");
      return;
    }

    let updatedMedications;
    if (editingIndex === -1) {
      updatedMedications = [...medications, form];
      addToast("Medicamento agregado correctamente", "success");
    } else {
      updatedMedications = [...medications];
      updatedMedications[editingIndex] = form;
      addToast("Medicamento actualizado correctamente", "success");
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
    setDeleteIndex(index);
  }

function confirmDelete() {
    const updated = medications.filter((_, i) => i !== deleteIndex);
    setMedications(updated);
    localStorage.setItem("medications", JSON.stringify(updated));
    setDeleteIndex(null);
    addToast("Medicamento eliminado correctamente", "success");
  }

  function cancelDelete() {
    setDeleteIndex(null);
  }

  function resetForm() {
    setForm({ disease: "", medication: "", dosage: "" });
    setEditingIndex(-1);
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2 className="page-title">💊 Control de Medicamentos y Enfermedades</h2>
      </div>

      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">📖 Guía de Enfermedades y Tratamientos</h3>
            <p className="card-subtitle">Información sobre las principales enfermedades del ganado</p>
          </div>
        </div>
        <div className="cards-grid">
          {diseases.map((d, i) => (
            <div key={i} className="card-item" style={{ borderLeft: '4px solid var(--accent)' }}>
              <div className="card-item-header">
                <span className="card-item-title" style={{ color: 'var(--primary)' }}>{d.name}</span>
              </div>
              <div className="card-item-body">
                <p><strong>Tratamiento:</strong> {d.treatment}</p>
                <p><strong>Vacuna:</strong> {d.vaccine}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {isAdmin() && (
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">➕ Agregar/Modificar Medicamento</h3>
            <p className="card-subtitle">{editingIndex === -1 ? 'Registre un nuevo medicamento' : 'Actualice la información del medicamento'}</p>
          </div>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Enfermedad</label>
              <select
                name="disease"
                value={form.disease}
                onChange={handleChange}
                className="form-control"
                required
              >
                <option value="">Seleccionar enfermedad</option>
                {diseases.map((d, i) => (
                  <option key={i} value={d.name}>{d.name}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Medicamento</label>
              <input
                type="text"
                name="medication"
                value={form.medication}
                onChange={handleChange}
                className="form-control"
                placeholder="Nombre del medicamento"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Dosis</label>
            <input
              type="text"
              name="dosage"
              value={form.dosage}
              onChange={handleChange}
              className="form-control"
              placeholder="Dosis recomendada (ej: 10ml/kg)"
              required
            />
          </div>

          <div className="d-flex gap-1">
            <button type="submit" className="btn btn-success">
              {editingIndex === -1 ? "Agregar" : "Actualizar"}
            </button>
            {editingIndex !== -1 && (
              <button type="button" onClick={resetForm} className="btn btn-outline">
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>
      )}

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">📋 Medicamentos Registrados ({medications.length})</h3>
        </div>
        
        {medications.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">💊</div>
            <p className="empty-text">No hay medicamentos registrados</p>
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Enfermedad</th>
                  <th>Medicamento</th>
                  <th>Dosis</th>
                  <th style={{ width: '180px' }}>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {medications.map((med, index) => (
                  <tr key={index}>
                    <td><strong>{med.disease}</strong></td>
                    <td>{med.medication}</td>
                    <td>{med.dosage}</td>
                    <td>
                      <div className="d-flex gap-1">
                        {isAdmin() && (
                          <>
                            <button onClick={() => editMedication(index)} className="btn btn-secondary btn-sm">
                              ✏️ Editar
                            </button>
                            <button onClick={() => deleteMedication(index)} className="btn btn-danger btn-sm">
                              🗑️
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {deleteIndex !== null && (
        <ModalConfirm
          message="¿Está seguro de que desea eliminar este medicamento?"
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </div>
  );
}

export default Medications;
