import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Scan,
  Instagram,
  Facebook,
  MessageCircle,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { getClienteByUIDAPI, registrarAsistenciaAPI } from "../services/api";

export default function PaginaInicio() {
  const navigate = useNavigate();
  const [scanning, setScanning] = useState(false);
  const [uidInput, setUidInput] = useState("");
  const [clienteData, setClienteData] = useState(null);
  const [alerta, setAlerta] = useState(null);
  const inputRef = useRef(null);

  // Auto-focus para detectar tarjeta RFID automáticamente
  useEffect(() => {
    // Mantener el foco en el input siempre
    const focusInterval = setInterval(() => {
      if (inputRef.current && document.activeElement !== inputRef.current) {
        inputRef.current.focus();
      }
    }, 100);

    return () => clearInterval(focusInterval);
  }, []);

  // Auto-scan cuando se detecta Enter (simulación de lector RFID)
  useEffect(() => {
    if (uidInput.length > 0) {
      // Detectar si se presionó Enter automáticamente (lector RFID)
      const timer = setTimeout(() => {
        if (uidInput.trim()) {
          handleScan();
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [uidInput]);

  const handleScan = async () => {
    if (!uidInput.trim()) return;

    setScanning(true);

    try {
      const response = await getClienteByUIDAPI(uidInput.trim());

      if (response.id_cliente) {
        setClienteData(response);
        setAlerta(response.alerta);

        // Registrar asistencia
        await registrarAsistenciaAPI({
          id_cliente: response.id_cliente,
          id_membresia: response.id_membresia,
          id_disciplina: response.id_disciplina || 1,
          alerta_mostrada: response.alerta?.tipo || "ninguna",
        });

        // Limpiar después de 8 segundos
        setTimeout(() => {
          setClienteData(null);
          setAlerta(null);
          setUidInput("");
          if (inputRef.current) {
            inputRef.current.focus();
          }
        }, 8000);
      } else {
        alert("Cliente no encontrado. Verifica el UID de la tarjeta.");
        setUidInput("");
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }
    } catch (error) {
      console.error("Error al escanear:", error);
      alert("Error al procesar la tarjeta. Intenta nuevamente.");
      setUidInput("");
      if (inputRef.current) {
        inputRef.current.focus();
      }
    } finally {
      setScanning(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-neutral-900 to-stone-900 text-white flex flex-col">
      {/* Header */}
      <header className="px-8 py-6 flex items-center justify-between border-b border-zinc-800/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
            <span className="text-2xl">🐆</span>
          </div>
          <h1 className="text-2xl font-bold">Jaguares</h1>
        </div>

        <nav className="flex items-center gap-6">
          <button
            onClick={() => navigate("/membresias")}
            className="text-gray-300 hover:text-white transition-colors"
          >
            Nuestras Membresías
          </button>
          <button
            onClick={() => navigate("/acerca-de")}
            className="text-gray-300 hover:text-white transition-colors"
          >
            Acerca de Nosotros
          </button>
          <button
            onClick={() => navigate("/admin/login")}
            className="bg-yellow-400 text-black px-6 py-2.5 rounded-lg font-semibold hover:bg-yellow-500 transition-all"
          >
            Acceso Admin
          </button>
        </nav>
      </header>

      {/* Alertas en la parte superior */}
      {alerta && alerta.tipo !== "ninguna" && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-2xl px-4">
          <div
            className={`border-2 rounded-2xl p-6 shadow-2xl backdrop-blur-md animate-fade-in ${
              alerta.tipo === "pago_vencido"
                ? "bg-red-500/90 border-red-600"
                : "bg-yellow-500/90 border-yellow-600"
            }`}
          >
            <div className="flex items-start gap-4">
              <AlertCircle
                className={`w-8 h-8 flex-shrink-0 ${
                  alerta.tipo === "pago_vencido" ? "text-white" : "text-black"
                }`}
              />
              <div className="text-left flex-1">
                <h4
                  className={`font-bold text-xl mb-2 ${
                    alerta.tipo === "pago_vencido" ? "text-white" : "text-black"
                  }`}
                >
                  {alerta.tipo === "pago_vencido"
                    ? "⚠️ Pago Vencido"
                    : "⏰ Próximo Vencimiento"}
                </h4>
                <p
                  className={
                    alerta.tipo === "pago_vencido" ? "text-white" : "text-black"
                  }
                >
                  {alerta.mensaje}
                </p>
                <p
                  className={`text-sm mt-2 font-semibold ${
                    alerta.tipo === "pago_vencido"
                      ? "text-red-100"
                      : "text-yellow-900"
                  }`}
                >
                  Acércate a un empleado o administrador para renovar tu
                  membresía.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center px-8">
        <div className="text-center max-w-3xl w-full">
          <h2 className="text-5xl md:text-6xl font-bold mb-12 leading-tight">
            Bienvenido, escanea tu
            <br />
            tarjeta para acceder
          </h2>

          {/* Scanner Area */}
          <div className="mb-8">
            <div className="inline-flex items-center justify-center w-32 h-32 border-4 border-yellow-400 rounded-2xl bg-zinc-800/50 backdrop-blur-sm mb-6">
              <Scan
                className={`w-16 h-16 text-yellow-400 ${
                  scanning ? "animate-pulse" : "animate-pulse"
                }`}
              />
            </div>

            {/* Input invisible para auto-detección RFID */}
            <div className="max-w-md mx-auto mb-4">
              <input
                ref={inputRef}
                type="text"
                value={uidInput}
                onChange={(e) => setUidInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    handleScan();
                  }
                }}
                placeholder="UID de la tarjeta RFID"
                className="w-full px-6 py-4 bg-zinc-800/50 border-2 border-zinc-700 rounded-xl focus:outline-none focus:border-yellow-400 transition-colors text-white text-center text-lg"
                disabled={scanning}
                autoFocus
              />
              <p className="text-sm text-gray-400 mt-2">
                Acerca tu tarjeta al lector RFID (detección automática)
              </p>
            </div>

            <button
              onClick={handleScan}
              disabled={scanning || !uidInput.trim()}
              className="bg-yellow-400 text-black px-8 py-3 rounded-lg font-semibold hover:bg-yellow-500 transition-all disabled:opacity-50"
            >
              {scanning ? "Procesando..." : "Escanear Manualmente"}
            </button>
          </div>

          {/* Mostrar información del cliente */}
          {clienteData && (
            <div className="bg-zinc-800/80 backdrop-blur-sm border-2 border-green-500 rounded-2xl p-8 mb-6 animate-fade-in">
              <div className="flex items-center justify-center gap-4 mb-4">
                <CheckCircle className="w-12 h-12 text-green-400" />
                <div className="text-left">
                  <h3 className="text-2xl font-bold">¡Bienvenido!</h3>
                  <p className="text-xl text-gray-300">
                    {clienteData.nombre} {clienteData.apellidoP}
                  </p>
                </div>
              </div>
              <p className="text-gray-400">
                Disciplina:{" "}
                <span className="text-white font-semibold">
                  {clienteData.disciplina_nombre}
                </span>
              </p>
              <p className="text-sm text-gray-500 mt-2">
                Asistencia registrada: {new Date().toLocaleString("es-MX")}
              </p>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="px-8 py-6 border-t border-zinc-800/50">
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-400">
            © 2024 Jaguares. Todos los derechos reservados.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="https://wa.me/1234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-white transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
            </a>
          </div>

          <p className="text-sm text-gray-400">Contacto: info@jaguares.com</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
