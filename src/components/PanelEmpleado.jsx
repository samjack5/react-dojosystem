import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  LogOut,
  User,
  DollarSign,
  AlertTriangle,
  FileText,
} from "lucide-react";
import {
  getClientesAPI,
  getClientesPagosPendientesAPI,
  registrarPagoAPI,
  getMembresiasAPI,
} from "../services/api";
import HistorialPagos from "./HistorialPagos";
import ModalRegistroPagoRapido from "./ModalRegistroPagoRapido";

export default function PanelEmpleado() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [clientes, setClientes] = useState([]);
  const [clientesPendientes, setClientesPendientes] = useState([]);
  const [selectedCliente, setSelectedCliente] = useState(null);
  const [showPagoModal, setShowPagoModal] = useState(false);
  const [membresias, setMembresias] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showHistorial, setShowHistorial] = useState(false);
  const [selectedClienteHistorial, setSelectedClienteHistorial] =
    useState(null);

  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      const [clientesData, pendientesData, membresiasData] = await Promise.all([
        getClientesAPI(),
        getClientesPagosPendientesAPI(),
        getMembresiasAPI(),
      ]);

      setClientes(clientesData);
      setClientesPendientes(pendientesData);
      setMembresias(membresiasData);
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

  const handleRegistrarPago = async (cliente) => {
    setSelectedCliente(cliente);
    setShowPagoModal(true);
  };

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
              <span className="text-xl">👤</span>
            </div>
            <div>
              <h1 className="text-xl font-bold">Panel de Empleado</h1>
              <p className="text-sm text-gray-400">
                Bienvenido, {usuario.nombre}
              </p>
            </div>
          </div>

          <div className="flex-1 max-w-2xl mx-8">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Buscar clientes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-2.5 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
              />
            </div>
          </div>

          <div className="flex items-center gap-4">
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
        {/* Alertas de pagos pendientes */}
        {clientesPendientes.length > 0 && (
          <div className="mb-8 bg-red-500/10 border-2 border-red-500 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertTriangle className="w-6 h-6 text-red-400" />
              <h2 className="text-2xl font-bold text-red-400">
                ⚠️ Clientes con Pagos Pendientes ({clientesPendientes.length})
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {clientesPendientes.map((cliente) => (
                <div
                  key={cliente.id_cliente}
                  className="bg-zinc-800/50 rounded-lg p-4 border border-red-500/30"
                >
                  <h3 className="font-bold text-lg mb-2">
                    {cliente.nombre} {cliente.apellidoP}
                  </h3>
                  <p className="text-sm text-gray-400 mb-1">
                    Membresía: {cliente.nombre_membresia}
                  </p>
                  <p className="text-sm text-red-400 mb-3">
                    {cliente.dias_restantes < 0
                      ? `Vencido hace ${Math.abs(
                          Math.floor(cliente.dias_restantes)
                        )} días`
                      : `Vence en ${Math.floor(cliente.dias_restantes)} días`}
                  </p>
                  <button
                    onClick={() => handleRegistrarPago(cliente)}
                    className="w-full bg-yellow-400 text-black py-2 rounded-lg font-semibold hover:bg-yellow-500 transition-all text-sm"
                  >
                    Registrar Pago
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Lista de todos los clientes */}
        <h2 className="text-3xl font-bold mb-6">Todos los Clientes</h2>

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
                  Membresía
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Estado Pago
                </th>
                <th className="px-6 py-4 text-left text-sm font-medium text-gray-400">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredClientes.length > 0 ? (
                filteredClientes.map((cliente) => (
                  <tr
                    key={cliente.id_cliente}
                    className="border-b border-zinc-800/50 hover:bg-zinc-800/30 transition-colors"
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
                          cliente.estado_pago === "pagado"
                            ? "bg-green-500/20 text-green-400"
                            : cliente.estado_pago === "pendiente"
                            ? "bg-yellow-500/20 text-yellow-400"
                            : "bg-red-500/20 text-red-400"
                        }`}
                      >
                        {cliente.estado_pago || "Sin registro"}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            setSelectedClienteHistorial(cliente);
                            setShowHistorial(true);
                          }}
                          className="flex items-center gap-1 bg-blue-500 text-white px-3 py-2 rounded-lg font-semibold hover:bg-blue-600 transition-all text-xs"
                        >
                          <FileText className="w-3 h-3" />
                          Historial
                        </button>
                        <button
                          onClick={() => handleRegistrarPago(cliente)}
                          className="flex items-center gap-1 bg-yellow-400 text-black px-3 py-2 rounded-lg font-semibold hover:bg-yellow-500 transition-all text-xs"
                        >
                          <DollarSign className="w-3 h-3" />
                          Pagar
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="5"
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

      {/* Modal de Registro de Pago */}
      {showPagoModal && selectedCliente && (
        <ModalRegistroPagoRapido
          cliente={selectedCliente}
          onClose={() => {
            setShowPagoModal(false);
            setSelectedCliente(null);
          }}
          onSuccess={() => {
            setShowPagoModal(false);
            setSelectedCliente(null);
            alert("Pago registrado exitosamente");
            cargarDatos();
          }}
        />
      )}

      {/* Modal de Historial */}
      {showHistorial && selectedClienteHistorial && (
        <HistorialPagos
          cliente={selectedClienteHistorial}
          onClose={() => {
            setShowHistorial(false);
            setSelectedClienteHistorial(null);
          }}
        />
      )}
    </div>
  );
}
