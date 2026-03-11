import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ModalConfirm from "../components/ModalConfirm";
import { useToastContext } from "../App";
import useAuth from "../hooks/useAuth";

function Agro() {
  const navigate = useNavigate();
  const { addToast } = useToastContext();
  const { isAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState("fumigacion");
  
  const [deleteModal, setDeleteModal] = useState({ show: false, type: "", index: null });
  
  const [fumigaciones, setFumigaciones] = useState([]);
  const [formFumigacion, setFormFumigacion] = useState({
    producto: "",
    fecha: "",
    areaTratada: "",
    observaciones: ""
  });

  // Estado para Abonos
  const [abonos, setAbonos] = useState([]);
  const [formAbono, setFormAbono] = useState({
    tipo: "",
    cantidad: "",
    unidad: "kg",
    fechaAplicacion: "",
    area: "",
    observaciones: ""
  });

  // Estado para Trabajadores
  const [trabajadores, setTrabajadores] = useState([]);
  const [formTrabajador, setFormTrabajador] = useState({
    nombre: "",
    cargo: "",
    salario: "",
    fechaIngreso: "",
    telefono: "",
    observaciones: ""
  });

  useEffect(() => {
    const storedFumigaciones = JSON.parse(localStorage.getItem("fumigaciones")) || [];
    const storedAbonos = JSON.parse(localStorage.getItem("abonos")) || [];
    const storedTrabajadores = JSON.parse(localStorage.getItem("trabajadores")) || [];
    setFumigaciones(storedFumigaciones);
    setAbonos(storedAbonos);
    setTrabajadores(storedTrabajadores);
  }, []);

  function handleChangeFumigacion(e) {
    setFormFumigacion({ ...formFumigacion, [e.target.name]: e.target.value });
  }

  function handleSubmitFumigacion(e) {
    e.preventDefault();
    if (!formFumigacion.producto || !formFumigacion.fecha) {
      addToast("Por favor complete el producto y la fecha", "error");
      return;
    }
    const updated = [...fumigaciones, formFumigacion];
    setFumigaciones(updated);
    localStorage.setItem("fumigaciones", JSON.stringify(updated));
    setFormFumigacion({ producto: "", fecha: "", areaTratada: "", observaciones: "" });
    addToast("Fumigación registrada correctamente", "success");
  }

  function deleteFumigacion(index) {
    setDeleteModal({ show: true, type: "fumigacion", index: index });
  }

  function confirmDeleteFumigacion() {
    const updated = fumigaciones.filter((_, i) => i !== deleteModal.index);
    setFumigaciones(updated);
    localStorage.setItem("fumigaciones", JSON.stringify(updated));
    setDeleteModal({ show: false, type: "", index: null });
    addToast("Fumigación eliminada correctamente", "success");
  }

  function handleChangeAbono(e) {
    setFormAbono({ ...formAbono, [e.target.name]: e.target.value });
  }

  function handleSubmitAbono(e) {
    e.preventDefault();
    if (!formAbono.tipo || !formAbono.cantidad) {
      addToast("Por favor complete el tipo y cantidad", "error");
      return;
    }
    const updated = [...abonos, formAbono];
    setAbonos(updated);
    localStorage.setItem("abonos", JSON.stringify(updated));
    setFormAbono({ tipo: "", cantidad: "", unidad: "kg", fechaAplicacion: "", area: "", observaciones: "" });
    addToast("Abono registrado correctamente", "success");
  }

  function deleteAbono(index) {
    setDeleteModal({ show: true, type: "abono", index: index });
  }

  function confirmDeleteAbono() {
    const updated = abonos.filter((_, i) => i !== deleteModal.index);
    setAbonos(updated);
    localStorage.setItem("abonos", JSON.stringify(updated));
    setDeleteModal({ show: false, type: "", index: null });
  }

  function handleChangeTrabajador(e) {
    setFormTrabajador({ ...formTrabajador, [e.target.name]: e.target.value });
  }

  function handleSubmitTrabajador(e) {
    e.preventDefault();
    if (!formTrabajador.nombre || !formTrabajador.cargo) {
      addToast("Por favor complete el nombre y cargo", "error");
      return;
    }
    const updated = [...trabajadores, formTrabajador];
    setTrabajadores(updated);
    localStorage.setItem("trabajadores", JSON.stringify(updated));
    setFormTrabajador({ nombre: "", cargo: "", salario: "", fechaIngreso: "", telefono: "", observaciones: "" });
    addToast("Trabajador registrado correctamente", "success");
  }

  function deleteTrabajador(index) {
    setDeleteModal({ show: true, type: "trabajador", index: index });
  }

  function confirmDeleteTrabajador() {
    const updated = trabajadores.filter((_, i) => i !== deleteModal.index);
    setTrabajadores(updated);
    localStorage.setItem("trabajadores", JSON.stringify(updated));
    setDeleteModal({ show: false, type: "", index: null });
    addToast("Trabajador eliminado correctamente", "success");
  }

  function handleConfirmDelete() {
    if (deleteModal.type === "fumigacion") confirmDeleteFumigacion();
    else if (deleteModal.type === "abono") confirmDeleteAbono();
    else if (deleteModal.type === "trabajador") confirmDeleteTrabajador();
  }

  function cancelDelete() {
    setDeleteModal({ show: false, type: "", index: null });
  }

  function getDeleteMessage() {
    if (deleteModal.type === "fumigacion") return "¿Está seguro de que desea eliminar esta fumigación?";
    if (deleteModal.type === "abono") return "¿Está seguro de que desea eliminar este abono?";
    if (deleteModal.type === "trabajador") return "¿Está seguro de que desea eliminar este trabajador?";
    return "¿Está seguro de que desea eliminar este elemento?";
  }

  return (
    <div className="container">
      <div className="page-header">
        <h2 className="page-title">🌾 Gestión Agro</h2>
      </div>
      
      <div className="d-flex gap-1 mb-3">
        <button onClick={() => navigate("/animals")} className="btn btn-secondary btn-nav">
          🐄 Animales
        </button>
        <button onClick={() => navigate("/medications")} className="btn btn-success btn-nav">
          💊 Medicamentos
        </button>
      </div>

      <div className="tabs">
        <button 
          onClick={() => setActiveTab("fumigacion")}
          className={`tab ${activeTab === "fumigacion" ? "active" : ""}`}
          style={activeTab === "fumigacion" ? { color: 'var(--danger)' } : {}}
        >
          🔥 Fumigación
        </button>
        <button 
          onClick={() => setActiveTab("abonos")}
          className={`tab ${activeTab === "abonos" ? "active" : ""}`}
          style={activeTab === "abonos" ? { color: 'var(--accent)' } : {}}
        >
          💩 Abonos
        </button>
        <button 
          onClick={() => setActiveTab("trabajadores")}
          className={`tab ${activeTab === "trabajadores" ? "active" : ""}`}
          style={activeTab === "trabajadores" ? { color: 'var(--secondary)' } : {}}
        >
          👷 Trabajadores
        </button>
      </div>

      {/* Sección Fumigación */}
      {activeTab === "fumigacion" && (
        <div className="tab-content">
          {isAdmin() && (
          <>
          <div className="card-header">
            <h3 className="card-title" style={{ color: 'var(--danger)' }}>🔥 Registro de Fumigación</h3>
          </div>
          
          <form onSubmit={handleSubmitFumigacion}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Producto Fumigante</label>
                <input name="producto" placeholder="Nombre del producto" value={formFumigacion.producto} onChange={handleChangeFumigacion} className="form-control"/>
              </div>
              <div className="form-group">
                <label className="form-label">Fecha</label>
                <input type="date" name="fecha" value={formFumigacion.fecha} onChange={handleChangeFumigacion} className="form-control"/>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Área Tratada (hectáreas)</label>
                <input name="areaTratada" placeholder="Ej: 5" value={formFumigacion.areaTratada} onChange={handleChangeFumigacion} className="form-control"/>
              </div>
              <div className="form-group">
                <label className="form-label">Observaciones</label>
                <input name="observaciones" placeholder="Notas adicionales" value={formFumigacion.observaciones} onChange={handleChangeFumigacion} className="form-control"/>
              </div>
            </div>
            <button type="submit" className="btn btn-danger" style={{ width: '100%' }}>
              💾 Guardar Fumigación
            </button>
          </form>
          </>
          )}

          <h4 className="card-title mt-3">📋 Historial de Fumigaciones ({fumigaciones.length})</h4>
          {fumigaciones.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">🔥</div>
              <p className="empty-text">No hay fumigaciones registradas</p>
            </div>
          ) : (
            <div className="cards-grid">
              {fumigaciones.map((f, i) => (
                <div key={i} className="card-item" style={{ borderLeft: '4px solid var(--danger)' }}>
                  <div className="card-item-header">
                    <span className="card-item-title">🔥 {f.producto}</span>
                  </div>
                  <div className="card-item-body">
                    <p>📅 Fecha: {f.fecha || "No registrada"}</p>
                    <p>🌱 Área: {f.areaTratada || "No registrada"} has</p>
                    <p>📝 Obs: {f.observaciones || "Sin observaciones"}</p>
                  </div>
                  {isAdmin() && (
                  <div className="card-item-footer">
                    <button onClick={() => deleteFumigacion(i)} className="btn btn-danger btn-sm" style={{ width: '100%' }}>
                      🗑️ Eliminar
                    </button>
                  </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Sección Abonos */}
      {activeTab === "abonos" && (
        <div className="tab-content">
          {isAdmin() && (
          <>
          <div className="card-header">
            <h3 className="card-title" style={{ color: 'var(--accent)' }}>💩 Registro de Abonos</h3>
          </div>
          
          <form onSubmit={handleSubmitAbono}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Tipo de Abono</label>
                <select name="tipo" value={formAbono.tipo} onChange={handleChangeAbono} className="form-control">
                  <option value="">Seleccionar...</option>
                  <option value="Orgánico">Orgánico (estiércol, compost)</option>
                  <option value="Químico">Químico (NPK)</option>
                  <option value="Foliar">Foliar</option>
                  <option value="Enmienda">Enmienda de suelo</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Cantidad</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <input name="cantidad" placeholder="Cantidad" value={formAbono.cantidad} onChange={handleChangeAbono} className="form-control" style={{ flex: 2 }}/>
                  <select name="unidad" value={formAbono.unidad} onChange={handleChangeAbono} className="form-control" style={{ flex: 1 }}>
                    <option value="kg">kg</option>
                    <option value="ton">ton</option>
                    <option value="litros">litros</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Fecha de Aplicación</label>
                <input type="date" name="fechaAplicacion" value={formAbono.fechaAplicacion} onChange={handleChangeAbono} className="form-control"/>
              </div>
              <div className="form-group">
                <label className="form-label">Área Aplicada (hectáreas)</label>
                <input name="area" placeholder="Ej: 3" value={formAbono.area} onChange={handleChangeAbono} className="form-control"/>
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Observaciones</label>
              <input name="observaciones" placeholder="Notas adicionales" value={formAbono.observaciones} onChange={handleChangeAbono} className="form-control"/>
            </div>
            <button type="submit" className="btn btn-success" style={{ width: '100%' }}>
              💾 Guardar Abono
            </button>
          </form>
          </>
          )}

          <h4 className="card-title mt-3">📋 Historial de Abonos ({abonos.length})</h4>
          {abonos.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">💩</div>
              <p className="empty-text">No hay abonos registrados</p>
            </div>
          ) : (
            <div className="cards-grid">
              {abonos.map((a, i) => (
                <div key={i} className="card-item" style={{ borderLeft: '4px solid var(--accent)' }}>
                  <div className="card-item-header">
                    <span className="card-item-title">💩 {a.tipo}</span>
                  </div>
                  <div className="card-item-body">
                    <p>⚖️ Cantidad: {a.cantidad} {a.unidad}</p>
                    <p>📅 Fecha: {a.fechaAplicacion || "No registrada"}</p>
                    <p>🌱 Área: {a.area || "No registrada"} has</p>
                    <p>📝 Obs: {a.observaciones || "Sin observaciones"}</p>
                  </div>
                  {isAdmin() && (
                  <div className="card-item-footer">
                    <button onClick={() => deleteAbono(i)} className="btn btn-sm" style={{ width: '100%', background: 'var(--accent-dark)', color: 'white' }}>
                      🗑️ Eliminar
                    </button>
                  </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Sección Trabajadores */}
      {activeTab === "trabajadores" && (
        <div className="tab-content">
          {isAdmin() && (
          <>
          <div className="card-header">
            <h3 className="card-title" style={{ color: 'var(--secondary)' }}>👷 Registro de Trabajadores</h3>
          </div>
          
          <form onSubmit={handleSubmitTrabajador}>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Nombre</label>
                <input name="nombre" placeholder="Nombre completo" value={formTrabajador.nombre} onChange={handleChangeTrabajador} className="form-control"/>
              </div>
              <div className="form-group">
                <label className="form-label">Cargo</label>
                <select name="cargo" value={formTrabajador.cargo} onChange={handleChangeTrabajador} className="form-control">
                  <option value="">Seleccionar...</option>
                  <option value="Mayordomo">Mayordomo</option>
                  <option value="Vaquero">Vaquero</option>
                  <option value="Peón">Peón</option>
                  <option value="Técnico">Técnico</option>
                  <option value="Veterinario">Veterinario</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Salario</label>
                <input name="salario" placeholder="Ej: 15000" value={formTrabajador.salario} onChange={handleChangeTrabajador} className="form-control"/>
              </div>
              <div className="form-group">
                <label className="form-label">Fecha de Ingreso</label>
                <input type="date" name="fechaIngreso" value={formTrabajador.fechaIngreso} onChange={handleChangeTrabajador} className="form-control"/>
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Teléfono</label>
                <input name="telefono" placeholder="Número de teléfono" value={formTrabajador.telefono} onChange={handleChangeTrabajador} className="form-control"/>
              </div>
              <div className="form-group">
                <label className="form-label">Observaciones</label>
                <input name="observaciones" placeholder="Notas adicionales" value={formTrabajador.observaciones} onChange={handleChangeTrabajador} className="form-control"/>
              </div>
            </div>
            <button type="submit" className="btn btn-secondary" style={{ width: '100%' }}>
              💾 Guardar Trabajador
            </button>
          </form>
          </>
          )}

          <h4 className="card-title mt-3">📋 Lista de Trabajadores ({trabajadores.length})</h4>
          {trabajadores.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">👷</div>
              <p className="empty-text">No hay trabajadores registrados</p>
            </div>
          ) : (
            <div className="cards-grid">
              {trabajadores.map((t, i) => (
                <div key={i} className="card-item" style={{ borderLeft: '4px solid var(--secondary)' }}>
                  <div className="card-item-header">
                    <span className="card-item-title">👷 {t.nombre}</span>
                  </div>
                  <div className="card-item-body">
                    <p>💼 Cargo: {t.cargo || "No registrado"}</p>
                    <p>💰 Salario: {t.salario ? "$" + t.salario : "No registrado"}</p>
                    <p>📅 Ingreso: {t.fechaIngreso || "No registrada"}</p>
                    <p>📱 Tel: {t.telefono || "No registrado"}</p>
                    <p>📝 Obs: {t.observaciones || "Sin observaciones"}</p>
                  </div>
                  {isAdmin() && (
                  <div className="card-item-footer">
                    <button onClick={() => deleteTrabajador(i)} className="btn btn-secondary btn-sm" style={{ width: '100%' }}>
                      🗑️ Eliminar
                    </button>
                  </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Resumen */}
      <div className="card mt-3" style={{ textAlign: 'center', background: 'var(--background)' }}>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}><strong>Resumen:</strong> {fumigaciones.length} fumigaciones | {abonos.length} abonos | {trabajadores.length} trabajadores</p>
      </div>

      {deleteModal.show && (
        <ModalConfirm
          message={getDeleteMessage()}
          onConfirm={handleConfirmDelete}
          onCancel={cancelDelete}
        />
      )}
    </div>
  );
}

export default Agro;
