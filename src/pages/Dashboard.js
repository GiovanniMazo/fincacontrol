import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

function Dashboard() {
  const navigate = useNavigate();
  const { isAdmin } = useAuth();
  const [animals, setAnimals] = useState([]);
  const [medications, setMedications] = useState([]);
  const [fumigaciones, setFumigaciones] = useState([]);
  const [trabajadores, setTrabajadores] = useState([]);

  useEffect(() => {
    const storedAnimals = JSON.parse(localStorage.getItem("animals")) || [];
    const storedMedications = JSON.parse(localStorage.getItem("medications")) || [];
    const storedFumigaciones = JSON.parse(localStorage.getItem("fumigaciones")) || [];
    const storedTrabajadores = JSON.parse(localStorage.getItem("trabajadores")) || [];
    
    setAnimals(storedAnimals);
    setMedications(storedMedications);
    setFumigaciones(storedFumigaciones);
    setTrabajadores(storedTrabajadores);
  }, []);

  const recentAnimals = animals.slice(-5).reverse();
  
  const activeAnimals = animals.filter(a => a.estado !== "Vendido").length;
  const sickAnimals = animals.filter(a => a.estado === "Enfermo").length;
  const hembraCount = animals.filter(a => a.sexo === "Hembra").length;
  const machoCount = animals.filter(a => a.sexo === "Macho").length;

  const stats = [
    {
      label: "Total Animales",
      value: animals.length,
      icon: "🐄",
      color: "var(--primary)",
      bg: "rgba(30, 58, 95, 0.1)"
    },
    {
      label: "Hembras",
      value: hembraCount,
      icon: "♀️",
      color: "var(--accent)",
      bg: "rgba(39, 174, 96, 0.1)"
    },
    {
      label: "Machos",
      value: machoCount,
      icon: "♂️",
      color: "var(--secondary)",
      bg: "rgba(52, 152, 219, 0.1)"
    },
    {
      label: "Enfermos",
      value: sickAnimals,
      icon: "🤒",
      color: "var(--danger)",
      bg: "rgba(231, 76, 60, 0.1)"
    },
    {
      label: "Medicamentos",
      value: medications.length,
      icon: "💊",
      color: "#8E44AD",
      bg: "rgba(142, 68, 173, 0.1)"
    },
    {
      label: "Fumigaciones",
      value: fumigaciones.length,
      icon: "🔥",
      color: "var(--warning)",
      bg: "rgba(243, 156, 18, 0.1)"
    },
    {
      label: "Trabajadores",
      value: trabajadores.length,
      icon: "👷",
      color: "#16A085",
      bg: "rgba(22, 160, 133, 0.1)"
    }
  ];

  const quickActions = isAdmin() ? [
    { label: "Agregar Animal", icon: "➕", path: "/animals", color: "var(--primary)" },
    { label: "Medicamentos", icon: "💊", path: "/medications", color: "#8E44AD" },
    { label: "Agro", icon: "🌾", path: "/agro", color: "var(--accent)" },
    { label: "Historial", icon: "📋", path: "/history", color: "var(--secondary)" }
  ] : [
    { label: "Medicamentos", icon: "💊", path: "/medications", color: "#8E44AD" },
    { label: "Agro", icon: "🌾", path: "/agro", color: "var(--accent)" },
    { label: "Historial", icon: "📋", path: "/history", color: "var(--secondary)" }
  ];

  return (
    <div className="container">
      <div className="page-header">
        <h2 className="page-title">📊 Panel de Control</h2>
        <p style={{ color: 'var(--text-secondary)', marginTop: '4px' }}>
          Bienvenido al sistema de gestión ganadera
        </p>
      </div>

      {/* Stats Grid */}
      <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))' }}>
        {stats.map((stat, index) => (
          <div 
            key={index} 
            className="stat-card" 
            style={{ 
              background: stat.bg,
              border: `1px solid ${stat.color}30`
            }}
          >
            <div style={{ fontSize: '32px', marginBottom: '8px' }}>{stat.icon}</div>
            <div className="stat-value" style={{ color: stat.color, fontSize: '32px' }}>{stat.value}</div>
            <div className="stat-label" style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">⚡ Accesos Rápidos</h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '12px' }}>
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => navigate(action.path)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '12px',
                padding: '16px 20px',
                background: action.color,
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                cursor: 'pointer',
                fontSize: '14px',
                fontWeight: '600',
                transition: 'all 0.2s ease',
                boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
              }}
              onMouseOver={(e) => {
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 6px 16px rgba(0,0,0,0.2)';
              }}
              onMouseOut={(e) => {
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
              }}
            >
              <span style={{ fontSize: '24px' }}>{action.icon}</span>
              {action.label}
            </button>
          ))}
        </div>
      </div>

      {/* Recent Animals */}
      <div className="card">
        <div className="card-header">
          <h3 className="card-title">🐄 Animales Recientes</h3>
          <button 
            onClick={() => navigate("/animals")}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--secondary)',
              cursor: 'pointer',
              fontSize: '13px',
              fontWeight: '500'
            }}
          >
            Ver todos →
          </button>
        </div>
        
        {recentAnimals.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">🐄</div>
            <p className="empty-text">No hay animales registrados</p>
            {isAdmin() && (
              <button 
                onClick={() => navigate("/animals")}
                style={{
                  marginTop: '12px',
                  padding: '10px 20px',
                  background: 'var(--primary)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontWeight: '500'
                }}
              >
                ➕ Agregar Primer Animal
              </button>
            )}
          </div>
        ) : (
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nombre</th>
                  <th>Especie</th>
                  <th>Sexo</th>
                  <th>Estado</th>
                  <th>Peso</th>
                </tr>
              </thead>
              <tbody>
                {recentAnimals.map((animal, index) => (
                  <tr key={index}>
                    <td>{animal.id || "—"}</td>
                    <td><strong>{animal.nombre || "Sin nombre"}</strong></td>
                    <td>{animal.especie}</td>
                    <td>{animal.sexo === 'Hembra' ? '♀️' : '♂️'} {animal.sexo}</td>
                    <td>
                      <span style={{
                        padding: '4px 10px',
                        borderRadius: '12px',
                        fontSize: '11px',
                        fontWeight: '600',
                        background: animal.estado === 'Enfermo' ? 'var(--danger-light)' : 
                                   animal.estado === 'Vendido' ? 'var(--warning-light)' : 'var(--success-light)',
                        color: animal.estado === 'Enfermo' ? '#C0392B' : 
                               animal.estado === 'Vendido' ? '#B7950B' : 'var(--success-dark, #1E8449)'
                      }}>
                        {animal.estado || 'Activo'}
                      </span>
                    </td>
                    <td>{animal.peso ? `${animal.peso} kg` : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Summary Footer */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '16px',
        marginTop: '8px'
      }}>
        <div className="card" style={{ textAlign: 'center', background: 'var(--background)' }}>
          <h4 style={{ margin: '0 0 8px', color: 'var(--primary)', fontSize: '14px' }}>📈 Producción</h4>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '13px' }}>
            {animals.length > 0 
              ? `${Math.round((hembraCount / animals.length) * 100)}% hembras / ${Math.round((machoCount / animals.length) * 100)}% machos`
              : 'Sin datos'
            }
          </p>
        </div>
        <div className="card" style={{ textAlign: 'center', background: 'var(--background)' }}>
          <h4 style={{ margin: '0 0 8px', color: 'var(--primary)', fontSize: '14px' }}>🌱 Cultivos</h4>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '13px' }}>
            {fumigaciones.length} fumigaciones registradas
          </p>
        </div>
        <div className="card" style={{ textAlign: 'center', background: 'var(--background)' }}>
          <h4 style={{ margin: '0 0 8px', color: 'var(--primary)', fontSize: '14px' }}>👥 Personal</h4>
          <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '13px' }}>
            {trabajadores.length} trabajadores activos
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
