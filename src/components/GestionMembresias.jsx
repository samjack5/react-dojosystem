import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Edit,
  Trash2,
  LogOut,
  User,
  ArrowLeft,
  X,
  DollarSign,
} from "lucide-react";
import {
  getMembresiasAPI,
  getDisciplinasAPI,
  createMembresiaAPI,
  updateMembresiaAPI,
  deleteMembresiaAPI,
} from "../services/api";

export default function GestionMembresias() {
  const navigate = useNavigate();
  const [membresias, setMembresias] = useState([]);
  const [disciplinas, setDisciplinas] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingMembresia, setEditingMembresia] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const [membresiasData, disciplinasData] = await Promise.all([
        getMembresiasAPI(),
        getDisciplinasAPI(),
      ]);
      setMembresias(membresiasData);
      setDisciplinas(disciplinasData);
    } catch (error) {
      console.error("Error al cargar datos:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("usuario");
    navigate("/admin/login");
  };

  const handleNuevaMembresia = () => {
    setEditingMembresia(null);
    setShowModal(true);
  };

  const handleEditarMembresia = (membresia) => {
    setEditingMembresia(membresia);
    setShowModal(true);
  };

  const handleEliminarMembresia = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar esta membresía?")) {
      try {
        await deleteMembresiaAPI(id);
        alert("Membresía eliminada exitosamente");
        cargarDatos();
      } catch (error) {
        console.error("Error al eliminar:", error);
        alert("Error al eliminar la membresía");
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
            <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
              <DollarSign className="w-5 h-5 text-black" />
            </div>
            <h1 className="text-xl font-bold">Gestión de Membresías</h1>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/admin/panel")}
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Volver al Panel
            </button>
            <button
              onClick={handleLogout}
              className="p-2.5 hover:bg-zinc-800 rounded-lg transition-colors"
              title="Cerrar sesión"
            >
              <LogOut className="w-5 h-5" />
            </button>
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-black" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold">Planes de Membresía</h2>
          <button
            onClick={handleNuevaMembresia}
            className="flex items-center gap-2 bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-all"
          >
            <Plus className="w-5 h-5" />
            Nueva Membresía
          </button>
        </div>

        {/* Tabla de membresías */}
        <div className="bg-zinc-900/50 backdrop-blur-sm rounded-xl border border-zinc-800/50 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-zinc-800/30 border-b border-zinc-800/50">
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Nombre
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Disciplina
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Tipo
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Duración
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Precio
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Estado
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {membresias.length > 0 ? (
                membresias.map((membresia) => (
                  <tr
                    key={membresia.id_membresia}
                    className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium">
                      {membresia.nombre}
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {membresia.disciplina_nombre || "Sin disciplina"}
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {membresia.tipo}
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {Math.round(membresia.duracion / 30)}{" "}
                      {Math.round(membresia.duracion / 30) === 1 ? "mes" : "meses"} ({membresia.duracion} días)
                    </td>
                    <td className="px-6 py-4 text-yellow-400 font-semibold">
                      ${membresia.precio}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                          membresia.activo
                            ? "bg-green-500/20 text-green-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {membresia.activo ? "Activa" : "Inactiva"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditarMembresia(membresia)}
                          className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors"
                          title="Editar"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() =>
                            handleEliminarMembresia(membresia.id_membresia)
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
                    colSpan="7"
                    className="px-6 py-8 text-center text-gray-400"
                  >
                    No hay membresías registradas
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      {/* Modal de Formulario */}
      {showModal && (
        <ModalMembresia
          membresia={editingMembresia}
          disciplinas={disciplinas}
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            setShowModal(false);
            cargarDatos();
          }}
        />
      )}
    </div>
  );
}

// Modal para crear/editar membresía
function ModalMembresia({ membresia, disciplinas, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    nombre: membresia?.nombre || "",
    id_disciplina: membresia?.id_disciplina || "",
    tipo: membresia?.tipo || "Mensual",
    duracion_meses: membresia ? Math.round(membresia.duracion / 30) : 1,
    precio: membresia?.precio || "",
    activo: membresia?.activo !== undefined ? membresia.activo : true,
  });

  const isEditMode = !!membresia;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nombre || !formData.id_disciplina || !formData.precio) {
      alert("Por favor completa todos los campos obligatorios");
      return;
    }

    try {
      const dataToSend = {
        nombre: formData.nombre,
        id_disciplina: parseInt(formData.id_disciplina),
        tipo: formData.tipo,
        duracion: parseInt(formData.duracion_meses) * 30, // Convertir meses a días
        precio: parseFloat(formData.precio),
        activo: formData.activo,
      };

      if (isEditMode) {
        await updateMembresiaAPI(membresia.id_membresia, dataToSend);
        alert("Membresía actualizada exitosamente");
      } else {
        await createMembresiaAPI(dataToSend);
        alert("Membresía creada exitosamente");
      }
      onSuccess();
    } catch (error) {
      console.error("Error al guardar membresía:", error);
      alert("Error al guardar la membresía");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl border border-zinc-700 max-w-2xl w-full overflow-hidden shadow-2xl">
        <div className="bg-zinc-800/50 p-6 border-b border-zinc-700 flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            {isEditMode ? "Editar Membresía" : "Crear Nueva Membresía"}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-zinc-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">
                Nombre de la Membresía{" "}
                <span className="text-yellow-400">*</span>
              </label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required
                placeholder="Ej: Karate Mensual, Judo Anual"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Disciplina <span className="text-yellow-400">*</span>
              </label>
              <select
                name="id_disciplina"
                value={formData.id_disciplina}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required
              >
                <option value="">Seleccionar disciplina</option>
                {disciplinas.map((d) => (
                  <option key={d.id_disciplina} value={d.id_disciplina}>
                    {d.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Tipo <span className="text-yellow-400">*</span>
              </label>
              <select
                name="tipo"
                value={formData.tipo}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required
              >
                <option value="Mensual">Mensual</option>
                <option value="Trimestral">Trimestral</option>
                <option value="Semestral">Semestral</option>
                <option value="Anual">Anual</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Duración (meses) <span className="text-yellow-400">*</span>
              </label>
              <input
                type="number"
                name="duracion_meses"
                value={formData.duracion_meses}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                placeholder="Ej: 1, 3, 6, 12"
                min="1"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Precio <span className="text-yellow-400">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                name="precio"
                value={formData.precio}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                placeholder="Ej: 500.00"
                min="0"
                required
              />
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                name="activo"
                id="activo"
                checked={formData.activo}
                onChange={handleChange}
                className="w-5 h-5 bg-zinc-800/50 border border-zinc-700 rounded focus:ring-2 focus:ring-yellow-400"
              />
              <label
                htmlFor="activo"
                className="text-sm font-medium cursor-pointer"
              >
                Membresía activa
              </label>
            </div>
          </div>

          <div className="bg-zinc-800/30 rounded-lg p-4">
            <p className="text-sm text-gray-400">
              💡 <strong>Nota:</strong> La membresía dará acceso a la disciplina
              seleccionada durante el período establecido.
            </p>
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
              {isEditMode ? "Actualizar" : "Crear"} Membresía
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
