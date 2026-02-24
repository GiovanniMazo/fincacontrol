import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("usuario");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    if (!username || !password) {
      alert("Por favor complete todos los campos");
      return;
    }
    // Guardar sesión en localStorage
    localStorage.setItem("user", JSON.stringify({ username, role }));
    // Redireccionar según el rol
    navigate("/animals");
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.logoSection}>
          <span style={styles.logo}>🐄</span>
          <h1 style={styles.title}>FincaControl</h1>
          <span style={styles.gio}>by GIO</span>
        </div>
        
        <h2 style={styles.subtitle}>Iniciar Sesión</h2>
        
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.field}>
            <label style={styles.label}>Usuario:</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={styles.input}
              placeholder="Ingrese su usuario"
            />
          </div>
          
          <div style={styles.field}>
            <label style={styles.label}>Contraseña:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
              placeholder="Ingrese su contraseña"
            />
          </div>
          
          <div style={styles.field}>
            <label style={styles.label}>Tipo de usuario:</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              style={styles.select}
            >
              <option value="administrador">👨‍💼 Administrador</option>
              <option value="usuario">👨‍🌾 Usuario</option>
            </select>
          </div>
          
          <button type="submit" style={styles.button}>
            Ingresar
          </button>
        </form>
        
        <p style={styles.info}>
          Seleccione <strong>Administrador</strong> para acceso completo<br/>
          o <strong>Usuario</strong> para acceso limitado
        </p>
        
        <div style={styles.footer}>
          <p>© 2024 <strong>GIO</strong> - Todos los derechos reservados</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "calc(100vh - 140px)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px"
  },
  card: {
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "10px",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
    maxWidth: "400px",
    width: "100%"
  },
  logoSection: {
    textAlign: "center",
    marginBottom: "20px"
  },
  logo: {
    fontSize: "48px"
  },
  title: {
    margin: "10px 0 5px",
    color: "#2c3e50"
  },
  gio: {
    display: "inline-block",
    backgroundColor: "#e74c3c",
    color: "white",
    padding: "4px 12px",
    borderRadius: "4px",
    fontSize: "14px",
    fontWeight: "bold"
  },
  subtitle: {
    textAlign: "center",
    color: "#555",
    marginBottom: "30px"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    gap: "15px"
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
    padding: "12px",
    borderRadius: "5px",
    border: "1px solid #ddd",
    fontSize: "14px"
  },
  select: {
    padding: "12px",
    borderRadius: "5px",
    border: "1px solid #ddd",
    fontSize: "14px",
    backgroundColor: "white"
  },
  button: {
    padding: "14px",
    backgroundColor: "#4CAF50",
    color: "white",
    border: "none",
    borderRadius: "5px",
    fontSize: "16px",
    cursor: "pointer",
    marginTop: "10px"
  },
  info: {
    textAlign: "center",
    marginTop: "20px",
    color: "#666",
    fontSize: "12px"
  },
  footer: {
    textAlign: "center",
    marginTop: "30px",
    paddingTop: "15px",
    borderTop: "1px solid #eee",
    fontSize: "11px",
    color: "#999"
  }
};

export default Login;
