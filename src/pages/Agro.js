import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import ModalConfirm from "../components/ModalConfirm";

function Agro() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("fumigacion");
  
  // Estados para modales de eliminación
  const [deleteModal, setDeleteModal] = useState({ show: false, type: "", index: null });
  
  // Estado para Fumigación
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

  // Cargar datos desde localStorage
  useEffect(() => {
    const storedFumigaciones = JSON.parse(localStorage.getItem("fumigaciones")) || [];
    const storedAbonos = JSON.parse(localStorage.getItem("abonos")) || [];
    const storedTrabajadores = JSON.parse(localStorage.getItem("trabajadores")) || [];
    setFumigaciones(storedFumigaciones);
    setAbonos(storedAbonos);
    setTrabajadores(storedTrabajadores);
  }, []);

  // Handlers para Fumigación
  function handleChangeFumigacion(e) {
    setFormFumigacion({ ...formFumigacion, [e.target.name]: e.target.value });
  }

  function handleSubmitFumigacion(e) {
    e.preventDefault();
    if (!formFumigacion.producto || !formFumigacion.fecha) {
      alert("Por favor complete el producto y la fecha");
      return;
    }
    const updated = [...fumigaciones, formFumigacion];
    setFumigaciones(updated);
    localStorage.setItem("fumigaciones", JSON.stringify(updated));
    setFormFumigacion({ producto: "", fecha: "", areaTratada: "", observaciones: "" });
    alert("Fumigación registrada exitosamente!");
  }

  function deleteFumigacion(index) {
    setDeleteModal({ show: true, type: "fumigacion", index: index });
  }

  function confirmDeleteFumigacion() {
    const updated = fumigaciones.filter((_, i) => i !== deleteModal.index);
    setFumigaciones(updated);
    localStorage.setItem("fumigaciones", JSON.stringify(updated));
    setDeleteModal({ show: false, type: "", index: null });
  }

  // Handlers para Abonos
  function handleChangeAbono(e) {
    setFormAbono({ ...formAbono, [e.target.name]: e.target.value });
  }

  function handleSubmitAbono(e) {
    e.preventDefault();
    if (!formAbono.tipo || !formAbono.cantidad) {
      alert("Por favor complete el tipo y cantidad");
      return;
    }
    const updated = [...abonos, formAbono];
    setAbonos(updated);
    localStorage.setItem("abonos", JSON.stringify(updated));
    setFormAbono({ tipo: "", cantidad: "", unidad: "kg", fechaAplicacion: "", area: "", observaciones: "" });
    alert("Abono registrado exitosamente!");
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

  // Handlers para Trabajadores
  function handleChangeTrabajador(e) {
    setFormTrabajador({ ...formTrabajador, [e.target.name]: e.target.value });
  }

  function handleSubmitTrabajador(e) {
    e.preventDefault();
    if (!formTrabajador.nombre || !formTrabajador.cargo) {
      alert("Por favor complete el nombre y cargo");
      return;
    }
    const updated = [...trabajadores, formTrabajador];
    setTrabajadores(updated);
    localStorage.setItem("trabajadores", JSON.stringify(updated));
    setFormTrabajador({ nombre: "", cargo: "", salario: "", fechaIngreso: "", telefono: "", observaciones: "" });
    alert("Trabajador registrado exitosamente!");
  }

  function deleteTrabajador(index) {
    setDeleteModal({ show: true, type: "trabajador", index: index });
  }

  function confirmDeleteTrabajador() {
    const updated = trabajadores.filter((_, i) => i !== deleteModal.index);
    setTrabajadores(updated);
    localStorage.setItem("trabajadores", JSON.stringify(updated));
    setDeleteModal({ show: false, type: "", index: null });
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
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h2 style={{ color: "#2c3e50" }}>🌾 Gestión Agro</h2>
      
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button onClick={() => navigate("/animals")} style={{ padding: "12px 20px", backgroundColor: "#2196F3", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
          🐄 Animales
        </button>
        <button onClick={() => navigate("/medications")} style={{ padding: "12px 20px", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
          💊 Medicamentos
        </button>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "5px", marginBottom: "20px" }}>
        <button 
          onClick={() => setActiveTab("fumigacion")}
          style={{
            padding: "12px 20px",
            backgroundColor: activeTab === "fumigacion" ? "#e74c3c" : "#95a5a6",
            color: "white",
            border: "none",
            borderRadius: "5px 5px 0 0",
            cursor: "pointer",
            fontWeight: activeTab === "fumigacion" ? "bold" : "normal"
          }}
        >
          🔥 Fumigación
        </button>
        <button 
          onClick={() => setActiveTab("abonos")}
          style={{
            padding: "12px 20px",
            backgroundColor: activeTab === "abonos" ? "#27ae60" : "#95a5a6",
            color: "white",
            border: "none",
            borderRadius: "5px 5px 0 0",
            cursor: "pointer",
            fontWeight: activeTab === "abonos" ? "bold" : "normal"
          }}
        >
          💩 Abonos
        </button>
        <button 
          onClick={() => setActiveTab("trabajadores")}
          style={{
            padding: "12px 20px",
            backgroundColor: activeTab === "trabajadores" ? "#3498db" : "#95a5a6",
            color: "white",
            border: "none",
            borderRadius: "5px 5px 0 0",
            cursor: "pointer",
            fontWeight: activeTab === "trabajadores" ? "bold" : "normal"
          }}
        >
          👷 Trabajadores
        </button>
      </div>

      {/* Sección Fumigación */}
      {activeTab === "fumigacion" && (
        <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#c0392b" }}>🔥 Registro de Fumigación</h3>
          
          <form onSubmit={handleSubmitFumigacion} style={{ marginBottom: "20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
              <div>
                <label>Producto Fumigante:</label>
                <input name="producto" placeholder="Nombre del producto" value={formFumigacion.producto} onChange={handleChangeFumigacion} style={{ width: "100%", padding: "10px" }}/>
              </div>
              <div>
                <label>Fecha:</label>
                <input type="date" name="fecha" value={formFumigacion.fecha} onChange={handleChangeFumigacion} style={{ width: "100%", padding: "10px" }}/>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
              <div>
                <label>Área Tratada (hectáreas):</label>
                <input name="areaTratada" placeholder="Ej: 5" value={formFumigacion.areaTratada} onChange={handleChangeFumigacion} style={{ width: "100%", padding: "10px" }}/>
              </div>
              <div>
                <label>Observaciones:</label>
                <input name="observaciones" placeholder="Notas adicionales" value={formFumigacion.observaciones} onChange={handleChangeFumigacion} style={{ width: "100%", padding: "10px" }}/>
              </div>
            </div>
            <button type="submit" style={{ width: "100%", padding: "14px", backgroundColor: "#e74c3c", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
              💾 Guardar Fumigación
            </button>
          </form>

          <h4 style={{ color: "#555" }}>📋 Historial de Fumigaciones ({fumigaciones.length})</h4>
          {fumigaciones.length === 0 ? (
            <p>No hay fumigaciones registradas</p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "15px" }}>
              {fumigaciones.map((f, i) => (
                <div key={i} style={{ padding: "15px", backgroundColor: "#ffebee", borderRadius: "8px", border: "1px solid #ffcdd2" }}>
                  <strong>🔥 {f.producto}</strong>
                  <p>📅 Fecha: {f.fecha || "No registrada"}</p>
                  <p>🌱 Área: {f.areaTratada || "No registrada"} has</p>
                  <p>📝 Obs: {f.observaciones || "Sin observaciones"}</p>
                  <button onClick={() => deleteFumigacion(i)} style={{ width: "100%", padding: "8px", backgroundColor: "#c0392b", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                    🗑️ Eliminar
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Sección Abonos */}
      {activeTab === "abonos" && (
        <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#27ae60" }}>💩 Registro de Abonos</h3>
          
          <form onSubmit={handleSubmitAbono} style={{ marginBottom: "20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
              <div>
                <label>Tipo de Abono:</label>
                <select name="tipo" value={formAbono.tipo} onChange={handleChangeAbono} style={{ width: "100%", padding: "10px" }}>
                  <option value="">Seleccionar...</option>
                  <option value="Orgánico">Orgánico (estiércol, compost)</option>
                  <option value="Químico">Químico (NPK)</option>
                  <option value="Foliar">Foliar</option>
                  <option value="Enmienda">Enmienda de suelo</option>
                  <option value="Otro">Otro</option>
                </select>
              </div>
              <div>
                <label>Cantidad:</label>
                <div style={{ display: "flex", gap: "5px" }}>
                  <input name="cantidad" placeholder="Cantidad" value={formAbono.cantidad} onChange={handleChangeAbono} style={{ width: "70%", padding: "10px" }}/>
                  <select name="unidad" value={formAbono.unidad} onChange={handleChangeAbono} style={{ width: "30%", padding: "10px" }}>
                    <option value="kg">kg</option>
                    <option value="ton">ton</option>
                    <option value="litros">litros</option>
                  </select>
                </div>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
              <div>
                <label>Fecha de Aplicación:</label>
                <input type="date" name="fechaAplicacion" value={formAbono.fechaAplicacion} onChange={handleChangeAbono} style={{ width: "100%", padding: "10px" }}/>
              </div>
              <div>
                <label>Área Aplicada (hectáreas):</label>
                <input name="area" placeholder="Ej: 3" value={formAbono.area} onChange={handleChangeAbono} style={{ width: "100%", padding: "10px" }}/>
              </div>
            </div>
            <div style={{ marginBottom: "15px" }}>
              <label>Observaciones:</label>
              <input name="observaciones" placeholder="Notas adicionales" value={formAbono.observaciones} onChange={handleChangeAbono} style={{ width: "100%", padding: "10px" }}/>
            </div>
            <button type="submit" style={{ width: "100%", padding: "14px", backgroundColor: "#27ae60", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
              💾 Guardar Abono
            </button>
          </form>

          <h4 style={{ color: "#555" }}>📋 Historial de Abonos ({abonos.length})</h4>
          {abonos.length === 0 ? (
            <p>No hay abonos registrados</p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "15px" }}>
              {abonos.map((a, i) => (
                <div key={i} style={{ padding: "15px", backgroundColor: "#e8f5e9", borderRadius: "8px", border: "1px solid #c8e6c9" }}>
                  <strong>💩 {a.tipo}</strong>
                  <p>⚖️ Cantidad: {a.cantidad} {a.unidad}</p>
                  <p>📅 Fecha: {a.fechaAplicacion || "No registrada"}</p>
                  <p>🌱 Área: {a.area || "No registrada"} has</p>
                  <p>📝 Obs: {a.observaciones || "Sin observaciones"}</p>
                  <button onClick={() => deleteAbono(i)} style={{ width: "100%", padding: "8px", backgroundColor: "#2e7d32", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                    🗑️ Eliminar
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Sección Trabajadores */}
      {activeTab === "trabajadores" && (
        <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
          <h3 style={{ color: "#2980b9" }}>👷 Registro de Trabajadores</h3>
          
          <form onSubmit={handleSubmitTrabajador} style={{ marginBottom: "20px" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
              <div>
                <label>Nombre:</label>
                <input name="nombre" placeholder="Nombre completo" value={formTrabajador.nombre} onChange={handleChangeTrabajador} style={{ width: "100%", padding: "10px" }}/>
              </div>
              <div>
                <label>Cargo:</label>
                <select name="cargo" value={formTrabajador.cargo} onChange={handleChangeTrabajador} style={{ width: "100%", padding: "10px" }}>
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
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
              <div>
                <label>Salario:</label>
                <input name="salario" placeholder="Ej: 15000" value={formTrabajador.salario} onChange={handleChangeTrabajador} style={{ width: "100%", padding: "10px" }}/>
              </div>
              <div>
                <label>Fecha de Ingreso:</label>
                <input type="date" name="fechaIngreso" value={formTrabajador.fechaIngreso} onChange={handleChangeTrabajador} style={{ width: "100%", padding: "10px" }}/>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
              <div>
                <label>Teléfono:</label>
                <input name="telefono" placeholder="Número de teléfono" value={formTrabajador.telefono} onChange={handleChangeTrabajador} style={{ width: "100%", padding: "10px" }}/>
              </div>
              <div>
                <label>Observaciones:</label>
                <input name="observaciones" placeholder="Notas adicionales" value={formTrabajador.observaciones} onChange={handleChangeTrabajador} style={{ width: "100%", padding: "10px" }}/>
              </div>
            </div>
            <button type="submit" style={{ width: "100%", padding: "14px", backgroundColor: "#3498db", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
              💾 Guardar Trabajador
            </button>
          </form>

          <h4 style={{ color: "#555" }}>📋 Lista de Trabajadores ({trabajadores.length})</h4>
          {trabajadores.length === 0 ? (
            <p>No hay trabajadores registrados</p>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "15px" }}>
              {trabajadores.map((t, i) => (
                <div key={i} style={{ padding: "15px", backgroundColor: "#e3f2fd", borderRadius: "8px", border: "1px solid #bbdefb" }}>
                  <strong>👷 {t.nombre}</strong>
                  <p>💼 Cargo: {t.cargo || "No registrado"}</p>
                  <p>💰 Salario: {t.salario ? "$" + t.salario : "No registrado"}</p>
                  <p>📅 Ingreso: {t.fechaIngreso || "No registrada"}</p>
                  <p>📱 Tel: {t.telefono || "No registrado"}</p>
                  <p>📝 Obs: {t.observaciones || "Sin observaciones"}</p>
                  <button onClick={() => deleteTrabajador(i)} style={{ width: "100%", padding: "8px", backgroundColor: "#1976d2", color: "white", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                    🗑️ Eliminar
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Resumen */}
      <div style={{ marginTop: "20px", padding: "15px", backgroundColor: "#f5f5f5", borderRadius: "8px", textAlign: "center" }}>
        <p style={{ margin: "5px 0" }}><strong>Resumen:</strong> {fumigaciones.length} fumigaciones | {abonos.length} abonos | {trabajadores.length} trabajadores</p>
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
