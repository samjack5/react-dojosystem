import React, { useState, useEffect } from "react";
import { X, DollarSign } from "lucide-react";
import { registrarPagoAPI, getMembresiasAPI } from "../services/api";

export default function ModalRegistroPagoRapido({
  cliente,
  onClose,
  onSuccess,
}) {
  const [membresias, setMembresias] = useState([]);
  const [formData, setFormData] = useState({
    id_membresia: cliente.id_membresia || "",
    fecha_inicio: new Date().toISOString().split("T")[0],
    fecha_fin: "",
    monto: "",
    notas: "",
  });
  const [loading, setLoading] = useState(false);

  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");

  useEffect(() => {
    cargarMembresias();
  }, []);

  useEffect(() => {
    // Calcular fecha fin automáticamente
    if (formData.id_membresia && formData.fecha_inicio) {
      const membresia = membresias.find(
        (m) => m.id_membresia === parseInt(formData.id_membresia)
      );
      if (membresia) {
        const fechaInicio = new Date(formData.fecha_inicio);
        const fechaFin = new Date(fechaInicio);
        fechaFin.setDate(fechaFin.getDate() + membresia.duracion);

        setFormData((prev) => ({
          ...prev,
          fecha_fin: fechaFin.toISOString().split("T")[0],
          monto: membresia.precio,
        }));
      }
    }
  }, [formData.id_membresia, formData.fecha_inicio, membresias]);

  const cargarMembresias = async () => {
    try {
      const data = await getMembresiasAPI();
      setMembresias(data);
    } catch (error) {
      console.error("Error al cargar membresías:", error);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await registrarPagoAPI({
        id_cliente: cliente.id_cliente,
        id_membresia: formData.id_membresia,
        fecha_inicio: formData.fecha_inicio,
        fecha_fin: formData.fecha_fin,
        monto_pagado: formData.monto,
        id_empleado_registro: usuario.id_empleado,
        notas: formData.notas,
      });

      alert("✅ Pago registrado exitosamente");
      onSuccess();
    } catch (error) {
      console.error("Error al registrar pago:", error);

      // Mostrar el mensaje de error específico
      const errorMessage = error.message || "Error al registrar el pago";
      alert(`❌ ${errorMessage}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl border border-zinc-700 max-w-2xl w-full overflow-hidden shadow-2xl">
        <div className="bg-zinc-800/50 p-6 border-b border-zinc-700 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <DollarSign className="w-6 h-6 text-yellow-400" />
            <div>
              <h2 className="text-2xl font-bold">Registrar Pago</h2>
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

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Membresía <span className="text-yellow-400">*</span>
              </label>
              <select
                name="id_membresia"
                value={formData.id_membresia}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required
                disabled={loading}
              >
                <option value="">Seleccionar membresía</option>
                {membresias.map((m) => (
                  <option key={m.id_membresia} value={m.id_membresia}>
                    {m.nombre} - ${m.precio} ({m.tipo})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Monto Pagado <span className="text-yellow-400">*</span>
              </label>
              <input
                type="number"
                name="monto"
                value={formData.monto}
                onChange={handleChange}
                step="0.01"
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Fecha de Inicio <span className="text-yellow-400">*</span>
              </label>
              <input
                type="date"
                name="fecha_inicio"
                value={formData.fecha_inicio}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Fecha de Fin <span className="text-yellow-400">*</span>
              </label>
              <input
                type="date"
                name="fecha_fin"
                value={formData.fecha_fin}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required
                disabled={loading}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Notas</label>
              <textarea
                name="notas"
                value={formData.notas}
                onChange={handleChange}
                rows={3}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white resize-none"
                placeholder="Notas adicionales sobre el pago..."
                disabled={loading}
              />
            </div>
          </div>

          <div className="flex gap-4 justify-end">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 bg-transparent border border-zinc-700 text-white rounded-lg font-semibold hover:bg-zinc-800 transition-all"
              disabled={loading}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-yellow-400 text-black rounded-lg font-semibold hover:bg-yellow-500 transition-all disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "Registrando..." : "Confirmar Pago"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
