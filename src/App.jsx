import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

// Importar componentes
import PaginaInicio from "./components/PaginaInicio";
import PaginaLogin from "./components/PaginaLogin";
import PanelAdmin from "./components/PanelAdmin";
import PanelAdminMaster from "./components/PanelAdminMaster";
import PanelEmpleado from "./components/PanelEmpleado";
import FormularioCliente from "./components/FormularioCliente";
import PaginaMembresias from "./components/PaginaMembresias";
import PaginaAcercaDe from "./components/PaginaAcercaDe";
import GestionDisciplinas from "./components/GestionDisciplinas";
import GestionReportes from "./components/GestionReportes";
import GestionMembresias from "./components/GestionMembresias";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Rutas Públicas */}
        <Route path="/" element={<PaginaInicio />} />
        <Route path="/membresias" element={<PaginaMembresias />} />
        <Route path="/acerca-de" element={<PaginaAcercaDe />} />
        <Route path="/admin/login" element={<PaginaLogin />} />
        <Route path="/admin/membresias" element={<GestionMembresias />} />

        {/* Rutas Protegidas - Solo Administradores */}
        <Route
          path="/admin/panel"
          element={
            <ProtectedRoute requiredRole={["admin", "master"]}>
              <PanelAdmin />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/reportes"
          element={
            <ProtectedRoute requiredRole={["admin", "master"]}>
              <GestionReportes />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/cliente/nuevo"
          element={
            <ProtectedRoute requiredRole={["admin", "master"]}>
              <FormularioCliente />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/disciplinas"
          element={
            <ProtectedRoute requiredRole={["admin", "master"]}>
              <GestionDisciplinas />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/cliente/editar/:id"
          element={
            <ProtectedRoute requiredRole={["admin", "master"]}>
              <FormularioCliente />
            </ProtectedRoute>
          }
        />

        {/* Rutas Protegidas - Solo Master */}
        <Route
          path="/admin/panel-master"
          element={
            <ProtectedRoute requiredRole="master">
              <PanelAdminMaster />
            </ProtectedRoute>
          }
        />

        {/* Rutas Protegidas - Empleados */}
        <Route
          path="/empleado/panel"
          element={
            <ProtectedRoute requiredRole={["empleado", "admin", "master"]}>
              <PanelEmpleado />
            </ProtectedRoute>
          }
        />

        {/* Redirección 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
