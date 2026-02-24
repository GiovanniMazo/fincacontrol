import { useState, useEffect } from "react";

function History() {
  const [animals, setAnimals] = useState([]);
  const [filter, setFilter] = useState("todos");

  useEffect(() => {
    const storedAnimals = JSON.parse(localStorage.getItem("animals")) || [];
    setAnimals(storedAnimals);
  }, []);

  // Función para calcular la edad y estado
  const getAnimalStatus = (fechaNacimiento) => {
    if (!fechaNacimiento) return { edad: "Desconocido", estado: "Recien Criado" };
    
    const nacimiento = new Date(fechaNacimiento);
    const hoy = new Date();
    const edadMs = hoy - nacimiento;
    const dias = Math.floor(edadMs / (1000 * 60 * 60 * 24));
    
    if (dias < 30) {
      return { edad: `${dias} días`, estado: "Recien Criado" };
    } else if (dias < 365) {
      const meses = Math.floor(dias / 30);
      return { edad: `${meses} meses`, estado: "En Crecimiento" };
    } else {
      const años = Math.floor(dias / 365);
      return { edad: `${años} año(s)`, estado: "Adulto" };
    }
  };

  const filteredAnimals = filter === "todos" 
    ? animals 
    : animals.filter(a => {
        const { estado } = getAnimalStatus(a.fechaNacimiento);
        return estado === filter;
      });

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📋 Historial de Animales</h2>
      
      <div style={styles.filterContainer}>
        <label style={styles.label}>Filtrar por estado:</label>
        <select 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
          style={styles.select}
        >
          <option value="todos">Todos</option>
          <option value="Recien Criado">Recien Criado</option>
          <option value="En Crecimiento">En Crecimiento</option>
          <option value="Adulto">Adulto</option>
        </select>
      </div>

      {filteredAnimals.length === 0 ? (
        <p style={styles.empty}>No hay animales registrados</p>
      ) : (
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>ID / Chapeta</th>
              <th style={styles.th}>Nombre</th>
              <th style={styles.th}>Especie</th>
              <th style={styles.th}>Sexo</th>
              <th style={styles.th}>Fecha de Nacimiento</th>
              <th style={styles.th}>Edad</th>
              <th style={styles.th}>Estado</th>
            </tr>
          </thead>
          <tbody>
            {filteredAnimals.map((animal, index) => {
              const { edad, estado } = getAnimalStatus(animal.fechaNacimiento);
              return (
                <tr key={index} style={styles.tr}>
                  <td style={styles.td}>{animal.id || "Sin ID"}</td>
                  <td style={styles.td}>{animal.nombre || "Sin nombre"}</td>
                  <td style={styles.td}>{animal.especie}</td>
                  <td style={styles.td}>{animal.sexo}</td>
                  <td style={styles.td}>{animal.fechaNacimiento || "No registrada"}</td>
                  <td style={styles.td}>{edad}</td>
                  <td style={styles.td}>
                    <span style={{
                      ...styles.badge,
                      backgroundColor: estado === "Recien Criado" ? "#4CAF50" : 
                                     estado === "En Crecimiento" ? "#FF9800" : "#2196F3"
                    }}>
                      {estado}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}

      <div style={styles.summary}>
        <p>Total de animales: {animals.length}</p>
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
  filterContainer: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "20px"
  },
  label: {
    fontWeight: "bold",
    color: "#333"
  },
  select: {
    padding: "8px 12px",
    borderRadius: "5px",
    border: "1px solid #ddd",
    fontSize: "14px"
  },
  empty: {
    textAlign: "center",
    color: "#666",
    padding: "40px"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "white",
    boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
    borderRadius: "8px",
    overflow: "hidden"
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
  badge: {
    padding: "4px 12px",
    borderRadius: "12px",
    color: "white",
    fontSize: "12px",
    fontWeight: "bold"
  },
  summary: {
    marginTop: "20px",
    padding: "15px",
    backgroundColor: "#f5f5f5",
    borderRadius: "5px",
    textAlign: "right",
    fontWeight: "bold"
  }
};

export default History;
