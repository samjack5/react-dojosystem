import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Edit, Trash2, LogOut, User, ArrowLeft, X } from "lucide-react";
import {
  getDisciplinasAPI,
  createDisciplinaAPI,
  updateDisciplinaAPI,
  deleteDisciplinaAPI,
} from "../services/api";

export default function GestionDisciplinas() {
  const navigate = useNavigate();
  const [disciplinas, setDisciplinas] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editingDisciplina, setEditingDisciplina] = useState(null);
  const [loading, setLoading] = useState(true);

  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");

  useEffect(() => {
    cargarDisciplinas();
  }, []);

  const cargarDisciplinas = async () => {
    try {
      const data = await getDisciplinasAPI();
      setDisciplinas(data);
    } catch (error) {
      console.error("Error al cargar disciplinas:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("usuario");
    navigate("/admin/login");
  };

  const handleNuevaDisciplina = () => {
    setEditingDisciplina(null);
    setShowModal(true);
  };

  const handleEditarDisciplina = (disciplina) => {
    setEditingDisciplina(disciplina);
    setShowModal(true);
  };

  const handleEliminarDisciplina = async (id) => {
    if (window.confirm("¿Estás seguro de eliminar esta disciplina?")) {
      try {
        await deleteDisciplinaAPI(id);
        alert("Disciplina eliminada exitosamente");
        cargarDisciplinas();
      } catch (error) {
        console.error("Error al eliminar:", error);
        alert("Error al eliminar la disciplina");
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
              <span className="text-xl">🥋</span>
            </div>
            <h1 className="text-xl font-bold">Gestión de Disciplinas</h1>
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
          <h2 className="text-3xl font-bold">Disciplinas Disponibles</h2>
          <button
            onClick={handleNuevaDisciplina}
            className="flex items-center gap-2 bg-yellow-400 text-black px-6 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-all"
          >
            <Plus className="w-5 h-5" />
            Nueva Disciplina
          </button>
        </div>

        {/* Tabla de disciplinas */}
        <div className="bg-zinc-900/50 backdrop-blur-sm rounded-xl border border-zinc-800/50 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-zinc-800/30 border-b border-zinc-800/50">
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Nombre
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Horario
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Capacidad
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Nivel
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
              {disciplinas.length > 0 ? (
                disciplinas.map((disciplina) => (
                  <tr
                    key={disciplina.id_disciplina}
                    className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors"
                  >
                    <td className="px-6 py-4 font-medium">
                      {disciplina.nombre}
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {disciplina.horario || "N/A"}
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {disciplina.capacidad_maxima || "N/A"}
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {disciplina.nivel || "N/A"}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                          disciplina.activo
                            ? "bg-green-500/20 text-green-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {disciplina.activo ? "Activa" : "Inactiva"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEditarDisciplina(disciplina)}
                          className="p-2 bg-blue-500/20 text-blue-400 rounded-lg hover:bg-blue-500/30 transition-colors"
                          title="Editar"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() =>
                            handleEliminarDisciplina(disciplina.id_disciplina)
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
                    No hay disciplinas registradas
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      {/* Modal de Formulario */}
      {showModal && (
        <ModalDisciplina
          disciplina={editingDisciplina}
          onClose={() => setShowModal(false)}
          onSuccess={() => {
            setShowModal(false);
            cargarDisciplinas();
          }}
        />
      )}
    </div>
  );
}

// Modal para crear/editar disciplina
function ModalDisciplina({ disciplina, onClose, onSuccess }) {
  const [formData, setFormData] = useState({
    nombre: disciplina?.nombre || "",
    horario: disciplina?.horario || "",
    capacidad_maxima: disciplina?.capacidad_maxima || "",
    nivel: disciplina?.nivel || "",
    activo: disciplina?.activo !== undefined ? disciplina.activo : true,
  });

  const isEditMode = !!disciplina;

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isEditMode) {
        await updateDisciplinaAPI(disciplina.id_disciplina, formData);
        alert("Disciplina actualizada exitosamente");
      } else {
        await createDisciplinaAPI(formData);
        alert("Disciplina creada exitosamente");
      }
      onSuccess();
    } catch (error) {
      console.error("Error al guardar disciplina:", error);
      alert("Error al guardar la disciplina");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl border border-zinc-700 max-w-2xl w-full overflow-hidden shadow-2xl">
        <div className="bg-zinc-800/50 p-6 border-b border-zinc-700 flex items-center justify-between">
          <h2 className="text-2xl font-bold">
            {isEditMode ? "Editar Disciplina" : "Crear Nueva Disciplina"}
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
                Nombre de la Disciplina{" "}
                <span className="text-yellow-400">*</span>
              </label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required
                placeholder="Ej: Karate, Judo, Taekwondo"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Horario</label>
              <input
                type="text"
                name="horario"
                value={formData.horario}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                placeholder="Ej: Lun-Vie 18:00-20:00"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Capacidad Máxima
              </label>
              <input
                type="number"
                name="capacidad_maxima"
                value={formData.capacidad_maxima}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                placeholder="Ej: 30"
                min="1"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Nivel</label>
              <select
                name="nivel"
                value={formData.nivel}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
              >
                <option value="">Seleccionar nivel</option>
                <option value="Principiante">Principiante</option>
                <option value="Intermedio">Intermedio</option>
                <option value="Avanzado">Avanzado</option>
                <option value="Todos">Todos los niveles</option>
              </select>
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
                Disciplina activa
              </label>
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
              {isEditMode ? "Actualizar" : "Crear"} Disciplina
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
