import { useState, useEffect } from "react";

export function useAuth() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // Iniciar sesión
  const login = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  // Cerrar sesión
  const logout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  // Verificar si es administrador
  const isAdmin = () => {
    return user && user.role === "administrador";
  };

  // Verificar si es usuario normal
  const isUser = () => {
    return user && user.role === "usuario";
  };

  // Permisos
  const canDelete = () => {
    return user && user.role === "administrador";
  };

  const canEdit = () => {
    return user && user.role === "administrador";
  };

  const canAdd = () => {
    return user && (user.role === "administrador" || user.role === "usuario");
  };

  return {
    user,
    loading,
    login,
    logout,
    isAdmin,
    isUser,
    canDelete,
    canEdit,
    canAdd,
    isAuthenticated: !!user
  };
}

export default useAuth;
