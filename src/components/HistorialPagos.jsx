import React, { useState, useEffect } from "react";
import { X, DollarSign, Calendar, FileText } from "lucide-react";
import { getHistorialPagosAPI } from "../services/api";

export default function HistorialPagos({ cliente, onClose }) {
  const [pagos, setPagos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarHistorial();
  }, [cliente]);

  const cargarHistorial = async () => {
    try {
      const data = await getHistorialPagosAPI(cliente.id_cliente);
      setPagos(data);
    } catch (error) {
      console.error("Error al cargar historial:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl border border-zinc-700 max-w-4xl w-full overflow-hidden shadow-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-zinc-800/50 p-6 border-b border-zinc-700 flex items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-yellow-400" />
            <div>
              <h2 className="text-2xl font-bold">Historial de Pagos</h2>
              <p className="text-gray-400 text-sm">
                Cliente: {cliente.nombre} {cliente.apellidoP}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-zinc-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {loading ? (
            <div className="text-center py-8">
              <p className="text-gray-400">Cargando historial...</p>
            </div>
          ) : pagos.length > 0 ? (
            <div className="space-y-4">
              {pagos.map((pago) => (
                <div
                  key={pago.id_pago}
                  className="bg-zinc-800/50 backdrop-blur-sm border border-zinc-700 rounded-xl p-6 hover:border-yellow-400/50 transition-all"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Información del pago */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <DollarSign className="w-5 h-5 text-yellow-400" />
                        <h3 className="text-xl font-bold">
                          ${pago.monto_pagado}
                        </h3>
                        <span
                          className={`ml-auto px-3 py-1 rounded-full text-xs font-semibold ${
                            pago.estado === "pagado"
                              ? "bg-green-500/20 text-green-400"
                              : pago.estado === "pendiente"
                              ? "bg-yellow-500/20 text-yellow-400"
                              : "bg-red-500/20 text-red-400"
                          }`}
                        >
                          {pago.estado.toUpperCase()}
                        </span>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Membresía:</span>
                          <span className="font-medium">
                            {pago.nombre_membresia}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Registrado por:</span>
                          <span className="font-medium">
                            {pago.empleado_nombre || "N/A"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Fechas */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Calendar className="w-5 h-5 text-blue-400" />
                        <h4 className="font-semibold">Periodo de Vigencia</h4>
                      </div>

                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-gray-400">Fecha Inicio:</span>
                          <span className="font-medium">
                            {new Date(pago.fecha_inicio).toLocaleDateString(
                              "es-MX"
                            )}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Fecha Fin:</span>
                          <span className="font-medium">
                            {new Date(pago.fecha_fin).toLocaleDateString(
                              "es-MX"
                            )}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-gray-400">Fecha de Pago:</span>
                          <span className="font-medium">
                            {new Date(pago.fecha_pago).toLocaleDateString(
                              "es-MX",
                              {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              }
                            )}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Notas */}
                    {pago.notas && (
                      <div className="md:col-span-2 mt-3 pt-3 border-t border-zinc-700">
                        <p className="text-sm text-gray-400 mb-1">Notas:</p>
                        <p className="text-sm">{pago.notas}</p>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <DollarSign className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">No hay pagos registrados</p>
              <p className="text-gray-500 text-sm mt-2">
                Este cliente aún no tiene historial de pagos
              </p>
            </div>
          )}
        </div>

        {/* Footer con resumen */}
        {pagos.length > 0 && (
          <div className="bg-zinc-800/50 p-6 border-t border-zinc-700 flex-shrink-0">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-sm text-gray-400 mb-1">Total Pagos</p>
                <p className="text-2xl font-bold text-yellow-400">
                  {pagos.length}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Total Pagado</p>
                <p className="text-2xl font-bold text-green-400">
                  $
                  {pagos
                    .reduce((sum, p) => sum + parseFloat(p.monto_pagado), 0)
                    .toFixed(2)}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-400 mb-1">Último Pago</p>
                <p className="text-2xl font-bold text-blue-400">
                  {pagos.length > 0
                    ? new Date(pagos[0].fecha_pago).toLocaleDateString(
                        "es-MX",
                        { month: "short", day: "numeric" }
                      )
                    : "N/A"}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
