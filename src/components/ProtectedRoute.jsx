import { Navigate, useLocation } from "react-router-dom";

export default function ProtectedRoute({ children, requiredRole }) {
  const location = useLocation();
  const isAuthenticated = localStorage.getItem("isAuthenticated") === "true";
  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");

  // Si no está autenticado, redirigir al login
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />;
  }

  // Si requiere un rol específico y no lo tiene, redirigir
  if (requiredRole) {
    const roles = Array.isArray(requiredRole) ? requiredRole : [requiredRole];
    if (!roles.includes(usuario.rol)) {
      return <Navigate to="/admin/login" replace />;
    }
  }

  return children;
}
