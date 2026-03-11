import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("usuario");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!username || !password) {
      setError("Por favor complete todos los campos");
      return;
    }
    localStorage.setItem("user", JSON.stringify({ username, role }));
    navigate("/dashboard");
  }

  return (
    <div style={{ 
      minHeight: 'calc(100vh - 60px)', 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      padding: '20px',
      background: 'linear-gradient(135deg, #1E3A5F 0%, #2C5282 50%, #1E3A5F 100%)'
    }}>
      <div className="card" style={{ 
        maxWidth: '420px', 
        width: '100%', 
        padding: '40px 36px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.3)',
        borderRadius: '16px'
      }}>
        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <span style={{ fontSize: '72px', display: 'block', marginBottom: '8px' }}>🐄</span>
          <h1 style={{ margin: '0 0 6px', color: 'var(--primary)', fontSize: '28px', fontWeight: '700' }}>FincaControl</h1>
          <span style={{ 
            display: 'inline-block', 
            background: 'var(--accent)', 
            color: 'white', 
            padding: '4px 14px', 
            borderRadius: '20px', 
            fontSize: '12px', 
            fontWeight: '600',
            letterSpacing: '0.5px'
          }}>GIO</span>
          <p style={{ 
            color: 'var(--text-secondary)', 
            fontSize: '14px', 
            marginTop: '12px',
            fontWeight: 500
          }}>Sistema de Gestión Ganadera</p>
        </div>
        
        <h2 style={{ 
          textAlign: 'center', 
          color: 'var(--text-secondary)', 
          marginBottom: '24px', 
          fontSize: '18px', 
          fontWeight: '500' 
        }}>Iniciar Sesión</h2>
        
        {error && (
          <div style={{ 
            background: 'var(--danger-light)', 
            color: '#C0392B', 
            padding: '12px 16px', 
            borderRadius: '8px', 
            marginBottom: '16px',
            fontSize: '14px',
            textAlign: 'center'
          }}>
            {error}
          </div>
        )}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Usuario</label>
            <input
              type="text"
              value={username}
              onChange={(e) => { setUsername(e.target.value); setError(""); }}
              className="form-control"
              placeholder="Ingrese su usuario"
              style={{ padding: '14px 16px', fontSize: '15px' }}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              className="form-control"
              placeholder="Ingrese su contraseña"
              style={{ padding: '14px 16px', fontSize: '15px' }}
            />
          </div>
          
          <div className="form-group">
            <label className="form-label">Tipo de usuario</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="form-control"
              style={{ padding: '14px 16px', fontSize: '15px' }}
            >
              <option value="administrador">👨‍💼 Administrador</option>
              <option value="usuario">👨‍🌾 Usuario</option>
            </select>
          </div>
          
          <button 
            type="submit" 
            className="btn btn-success" 
            style={{ 
              width: '100%', 
              marginTop: '12px',
              padding: '16px 24px',
              fontSize: '16px',
              fontWeight: '600',
              borderRadius: '8px',
              height: 'auto'
            }}
          >
            🚪 Ingresar al Sistema
          </button>
        </form>
        
        <p style={{ 
          textAlign: 'center', 
          marginTop: '20px', 
          color: 'var(--text-muted)', 
          fontSize: '12px',
          lineHeight: '1.6'
        }}>
          Seleccione <strong style={{ color: 'var(--primary)' }}>Administrador</strong> para acceso completo<br/>
          o <strong style={{ color: 'var(--primary)' }}>Usuario</strong> para acceso limitado
        </p>
        
        <div style={{ 
          textAlign: 'center', 
          marginTop: '24px', 
          paddingTop: '20px', 
          borderTop: '1px solid var(--border-light)', 
          fontSize: '11px', 
          color: 'var(--text-muted)' 
        }}>
          <p>© 2024 <strong>GIO</strong> - Todos los derechos reservados</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
