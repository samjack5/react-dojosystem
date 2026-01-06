import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { X, User, DollarSign, FileText } from "lucide-react";
import { getClienteByIdAPI, deleteClienteAPI } from "../services/api";
import HistorialPagos from "./HistorialPagos";
import ModalRegistroPagoRapido from "./ModalRegistroPagoRapido";

export default function DetalleCliente({ client, onClose }) {
  const navigate = useNavigate();
  const [clienteData, setClienteData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showHistorial, setShowHistorial] = useState(false);
  const [showPagoModal, setShowPagoModal] = useState(false);

  useEffect(() => {
    cargarCliente();
  }, [client]);

  const cargarCliente = async () => {
    try {
      if (client?.id) {
        const data = await getClienteByIdAPI(client.id);
        setClienteData(data);
      }
    } catch (error) {
      console.error("Error al cargar cliente:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    onClose();
    navigate(`/admin/cliente/editar/${clienteData.id_cliente}`);
  };

  const handleDelete = async () => {
    if (window.confirm("¿Estás seguro de que deseas eliminar este cliente?")) {
      try {
        await deleteClienteAPI(clienteData.id_cliente);
        alert("Cliente eliminado exitosamente");
        onClose();
        window.location.reload();
      } catch (error) {
        console.error("Error al eliminar:", error);
        alert("Error al eliminar el cliente");
      }
    }
  };

  const handlePagoSuccess = () => {
    setShowPagoModal(false);
    cargarCliente();
    alert(
      "Pago registrado. Las alertas se actualizarán en el próximo acceso del cliente."
    );
  };

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl border border-zinc-700 max-w-2xl w-full my-8 overflow-hidden shadow-2xl">
          <p className="text-white">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!clienteData) {
    return null;
  }

  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 overflow-y-auto">
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl border border-zinc-700 max-w-4xl w-full my-8 max-h-[90vh] flex flex-col">
          {/* Header con botón cerrar */}
          <div className="relative bg-zinc-800/50 p-6 border-b border-zinc-700">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 hover:bg-zinc-700 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Foto de perfil - ICONO */}
          <div className="flex justify-center -mt-16 mb-6">
            <div className="w-32 h-32 rounded-full border-4 border-zinc-900 bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center">
              <User className="w-16 h-16 text-black" />
            </div>
          </div>

          {/* Nombre */}
          <h2 className="text-3xl font-bold text-center mb-8 px-6">
            {clienteData.nombre} {clienteData.apellidoP}{" "}
            {clienteData.apellidoM || ""}
          </h2>

          {/* Información del cliente */}
          <div className="px-6 pb-6 space-y-4">
            <div className="flex justify-between py-3 border-b border-zinc-800">
              <span className="text-gray-400">Edad</span>
              <span className="font-medium">{clienteData.edad || "N/A"}</span>
            </div>

            <div className="flex justify-between py-3 border-b border-zinc-800">
              <span className="text-gray-400">Disciplina a practicar</span>
              <span className="font-medium">
                {clienteData.disciplina_nombre || "N/A"}
              </span>
            </div>

            <div className="flex justify-between py-3 border-b border-zinc-800">
              <span className="text-gray-400">Tipo de membresía</span>
              <span className="font-medium">
                {clienteData.nombre_membresia || "N/A"}
              </span>
            </div>

            <div className="flex justify-between py-3 border-b border-zinc-800">
              <span className="text-gray-400">Tipo</span>
              <span className="font-medium">
                {clienteData.tipo_membresia || "N/A"}
              </span>
            </div>

            <div className="flex justify-between py-3 border-b border-zinc-800">
              <span className="text-gray-400">Precio</span>
              <span className="font-medium">
                ${clienteData.precio_membresia || "0"}
              </span>
            </div>

            <div className="flex justify-between py-3 border-b border-zinc-800">
              <span className="text-gray-400">Fecha de registro</span>
              <span className="font-medium">
                {clienteData.fecha_registro
                  ? new Date(clienteData.fecha_registro).toLocaleDateString(
                      "es-MX"
                    )
                  : "N/A"}
              </span>
            </div>

            <div className="flex justify-between py-3 border-b border-zinc-800">
              <span className="text-gray-400">Teléfono</span>
              <span className="font-medium">
                {clienteData.telefono || "N/A"}
              </span>
            </div>

            <div className="flex justify-between py-3 border-b border-zinc-800">
              <span className="text-gray-400">Correo electrónico</span>
              <span className="font-medium text-sm">
                {clienteData.correo_electronico || "N/A"}
              </span>
            </div>

            {clienteData.notas && (
              <div className="py-3 border-b border-zinc-800">
                <span className="text-gray-400 block mb-2">Notas</span>
                <span className="font-medium text-sm">{clienteData.notas}</span>
              </div>
            )}

            <div className="flex justify-between py-3 border-b border-zinc-800">
              <span className="text-gray-400">UID Tarjeta</span>
              <span className="font-medium text-sm">
                {clienteData.uid_tarjeta || "N/A"}
              </span>
            </div>
          </div>

          {/* Botones de acción adicionales */}
          <div className="px-6 pb-4 flex gap-3">
            <button
              onClick={() => setShowHistorial(true)}
              className="flex-1 flex items-center justify-center gap-2 bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition-all"
            >
              <FileText className="w-4 h-4" />
              Historial
            </button>
            <button
              onClick={() => setShowPagoModal(true)}
              className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition-all"
            >
              <DollarSign className="w-4 h-4" />
              Pago Rápido
            </button>
          </div>

          {/* Botones de acción principales */}
          <div className="px-6 pb-6 flex gap-4">
            <button
              onClick={handleEdit}
              className="flex-1 bg-yellow-400 text-black py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-all"
            >
              Editar Información
            </button>
            <button
              onClick={handleDelete}
              className="flex-1 bg-transparent border-2 border-red-500 text-red-400 py-3 rounded-lg font-semibold hover:bg-red-500/10 transition-all"
            >
              Eliminar Cliente
            </button>
          </div>
        </div>
      </div>

      {/* Modales */}
      {showHistorial && (
        <HistorialPagos
          cliente={clienteData}
          onClose={() => setShowHistorial(false)}
        />
      )}

      {showPagoModal && (
        <ModalRegistroPagoRapido
          cliente={clienteData}
          onClose={() => setShowPagoModal(false)}
          onSuccess={handlePagoSuccess}
        />
      )}
    </>
  );
}
