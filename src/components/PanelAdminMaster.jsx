import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Shield, Plus, Edit, Trash2, LogOut, User } from "lucide-react";
import {
  getEmpleadosAPI,
  createEmpleadoAPI,
  updateEmpleadoAPI,
  deleteEmpleadoAPI,
} from "../services/api";

export default function PanelAdminMaster() {
  const navigate = useNavigate();
  const [empleados, setEmpleados] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingEmpleado, setEditingEmpleado] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarEmpleados();
  }, []);

  const cargarEmpleados = async () => {
    try {
      const data = await getEmpleadosAPI();
      setEmpleados(data);
    } catch (error) {
      console.error("Error al cargar empleados:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("usuario");
    navigate("/admin/login");
  };

  const handleNuevoAdmin = () => {
    setEditingEmpleado(null);
    setShowModal(true);
  };

  const handleEditarEmpleado = (empleado) => {
    setEditingEmpleado(empleado);
    setShowModal(true);
  };

  const handleEliminarEmpleado = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar este empleado?")) {
      try {
        await deleteEmpleadoAPI(id);
        alert("Empleado eliminado exitosamente");
        cargarEmpleados();
      } catch (error) {
        console.error("Error al eliminar:", error);
        alert("Error al eliminar el empleado");
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-neutral-900 to-stone-900 text-white flex items-center justify-center">
        <div className="text-2xl">Cargando...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-neutral-900 to-stone-900 text-white">
      {/* Header */}
      <header className="bg-black/40 backdrop-blur-sm border-b border-zinc-800/50 px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-black" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Panel Master</h1>
              <p className="text-sm text-gray-400">
                Administración de usuarios y recuperación de acceso
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/admin/panel")}
              className="px-6 py-2.5 bg-zinc-800 text-white rounded-lg font-semibold hover:bg-zinc-700 transition-all flex items-center gap-2"
            >
              <User className="w-5 h-5" />
              Ver Clientes
            </button>
            <button
              onClick={handleLogout}
              className="p-2.5 hover:bg-zinc-800 rounded-lg transition-colors"
              title="Cerrar sesión"
            >
              <LogOut className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-red-700 rounded-full flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-8 py-8">
        <div className="mb-8 bg-red-500/10 border-2 border-red-500 rounded-xl p-6">
          <h2 className="text-2xl font-bold text-red-400 mb-2">
            🔑 Acceso Master
          </h2>
          <p className="text-gray-300">
            Esta es una vista especial con acceso completo al sistema. Puedes
            crear nuevos administradores y empleados, o recuperar acceso de
            cuentas existentes. Usa este panel con responsabilidad.
          </p>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">
            Gestión de Empleados y Administradores
          </h2>
          <button
            onClick={handleNuevoAdmin}
            className="flex items-center gap-2 bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-all"
          >
            <Plus className="w-5 h-5" />
            Crear Nuevo Usuario
          </button>
        </div>

        {/* Tabla de empleados */}
        <div className="bg-zinc-900/50 backdrop-blur-sm rounded-xl border border-zinc-800/50 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-zinc-800/30 border-b border-zinc-800/50">
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Usuario
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Nombre Completo
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Rol
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Correo
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Teléfono
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {empleados.length > 0 ? (
                empleados.map((empleado) => (
                  <tr
                    key={empleado.id_empleado}
                    className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium">
                      {empleado.usuario}
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {empleado.nombre} {empleado.apellidoP}{" "}
                      {empleado.apellidoM}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                          empleado.rol === "admin"
                            ? "bg-purple-500/20 text-purple-400"
                            : "bg-blue-500/20 text-blue-400"
                        }`}
                      >
                        {empleado.rol === "admin"
                          ? "Administrador"
                          : "Empleado"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {empleado.correo_electronico || "N/A"}
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {empleado.telefono || "N/A"}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditarEmpleado(empleado)}
                          className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors"
                          title="Editar"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() =>
                            handleEliminarEmpleado(empleado.id_empleado)
                          }
                          className="p-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-8 text-center text-gray-400"
                  >
                    No hay empleados registrados
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      {/* Modal de Formulario */}
      {showModal && (
        <ModalEmpleado
          empleado={editingEmpleado}
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            setShowModal(false);
            cargarEmpleados();
          }}
        />
      )}
    </div>
  );
}

// Modal para crear/editar empleado
function ModalEmpleado({ empleado, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    usuario: empleado?.usuario || "",
    contrasena: "",
    nombre: empleado?.nombre || "",
    apellidoP: empleado?.apellidoP || "",
    apellidoM: empleado?.apellidoM || "",
    telefono: empleado?.telefono || "",
    correo_electronico: empleado?.correo_electronico || "",
    rol: empleado?.rol || "empleado",
  });

  const isEditMode = !!empleado;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEditMode) {
        // En modo edición, solo enviar contraseña si no está vacía
        const dataToUpdate = { ...formData };
        if (!dataToUpdate.contrasena || dataToUpdate.contrasena.trim() === "") {
          delete dataToUpdate.contrasena;
        }
        await updateEmpleadoAPI(empleado.id_empleado, dataToUpdate);
        alert("Empleado actualizado exitosamente");
      } else {
        await createEmpleadoAPI(formData);
        alert("Empleado creado exitosamente");
      }
      onSuccess();
    } catch (error) {
      console.error("Error al guardar empleado:", error);
      alert("Error al guardar el empleado");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl border border-zinc-700 max-w-2xl w-full overflow-hidden shadow-2xl">
        <div className="bg-zinc-800/50 p-6 border-b border-zinc-700">
          <h2 className="text-2xl font-bold">
            {isEditMode
              ? "Editar Empleado/Admin"
              : "Crear Nuevo Empleado/Admin"}
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Usuario <span className="text-yellow-400">*</span>
              </label>
              <input
                type="text"
                name="usuario"
                value={formData.usuario}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Contraseña{" "}
                {!isEditMode && <span className="text-yellow-400">*</span>}
              </label>
              <input
                type="password"
                name="contrasena"
                value={formData.contrasena}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required={!isEditMode}
                placeholder={isEditMode ? "Dejar vacío para no cambiar" : ""}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Nombre <span className="text-yellow-400">*</span>
              </label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Apellido Paterno <span className="text-yellow-400">*</span>
              </label>
              <input
                type="text"
                name="apellidoP"
                value={formData.apellidoP}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Apellido Materno
              </label>
              <input
                type="text"
                name="apellidoM"
                value={formData.apellidoM}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Rol <span className="text-yellow-400">*</span>
              </label>
              <select
                name="rol"
                value={formData.rol}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required
              >
                <option value="empleado">Empleado</option>
                <option value="admin">Administrador</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Teléfono</label>
              <input
                type="tel"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                placeholder="+52 777 123 4567"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Correo Electrónico
              </label>
              <input
                type="email"
                name="correo_electronico"
                value={formData.correo_electronico}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                placeholder="ejemplo@correo.com"
              />
            </div>
          </div>

          <div className="flex gap-4 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-transparent border border-zinc-700 text-white rounded-lg font-semibold hover:bg-zinc-800 transition-all"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-yellow-400 text-black rounded-lg font-semibold hover:bg-yellow-500 transition-all"
            >
              {isEditMode ? "Actualizar" : "Crear"} Empleado
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
