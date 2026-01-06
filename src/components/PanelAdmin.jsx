import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Plus, LogOut, User, Users, FileText } from "lucide-react";
import { getAsistenciasAPI, getClientesAPI } from "../services/api";
import DetalleCliente from "./DetalleCliente";

export default function PanelAdmin() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedClient, setSelectedClient] = useState(null);
  const [asistencias, setAsistencias] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [vistaActual, setVistaActual] = useState("asistencias"); // 'asistencias' o 'clientes'

  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");

  useEffect(() => {
    cargarDatos();
  }, [vistaActual]);

  const cargarDatos = async () => {
    try {
      if (vistaActual === "asistencias") {
        const dataAsistencias = await getAsistenciasAPI();
        setAsistencias(dataAsistencias);
      } else {
        const dataClientes = await getClientesAPI();
        setClientes(dataClientes);
      }
    } catch (error) {
      console.error("Error al cargar datos:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRowClick = (item) => {
    if (vistaActual === "asistencias") {
      setSelectedClient({
        id: item.id_cliente,
        name: item.nombre_completo,
        discipline: item.disciplina_nombre,
      });
    } else {
      setSelectedClient({
        id: item.id_cliente,
        name: `${item.nombre} ${item.apellidoP}`,
        discipline: item.disciplina_nombre,
      });
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("usuario");
    navigate("/admin/login");
  };

  const filteredAsistencias = asistencias.filter(
    (asistencia) =>
      asistencia.nombre_completo
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase()) ||
      asistencia.disciplina_nombre
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase())
  );

  const filteredClientes = clientes.filter(
    (cliente) =>
      cliente.nombre?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cliente.apellidoP?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cliente.disciplina_nombre
        ?.toLowerCase()
        .includes(searchQuery.toLowerCase())
  );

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
              <span className="text-xl">⭐</span>
            </div>
            <h1 className="text-xl font-bold">Panel de Administrador</h1>
          </div>

          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-2.5 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/admin/cliente/nuevo")}
              className="flex items-center gap-2 bg-yellow-400 text-black px-5 py-2.5 rounded-lg font-semibold hover:bg-yellow-500 transition-all"
            >
              <Plus className="w-5 h-5" />
              Registrar Nuevo Cliente
            </button>
            <button
              onClick={() => navigate("/admin/disciplinas")}
              className="flex items-center gap-2 bg-blue-500 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-blue-600 transition-all"
            >
              <span>🥋</span>
              Disciplinas
            </button>

            <button
              onClick={() => navigate("/admin/reportes")}
              className="flex items-center gap-2 bg-purple-500 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-purple-600 transition-all"
            >
              <FileText className="w-5 h-5" />
              Reportes
            </button>
            <button
              onClick={() => navigate("/admin/membresias")}
              className="..."
            >
              Gestión de Membresías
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

      <main className="px-8 py-8">
        {/* Tabs para cambiar vista */}
        <div className="flex gap-4 mb-6">
          <button
            onClick={() => setVistaActual("asistencias")}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              vistaActual === "asistencias"
                ? "bg-yellow-400 text-black"
                : "bg-zinc-800 text-gray-300 hover:bg-zinc-700"
            }`}
          >
            <span>📋</span>
            Últimos Accesos
          </button>
          <button
            onClick={() => setVistaActual("clientes")}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all ${
              vistaActual === "clientes"
                ? "bg-yellow-400 text-black"
                : "bg-zinc-800 text-gray-300 hover:bg-zinc-700"
            }`}
          >
            <Users className="w-5 h-5" />
            Todos los Clientes
          </button>
        </div>

        <h2 className="text-3xl font-bold mb-6">
          {vistaActual === "asistencias"
            ? "Últimos Accesos"
            : "Todos los Clientes"}
        </h2>

        <div className="bg-zinc-900/50 backdrop-blur-sm rounded-xl border border-zinc-800/50 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-zinc-800/30 border-b border-zinc-800/50">
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Nombre Completo
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Disciplina
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Membresía
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  {vistaActual === "asistencias" ? "Fecha y Hora" : "Estado"}
                </th>
                {vistaActual === "asistencias" && (
                  <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                    Alerta
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {vistaActual === "asistencias" ? (
                filteredAsistencias.length > 0 ? (
                  filteredAsistencias.map((asistencia) => (
                    <tr
                      key={asistencia.id_asistencia}
                      onClick={() => handleRowClick(asistencia)}
                      className="border-b border-zinc-800/50 hover:bg-zinc-800/30 cursor-pointer transition-colors"
                    >
                      <td className="px-6 py-4 font-medium">
                        {asistencia.nombre_completo}
                      </td>
                      <td className="px-6 py-4 text-gray-400">
                        {asistencia.disciplina_nombre}
                      </td>
                      <td className="px-6 py-4 text-gray-400">
                        {asistencia.membresia_nombre}
                      </td>
                      <td className="px-6 py-4 text-gray-400">
                        {new Date(asistencia.fecha_hora).toLocaleString(
                          "es-MX"
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                            asistencia.alerta_mostrada === "pago_vencido"
                              ? "bg-red-500/20 text-red-400"
                              : asistencia.alerta_mostrada ===
                                "proximo_vencimiento"
                              ? "bg-yellow-500/20 text-yellow-400"
                              : "bg-green-500/20 text-green-400"
                          }`}
                        >
                          {asistencia.alerta_mostrada === "pago_vencido"
                            ? "Pago Vencido"
                            : asistencia.alerta_mostrada ===
                              "proximo_vencimiento"
                            ? "Por Vencer"
                            : "Al Día"}
                        </span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-8 text-center text-gray-400"
                    >
                      No se encontraron resultados
                    </td>
                  </tr>
                )
              ) : filteredClientes.length > 0 ? (
                filteredClientes.map((cliente) => (
                  <tr
                    key={cliente.id_cliente}
                    onClick={() => handleRowClick(cliente)}
                    className="border-b border-zinc-800/50 hover:bg-zinc-800/30 cursor-pointer transition-colors"
                  >
                    <td className="px-6 py-4 font-medium">
                      {cliente.nombre} {cliente.apellidoP}
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {cliente.disciplina_nombre || "N/A"}
                    </td>
                    <td className="px-6 py-4 text-gray-400">
                      {cliente.nombre_membresia || "N/A"}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold ${
                          cliente.estado === "activo"
                            ? "bg-green-500/20 text-green-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {cliente.estado || "Activo"}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-8 text-center text-gray-400"
                  >
                    No se encontraron clientes
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </main>

      {selectedClient && (
        <DetalleCliente
          client={selectedClient}
          onClose={() => setSelectedClient(null)}
        />
      )}
    </div>
  );
}
