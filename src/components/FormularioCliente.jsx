import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { User, ArrowLeft, X } from "lucide-react";
import {
  createClienteAPI,
  updateClienteAPI,
  getClienteByIdAPI,
  getMembresiasAPI,
  getDisciplinasAPI,
  registrarPagoAPI,
} from "../services/api";

export default function FormularioCliente() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    nombre: "",
    apellidoP: "",
    apellidoM: "",
    edad: "",
    telefono: "",
    correo_electronico: "",
    notas: "",
    id_membresia: "",
    uid_tarjeta: "",
  });

  const [membresias, setMembresias] = useState([]);
  const [disciplinas, setDisciplinas] = useState([]);
  const [loading, setLoading] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [showPagoModal, setShowPagoModal] = useState(false);
  const [clienteTemporal, setClienteTemporal] = useState(null);

  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");

  useEffect(() => {
    cargarDatos();
  }, [id]);

  const cargarDatos = async () => {
    try {
      const [membresiasData, disciplinasData] = await Promise.all([
        getMembresiasAPI(),
        getDisciplinasAPI(),
      ]);

      setMembresias(membresiasData);
      setDisciplinas(disciplinasData);

      if (isEditMode) {
        const clienteData = await getClienteByIdAPI(id);
        setFormData({
          nombre: clienteData.nombre || "",
          apellidoP: clienteData.apellidoP || "",
          apellidoM: clienteData.apellidoM || "",
          edad: clienteData.edad || "",
          telefono: clienteData.telefono || "",
          correo_electronico: clienteData.correo_electronico || "",
          notas: clienteData.notas || "",
          id_membresia: clienteData.id_membresia || "",
          uid_tarjeta: clienteData.uid_tarjeta || "",
        });
      }
    } catch (error) {
      console.error("Error al cargar datos:", error);
      alert("Error al cargar los datos necesarios");
    } finally {
      setLoadingData(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.nombre ||
      !formData.apellidoP ||
      !formData.id_membresia ||
      !formData.uid_tarjeta
    ) {
      alert(
        "Por favor completa los campos obligatorios (Nombre, Apellido, Membresía y UID de tarjeta)"
      );
      return;
    }

    setLoading(true);

    try {
      const clienteData = {
        ...formData,
        id_empleado: usuario.id_empleado,
      };

      if (isEditMode) {
        await updateClienteAPI(id, clienteData);
        alert("Cliente actualizado exitosamente");
        navigate("/admin/panel");
      } else {
        const result = await createClienteAPI(clienteData);
        const clienteId = result.id;

        // Obtener datos del cliente recién creado
        const nuevoCliente = await getClienteByIdAPI(clienteId);

        alert("Cliente registrado exitosamente");

        // Preguntar si desea registrar el pago
        const registrarPago = window.confirm(
          "¿Deseas registrar el pago de membresía ahora?"
        );

        if (registrarPago) {
          setClienteTemporal(nuevoCliente);
          setShowPagoModal(true);
        } else {
          navigate("/admin/panel");
        }
      }
    } catch (error) {
      console.error("Error al guardar cliente:", error);
      alert(
        "Error al guardar el cliente. Verifica los datos e intenta nuevamente."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    navigate("/admin/panel");
  };

  if (loadingData) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-neutral-900 to-stone-900 text-white flex items-center justify-center">
        <div className="text-2xl">Cargando datos...</div>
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
              <span className="text-xl">📋</span>
            </div>
            <h1 className="text-xl font-bold">DojoSystem</h1>
          </div>

          <nav className="flex items-center gap-6 text-sm">
            <button
              onClick={() => navigate("/admin/panel")}
              className="text-gray-300 hover:text-white transition-colors"
            >
              Panel Principal
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-black" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-8 py-12">
        <button
          onClick={() => navigate("/admin/panel")}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Volver al panel
        </button>

        <h2 className="text-4xl font-bold mb-8">
          {isEditMode ? "Editar Cliente" : "Registro de Cliente"}
        </h2>

        <form
          onSubmit={handleSubmit}
          className="bg-zinc-900/50 backdrop-blur-sm rounded-xl border border-zinc-800/50 p-8"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Nombre <span className="text-yellow-400">*</span>
              </label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                placeholder="Ingrese el nombre"
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors placeholder:text-gray-600 text-white"
                required
                disabled={loading}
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
                placeholder="Ingrese el apellido paterno"
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors placeholder:text-gray-600 text-white"
                required
                disabled={loading}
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
                placeholder="Ingrese el apellido materno"
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors placeholder:text-gray-600 text-white"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Edad</label>
              <input
                type="number"
                name="edad"
                value={formData.edad}
                onChange={handleChange}
                placeholder="Ingrese la edad"
                min="1"
                max="120"
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors placeholder:text-gray-600 text-white"
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Membresía <span className="text-yellow-400">*</span>
              </label>
              <select
                name="id_membresia"
                value={formData.id_membresia}
                onChange={handleChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors appearance-none cursor-pointer text-white"
                required
                disabled={loading}
              >
                <option value="">Seleccione la membresía</option>
                {membresias.map((m) => (
                  <option key={m.id_membresia} value={m.id_membresia}>
                    {m.nombre} - ${m.precio} ({m.tipo}) - {m.disciplina_nombre}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                UID de Tarjeta RFID <span className="text-yellow-400">*</span>
              </label>
              <input
                type="text"
                name="uid_tarjeta"
                value={formData.uid_tarjeta}
                onChange={handleChange}
                onKeyPress={handleKeyPress}
                placeholder="UID único de la tarjeta"
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors placeholder:text-gray-600 text-white"
                required
                disabled={loading}
              />
              <p className="text-xs text-gray-400 mt-1">
                Acerca la tarjeta RFID al lector (NO presiones Enter, solo
                guarda con el botón)
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Teléfono</label>
              <input
                type="tel"
                name="telefono"
                value={formData.telefono}
                onChange={handleChange}
                placeholder="+52 777 123 4567"
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors placeholder:text-gray-600 text-white"
                disabled={loading}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">
                Correo Electrónico
              </label>
              <input
                type="email"
                name="correo_electronico"
                value={formData.correo_electronico}
                onChange={handleChange}
                placeholder="ejemplo@correo.com"
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors placeholder:text-gray-600 text-white"
                disabled={loading}
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">
                Notas Adicionales
              </label>
              <textarea
                name="notas"
                value={formData.notas}
                onChange={handleChange}
                placeholder="Ingrese notas adicionales sobre el cliente..."
                rows={4}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors placeholder:text-gray-600 resize-none text-white"
                disabled={loading}
              />
            </div>
          </div>

          <div className="flex gap-4 mt-8 justify-end">
            <button
              type="button"
              onClick={handleCancel}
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
              {loading
                ? "Guardando..."
                : isEditMode
                ? "Actualizar Cliente"
                : "Guardar Cliente"}
            </button>
          </div>
        </form>
      </main>

      {/* Modal de Pago */}
      {showPagoModal && clienteTemporal && (
        <ModalRegistroPagoRapido
          cliente={clienteTemporal}
          membresias={membresias}
          onClose={() => {
            setShowPagoModal(false);
            setClienteTemporal(null);
            navigate("/admin/panel");
          }}
          onSuccess={() => {
            setShowPagoModal(false);
            setClienteTemporal(null);
            alert("Pago registrado exitosamente");
            navigate("/admin/panel");
          }}
        />
      )}
    </div>
  );
}

// Modal para registro rápido de pago
function ModalRegistroPagoRapido({ cliente, membresias, onClose, onSuccess }) {
  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");
  const [formData, setFormData] = useState({
    id_membresia: cliente.id_membresia || "",
    fecha_inicio: new Date().toISOString().split("T")[0],
    fecha_fin: "",
    monto: "",
    notas: "",
  });

  useEffect(() => {
    // Si el cliente ya tiene una membresía, pre-cargar los datos
    if (cliente.id_membresia && membresias.length > 0) {
      const membresia = membresias.find(
        (m) => m.id_membresia === parseInt(cliente.id_membresia)
      );
      if (membresia && membresia.duracion_meses) {
        const inicio = new Date();
        const fin = new Date(inicio);
        fin.setMonth(fin.getMonth() + parseInt(membresia.duracion_meses));

        setFormData({
          id_membresia: membresia.id_membresia.toString(),
          fecha_inicio: inicio.toISOString().split("T")[0],
          fecha_fin: fin.toISOString().split("T")[0],
          monto: membresia.precio.toString(),
          notas: "",
        });
      }
    }
  }, [cliente.id_membresia, membresias]);

  const handleMembresiaChange = (e) => {
    const membresiaId = e.target.value;
    const membresia = membresias.find(
      (m) => m.id_membresia === parseInt(membresiaId)
    );

    if (membresia && membresia.duracion_meses) {
      const inicio = new Date(formData.fecha_inicio);

      // Validar que la fecha de inicio sea válida
      if (isNaN(inicio.getTime())) {
        alert("Error: fecha de inicio inválida");
        return;
      }

      const fin = new Date(inicio);
      fin.setMonth(fin.getMonth() + parseInt(membresia.duracion_meses));

      setFormData({
        ...formData,
        id_membresia: membresiaId,
        fecha_fin: fin.toISOString().split("T")[0],
        monto: membresia.precio.toString(),
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await registrarPagoAPI({
        id_cliente: cliente.id_cliente,
        id_membresia: parseInt(formData.id_membresia),
        fecha_inicio: formData.fecha_inicio,
        fecha_fin: formData.fecha_fin,
        monto_pagado: parseFloat(formData.monto),
        id_empleado_registro: usuario.id_empleado,
        notas: formData.notas,
      });

      onSuccess();
    } catch (error) {
      console.error("Error al registrar pago:", error);
      alert("Error al registrar el pago");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 rounded-2xl border border-zinc-700 max-w-2xl w-full overflow-hidden shadow-2xl">
        <div className="bg-zinc-800/50 p-6 border-b border-zinc-700 flex items-center justify-between">
          <h2 className="text-2xl font-bold">Registrar Pago de Membresía</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-zinc-700 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="bg-zinc-800/30 rounded-lg p-4">
            <h3 className="font-bold text-lg mb-2">
              {cliente.nombre} {cliente.apellidoP}
            </h3>
            <p className="text-sm text-gray-400">
              Membresía: {cliente.nombre_membresia || "Sin membresía"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Membresía <span className="text-yellow-400">*</span>
              </label>
              <select
                value={formData.id_membresia}
                onChange={handleMembresiaChange}
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required
              >
                <option value="">Seleccionar membresía</option>
                {membresias.map((m) => (
                  <option key={m.id_membresia} value={m.id_membresia}>
                    {m.nombre} - ${m.precio} ({m.duracion_meses}{" "}
                    {m.duracion_meses === 1 ? "mes" : "meses"})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Monto <span className="text-yellow-400">*</span>
              </label>
              <input
                type="number"
                step="0.01"
                value={formData.monto}
                onChange={(e) =>
                  setFormData({ ...formData, monto: e.target.value })
                }
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Fecha Inicio <span className="text-yellow-400">*</span>
              </label>
              <input
                type="date"
                value={formData.fecha_inicio}
                onChange={(e) =>
                  setFormData({ ...formData, fecha_inicio: e.target.value })
                }
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Fecha Fin <span className="text-yellow-400">*</span>
              </label>
              <input
                type="date"
                value={formData.fecha_fin}
                onChange={(e) =>
                  setFormData({ ...formData, fecha_fin: e.target.value })
                }
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                required
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-medium mb-2">Notas</label>
              <textarea
                value={formData.notas}
                onChange={(e) =>
                  setFormData({ ...formData, notas: e.target.value })
                }
                className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
                rows="3"
                placeholder="Observaciones adicionales..."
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
              Registrar Pago
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
