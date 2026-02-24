import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Animals() {
  const navigate = useNavigate();
  const [animals, setAnimals] = useState([]);
  const [form, setForm] = useState({
    especie: "Ganado",
    nombre: "",
    id: "",
    sexo: "Hembra",
    fechaNacimiento: "",
    peso: "",
    observaciones: ""
  });

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("animals")) || [];
    setAnimals(stored);
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.nombre || !form.id) {
      alert("Por favor complete el nombre y el ID");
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
      observaciones: ""
    });
    alert("Animal registrado exitosamente!");
  }

  function deleteAnimal(index) {
    if (confirm("¿Eliminar este animal?")) {
      const updated = animals.filter((_, i) => i !== index);
      setAnimals(updated);
      localStorage.setItem("animals", JSON.stringify(updated));
    }
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <h2 style={{ color: "#2c3e50" }}>🐄 Registro de Animales</h2>
      
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button onClick={() => navigate("/history")} style={{ padding: "12px 20px", backgroundColor: "#2196F3", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
          📋 Ver Historial
        </button>
        <button onClick={() => navigate("/medications")} style={{ padding: "12px 20px", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "5px", cursor: "pointer" }}>
          💊 Medicamentos
        </button>
      </div>

      <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)", marginBottom: "20px" }}>
        <h3 style={{ color: "#555" }}>➕ Nuevo Animal</h3>
        <form onSubmit={handleSubmit}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
            <div>
              <label>Especie:</label>
              <select name="especie" value={form.especie} onChange={handleChange} style={{ width: "100%", padding: "10px" }}>
                <option>Ganado</option>
                <option>Perro</option>
                <option>Gato</option>
                <option>Gallina</option>
                <option>Caballo</option>
                <option>Cerdo</option>
              </select>
            </div>
            <div>
              <label>Nombre:</label>
              <input name="nombre" placeholder="Nombre del animal" value={form.nombre} onChange={handleChange} style={{ width: "100%", padding: "10px" }}/>
            </div>
          </div>
          
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
            <div>
              <label>ID / Chapeta:</label>
              <input name="id" placeholder="Número de chapeta" value={form.id} onChange={handleChange} style={{ width: "100%", padding: "10px" }}/>
            </div>
            <div>
              <label>Sexo:</label>
              <select name="sexo" value={form.sexo} onChange={handleChange} style={{ width: "100%", padding: "10px" }}>
                <option>Hembra</option>
                <option>Macho</option>
              </select>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px", marginBottom: "15px" }}>
            <div>
              <label>Fecha de Nacimiento:</label>
              <input type="date" name="fechaNacimiento" value={form.fechaNacimiento} onChange={handleChange} style={{ width: "100%", padding: "10px" }}/>
            </div>
            <div>
              <label>Peso (kg):</label>
              <input name="peso" placeholder="Peso en kg" value={form.peso} onChange={handleChange} style={{ width: "100%", padding: "10px" }}/>
            </div>
          </div>

          <div style={{ marginBottom: "15px" }}>
            <label>Observaciones:</label>
            <textarea name="observaciones" placeholder="Notas adicionales" value={form.observaciones} onChange={handleChange} style={{ width: "100%", padding: "10px", minHeight: "60px" }}/>
          </div>

          <button type="submit" style={{ width: "100%", padding: "14px", backgroundColor: "#4CAF50", color: "white", border: "none", borderRadius: "5px", cursor: "pointer", fontSize: "16px" }}>
            💾 Guardar Animal
          </button>
        </form>
      </div>

      <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "8px", boxShadow: "0 2px 4px rgba(0,0,0,0.1)" }}>
        <h3 style={{ color: "#555" }}>📝 Animales Registrados ({animals.length})</h3>
        {animals.length === 0 ? (
          <p>No hay animales registrados</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "15px" }}>
            {animals.map((a, i) => (
              <div key={i} style={{ padding: "15px", backgroundColor: "#f9f9f9", borderRadius: "8px", border: "1px solid #eee" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
                  <strong>{a.nombre}</strong>
                  <span style={{ backgroundColor: "#4CAF50", color: "white", padding: "2px 8px", borderRadius: "10px", fontSize: "12px" }}>{a.especie}</span>
                </div>
                <p>📛 ID: {a.id}</p>
                <p>♂️ Sexo: {a.sexo}</p>
                <p>📅 Nac: {a.fechaNacimiento || "No registrada"}</p>
                <p>⚖️ Peso: {a.peso ? a.peso + " kg" : "No registrado"}</p>
                <button onClick={() => deleteAnimal(i)} style={{ width: "100%", padding: "8px", backgroundColor: "#f44336", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", marginTop: "10px" }}>
                  🗑️ Eliminar
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Animals;
