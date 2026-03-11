import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ModalConfirm from "../components/ModalConfirm";
import { useToastContext } from "../App";
import useAuth from "../hooks/useAuth";

function Animals() {
  const navigate = useNavigate();
  const { addToast } = useToastContext();
  const { isAdmin } = useAuth();
  const [animals, setAnimals] = useState([]);
  const [deleteIndex, setDeleteIndex] = useState(null);
  const [filter, setFilter] = useState("todos");
  const [searchTerm, setSearchTerm] = useState("");
  const [form, setForm] = useState({
    especie: "Ganado",
    nombre: "",
    id: "",
    sexo: "Hembra",
    fechaNacimiento: "",
    peso: "",
    estado: "Activo",
    observaciones: "",
    tipoReproduccion: "",
    fechaInseminacion: "",
    fechaParto: ""
  });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("animals")) || [];
    setAnimals(stored);
  }, []);

  // Guardar nuevo animal
  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.nombre || !form.id) {
      addToast("Por favor complete el nombre y el ID", "error");
      return;
    }
    const newAnimals = [...animals, form];
    setAnimals(newAnimals);
    localStorage.setItem("animals", JSON.stringify(newAnimals));
    setForm({
      especie: "Ganado",
      nombre: "",
      id: "",
      sexo: "Hembra",
      fechaNacimiento: "",
      peso: "",
      estado: "Activo",
      observaciones: "",
      tipoReproduccion: "",
      fechaInseminacion: "",
      fechaParto: ""
    });
    addToast("Animal registrado correctamente", "success");
  }

  // Eliminar animal
  function deleteAnimal(index) {
    setDeleteIndex(index);
  }

  function confirmDelete() {
    const updated = animals.filter((_, i) => i !== deleteIndex);
    setAnimals(updated);
    localStorage.setItem("animals", JSON.stringify(updated));
    setDeleteIndex(null);
    addToast("Animal eliminado correctamente", "success");
  }

  function cancelDelete() {
    setDeleteIndex(null);
  }

  const filteredAnimals = animals.filter(a => {
    const matchesFilter = filter === "todos" || a.estado === filter;
    const matchesSearch = searchTerm === "" || 
      (a.nombre && a.nombre.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (a.id && a.id.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesFilter && matchesSearch;
  });

  const getEstadoBadge = (estado) => {
    switch(estado) {
      case "Activo": return { bg: "var(--success-light)", color: "var(--success-dark, #1E8449)" };
      case "Enfermo": return { bg: "var(--danger-light)", color: "#C0392B" };
      case "Vendido": return { bg: "var(--warning-light)", color: "#B7950B" };
      default: return { bg: "var(--info-light)", color: "var(--secondary-dark)" };
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h2 className="page-title">🐄 Registro de Animales</h2>
      </div>
      
      <div className="d-flex gap-1 mb-3">
        <button onClick={() => navigate("/dashboard")} className="btn btn-primary btn-nav">
          📊 Dashboard
        </button>
        <button onClick={() => navigate("/history")} className="btn btn-secondary btn-nav">
          📋 Historial
        </button>
        <button onClick={() => navigate("/medications")} className="btn btn-nav" style={{ background: '#8E44AD', color: 'white' }}>
          💊 Medicamentos
        </button>
        <button onClick={() => navigate("/agro")} className="btn btn-nav" style={{ background: '#27AE60', color: 'white' }}>
          🌾 Agro
        </button>
      </div>

      {isAdmin() && (
      <div className="card">
        <div className="card-header">
          <div>
            <h3 className="card-title">➕ Nuevo Animal</h3>
            <p className="card-subtitle">Registre un nuevo animal en el sistema</p>
          </div>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div style={{ background: 'var(--primary)', color: 'white', padding: '10px 16px', borderRadius: '8px 8px 0 0', marginBottom: '16px', marginTop: '8px' }}>
            <h4 style={{ margin: 0, fontSize: '14px', fontWeight: '600' }}>📋 Información Básica</h4>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Especie</label>
              <select name="especie" value={form.especie} onChange={handleChange} className="form-control">
                <option>Ganado</option>
                <option>Perro</option>
                <option>Gato</option>
                <option>Gallina</option>
                <option>Caballo</option>
                <option>Cerdo</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Nombre</label>
              <input name="nombre" placeholder="Nombre del animal" value={form.nombre} onChange={handleChange} className="form-control"/>
            </div>
          </div>
          
          <div className="form-row">
            <div className="form-group">
              <label className="form-label">ID / Chapeta</label>
              <input name="id" placeholder="Número de chapeta" value={form.id} onChange={handleChange} className="form-control"/>
            </div>
            <div className="form-group">
              <label className="form-label">Estado</label>
              <select name="estado" value={form.estado} onChange={handleChange} className="form-control">
                <option value="Activo">✅ Activo</option>
                <option value="Enfermo">🤒 Enfermo</option>
                <option value="Vendido">💰 Vendido</option>
              </select>
            </div>
          </div>

          <div style={{ background: 'var(--accent)', color: 'white', padding: '10px 16px', borderRadius: '8px 8px 0 0', marginBottom: '16px', marginTop: '8px' }}>
            <h4 style={{ margin: 0, fontSize: '14px', fontWeight: '600' }}>⚖️ Datos Físicos</h4>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Sexo</label>
              <select name="sexo" value={form.sexo} onChange={handleChange} className="form-control">
                <option value="Hembra">♀️ Hembra</option>
                <option value="Macho">♂️ Macho</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Peso (kg)</label>
              <input name="peso" placeholder="Peso en kg" value={form.peso} onChange={handleChange} className="form-control"/>
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Fecha de Nacimiento</label>
              <input type="date" name="fechaNacimiento" value={form.fechaNacimiento} onChange={handleChange} className="form-control"/>
            </div>
          </div>

          <div style={{ background: 'var(--secondary)', color: 'white', padding: '10px 16px', borderRadius: '8px 8px 0 0', marginBottom: '16px', marginTop: '8px' }}>
            <h4 style={{ margin: 0, fontSize: '14px', fontWeight: '600' }}>🐮 Reproducción</h4>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">Tipo de Reproducción</label>
              <select name="tipoReproduccion" value={form.tipoReproduccion} onChange={handleChange} className="form-control">
                <option value="">Seleccionar...</option>
                <option value="Natural">Natural (con Toro)</option>
                <option value="Inseminacion">Inseminación Artificial</option>
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Fecha de Inseminación</label>
              <input type="date" name="fechaInseminacion" value={form.fechaInseminacion} onChange={handleChange} className="form-control"/>
            </div>
          </div>
          <div className="form-group">
            <label className="form-label">Fecha de Parto</label>
            <input type="date" name="fechaParto" value={form.fechaParto} onChange={handleChange} className="form-control"/>
          </div>

          <div style={{ background: '#6C757D', color: 'white', padding: '10px 16px', borderRadius: '8px 8px 0 0', marginBottom: '16px', marginTop: '8px' }}>
            <h4 style={{ margin: 0, fontSize: '14px', fontWeight: '600' }}>📝 Observaciones</h4>
          </div>

          <div className="form-group">
            <textarea name="observaciones" placeholder="Notas adicionales sobre el animal" value={form.observaciones} onChange={handleChange} className="form-control"></textarea>
          </div>

          <button type="submit" className="btn btn-success" style={{ width: '100%', padding: '14px', fontSize: '15px' }}>
            💾 Guardar Animal
          </button>
        </form>
      </div>
      )}

      <div className="card">
        <div className="card-header">
          <h3 className="card-title">📝 Animales Registrados ({filteredAnimals.length})</h3>
        </div>

        <div className="filter-bar">
          <span className="filter-label">🔍</span>
          <input 
            type="text" 
            placeholder="Buscar por nombre o ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="form-control"
            style={{ flex: 1, maxWidth: '300px' }}
          />
          <span className="filter-label" style={{ marginLeft: '16px' }}>Filtrar:</span>
          <select 
            value={filter} 
            onChange={(e) => setFilter(e.target.value)}
            className="filter-select"
          >
            <option value="todos">Todos</option>
            <option value="Activo">Activo</option>
            <option value="Enfermo">Enfermo</option>
            <option value="Vendido">Vendido</option>
          </select>
        </div>
        
        {filteredAnimals.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🐄</div>
            <p className="empty-text">
              {searchTerm || filter !== "todos" ? "No hay animales que coincidan con los filtros" : "No hay animales registrados"}
            </p>
          </div>
        ) : (
          <div className="cards-grid">
            {filteredAnimals.map((a, i) => {
              const estadoStyle = getEstadoBadge(a.estado || "Activo");
              return (
                <div key={i} className="card-item">
                  <div className="card-item-header">
                    <span className="card-item-title">{a.nombre || "Sin nombre"}</span>
                    <span className="badge badge-primary">{a.especie}</span>
                  </div>
                  <div className="card-item-body">
                    <p>📛 ID: {a.id || "—"}</p>
                    <p>♂️ Sexo: {a.sexo}</p>
                    <p>⚖️ Peso: {a.peso ? a.peso + " kg" : "—"}</p>
                    <p>📅 Nac: {a.fechaNacimiento || "—"}</p>
                    <p style={{ marginTop: '8px' }}>
                      <span style={{
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        fontWeight: '600',
                        background: estadoStyle.bg,
                        color: estadoStyle.color
                      }}>
                        {a.estado || 'Activo'}
                      </span>
                    </p>
                    {(a.tipoReproduccion || a.fechaInseminacion || a.fechaParto) && (
                      <div style={{ marginTop: '10px', padding: '8px', background: 'var(--info-light)', borderRadius: '4px', fontSize: '12px' }}>
                        <strong style={{ color: 'var(--secondary-dark)' }}>🐮 Reproducción:</strong>
                        <p style={{ margin: '4px 0' }}>Tipo: {a.tipoReproduccion || "—"}</p>
                        <p style={{ margin: '4px 0' }}>Inseminación: {a.fechaInseminacion || "—"}</p>
                        <p style={{ margin: '4px 0' }}>Parto: {a.fechaParto || "—"}</p>
                      </div>
                    )}
                    {a.observaciones && (
                      <p style={{ marginTop: '8px', fontSize: '12px', color: 'var(--text-secondary)' }}>
                        📝 {a.observaciones}
                      </p>
                    )}
                  </div>
                  <div className="card-item-footer">
                    {isAdmin() && (
                      <button onClick={() => deleteAnimal(animals.indexOf(a))} className="btn btn-danger btn-sm" style={{ width: '100%' }}>
                        🗑️ Eliminar
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {deleteIndex !== null && (
        <ModalConfirm
          message="¿Está seguro de que desea eliminar este animal?"
          onConfirm={confirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </div>
  );
}

export default Animals;
