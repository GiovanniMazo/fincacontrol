import { BrowserRouter, Routes, Route, Navigate, Link, useLocation } from "react-router-dom";
import { useState, useEffect, createContext, useContext } from "react";
import Login from "./pages/Login";
import Animals from "./pages/Animals";
import History from "./pages/History";
import Medications from "./pages/Medications";
import Agro from "./pages/Agro";
import Dashboard from "./pages/Dashboard";
import { ToastContainer, useToast } from "./components/Toast";

// Create toast context
const ToastContext = createContext();

export function useToastContext() {
  return useContext(ToastContext);
}

function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));
  const location = useLocation();
  
  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="nav-bar">
      <Link to="/dashboard" className="nav-brand">
        <span className="nav-logo">🐄</span>
        <span className="nav-brand-name">FincaControl</span>
        <span className="nav-brand-tag">GIO</span>
      </Link>
      {user && (
        <div className="nav-links">
          <Link to="/dashboard" className={`nav-link ${isActive('/dashboard') ? 'active' : ''}`}>
            📊 <span>Dashboard</span>
          </Link>
          <Link to="/animals" className={`nav-link ${isActive('/animals') ? 'active' : ''}`}>
            🐄 <span>Animales</span>
          </Link>
          <Link to="/agro" className={`nav-link ${isActive('/agro') ? 'active' : ''}`}>
            🌾 <span>Agro</span>
          </Link>
          <Link to="/history" className={`nav-link ${isActive('/history') ? 'active' : ''}`}>
            📋 <span>Historial</span>
          </Link>
          <Link to="/medications" className={`nav-link ${isActive('/medications') ? 'active' : ''}`}>
            💊 <span>Medicamentos</span>
          </Link>
          <button onClick={handleLogout} className="btn btn-sm" style={{ background: 'rgba(255,255,255,0.15)', color: 'white', border: 'none', marginLeft: '8px' }}>
            🚪 <span>Salir</span>
          </button>
        </div>
      )}
    </nav>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <p>© 2024 <strong>GIO</strong> - FincaControl. Todos los derechos reservados.</p>
    </footer>
  );
}

function AppContent() {
  const toastHook = useToast();
  
  return (
    <ToastContext.Provider value={toastHook}>
      <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />
        <div style={{ flex: 1, padding: '24px' }}>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/animals" element={<Animals />} />
            <Route path="/history" element={<History />} />
            <Route path="/medications" element={<Medications />} />
            <Route path="/agro" element={<Agro />} />
            <Route path="/" element={<Navigate to="/login" replace />} />
          </Routes>
        </div>
        <Footer />
      </div>
      <ToastContainer 
        toasts={toastHook.toasts} 
        removeToast={toastHook.removeToast} 
      />
    </ToastContext.Provider>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
