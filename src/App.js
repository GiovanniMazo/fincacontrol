import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Animals from "./pages/Animals";
import History from "./pages/History";
import Medications from "./pages/Medications";
import Agro from "./pages/Agro";

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));
  
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <nav style={styles.navbar}>
      <div style={styles.brand}>
        <span style={styles.logo}>🐄</span>
        <span style={styles.brandName}>FincaControl</span>
        <span style={styles.gio}>by GIO</span>
      </div>
      {user && (
        <div style={styles.navLinks}>
          <a href="/animals" style={styles.navLink}>🐄 Animales</a>
          <a href="/agro" style={styles.navLink}>🌾 Agro</a>
          <a href="/history" style={styles.navLink}>📋 Historial</a>
          <a href="/medications" style={styles.navLink}>💊 Medicamentos</a>
          <button onClick={handleLogout} style={styles.logoutBtn}>🚪 Salir</button>
        </div>
      )}
    </nav>
  );
}

function Footer() {
  return (
    <footer style={styles.footer}>
      <p>© 2024 <strong>GIO</strong> - FincaControl. Todos los derechos reservados.</p>
      <p style={styles.footerSub}>Desarrollado por GIO</p>
    </footer>
  );
}

function App() {
  return (
    <BrowserRouter>
      <div style={styles.app}>
        <Navbar />
        <div style={styles.content}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/animals" element={<Animals />} />
            <Route path="/history" element={<History />} />
            <Route path="/medications" element={<Medications />} />
            <Route path="/agro" element={<Agro />} />
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#f5f5f5"
  },
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#2c3e50",
    color: "white",
    boxShadow: "0 2px 4px rgba(0,0,0,0.2)"
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },
  logo: {
    fontSize: "24px"
  },
  brandName: {
    fontSize: "20px",
    fontWeight: "bold"
  },
  gio: {
    backgroundColor: "#e74c3c",
    padding: "2px 8px",
    borderRadius: "4px",
    fontSize: "12px",
    fontWeight: "bold"
  },
  navLinks: {
    display: "flex",
    alignItems: "center",
    gap: "20px"
  },
  navLink: {
    color: "white",
    textDecoration: "none",
    padding: "8px 15px",
    borderRadius: "5px",
    transition: "background 0.3s"
  },
  logoutBtn: {
    padding: "8px 15px",
    backgroundColor: "#e74c3c",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer"
  },
  content: {
    flex: 1,
    padding: "20px"
  },
  footer: {
    textAlign: "center",
    padding: "20px",
    backgroundColor: "#2c3e50",
    color: "white",
    marginTop: "auto"
  },
  footerSub: {
    fontSize: "12px",
    color: "#bdc3c7",
    marginTop: "5px"
  }
};

export default App;
