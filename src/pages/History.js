import { useState, useEffect } from "react";

function History() {
  const [animals, setAnimals] = useState([]);
  const [filter, setFilter] = useState("todos");

  useEffect(() => {
    const storedAnimals = JSON.parse(localStorage.getItem("animals")) || [];
    setAnimals(storedAnimals);
  }, []);

  // Calcular edad del animal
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

  // Color según estado
  const getBadgeColor = (estado) => {
    switch(estado) {
      case "Recien Criado": return "var(--success)";
      case "En Crecimiento": return "var(--warning)";
      case "Adulto": return "var(--secondary)";
      default: return "var(--text-muted)";
    }
  };

  return (
    <div className="container">
      <div className="page-header">
        <h2 className="page-title">📋 Historial de Animales</h2>
      </div>
      
      <div className="filter-bar">
        <span className="filter-label">Filtrar por estado:</span>
        <select 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
          className="filter-select"
        >
          <option value="todos">Todos</option>
          <option value="Recien Criado">Recien Criado</option>
          <option value="En Crecimiento">En Crecimiento</option>
          <option value="Adulto">Adulto</option>
        </select>
      </div>

      {filteredAnimals.length === 0 ? (
        <div className="card">
          <div className="empty-state">
            <div className="empty-icon">📋</div>
            <p className="empty-text">No hay animales registrados</p>
          </div>
        </div>
      ) : (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>ID / Chapeta</th>
                <th>Nombre</th>
                <th>Especie</th>
                <th>Sexo</th>
                <th>Fecha de Nacimiento</th>
                <th>Edad</th>
                <th>Estado</th>
              </tr>
            </thead>
            <tbody>
              {filteredAnimals.map((animal, index) => {
                const { edad, estado } = getAnimalStatus(animal.fechaNacimiento);
                return (
                  <tr key={index}>
                    <td>{animal.id || "Sin ID"}</td>
                    <td><strong>{animal.nombre || "Sin nombre"}</strong></td>
                    <td>{animal.especie}</td>
                    <td>{animal.sexo}</td>
                    <td>{animal.fechaNacimiento || "No registrada"}</td>
                    <td>{edad}</td>
                    <td>
                      <span style={{
                        backgroundColor: getBadgeColor(estado) + '20',
                        color: getBadgeColor(estado),
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        fontWeight: '600'
                      }}>
                        {estado}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="card mt-3" style={{ textAlign: 'right', background: 'var(--background)' }}>
        <p style={{ margin: 0, color: 'var(--text-secondary)', fontWeight: '500' }}>Total de animales: <strong>{animals.length}</strong></p>
      </div>
    </div>
  );
}

export default History;
