import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Check } from "lucide-react";
import { getMembresiasAPI } from "../services/api";

export default function PaginaMembresias() {
  const navigate = useNavigate();
  const [membresias, setMembresias] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    cargarMembresias();
  }, []);

  const cargarMembresias = async () => {
    try {
      const data = await getMembresiasAPI();
      setMembresias(data);
    } catch (error) {
      console.error("Error al cargar membresías:", error);
    } finally {
      setLoading(false);
    }
  };

  // Imágenes por disciplina
  const getImagenPorDisciplina = (disciplina) => {
    const imagenes = {
      CrossFit:
        "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
      "Artes Marciales":
        "https://images.unsplash.com/photo-1555597673-b21d5c935865?w=800&h=600&fit=crop",
      Box: "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?w=800&h=600&fit=crop",
      "Lima Lama / Jiu Jitsu":
        "https://images.unsplash.com/photo-1555597408-26bc8e548a46?w=800&h=600&fit=crop",
    };
    return (
      imagenes[disciplina] ||
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800&h=600&fit=crop"
    );
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-neutral-900 to-stone-900 text-white flex items-center justify-center">
        <div className="text-2xl">Cargando membresías...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-neutral-900 to-stone-900 text-white">
      {/* Header */}
      <header className="px-8 py-6 flex items-center justify-between border-b border-zinc-800/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
            <span className="text-xl">🐆</span>
          </div>
          <h1 className="text-2xl font-bold">Jaguares</h1>
        </div>

        <nav className="flex items-center gap-6">
          <button
            onClick={() => navigate("/")}
            className="text-gray-300 hover:text-white transition-colors"
          >
            Inicio
          </button>
          <button
            onClick={() => navigate("/membresias")}
            className="text-white font-semibold"
          >
            Membresías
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

      {/* Hero Section */}
      <section className="text-center px-8 py-16">
        <h2 className="text-5xl md:text-6xl font-bold mb-4">
          Opciones de Membresía
        </h2>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">
          Elige el plan que mejor se adapte a tus objetivos de fitness y estilo
          de vida.
        </p>
      </section>

      {/* Membership Cards */}
      <section className="max-w-7xl mx-auto px-8 pb-20">
        <div className="grid md:grid-cols-2 gap-8">
          {membresias.map((membresia) => (
            <div
              key={membresia.id_membresia}
              className="bg-zinc-900/50 backdrop-blur-sm border border-zinc-800 rounded-2xl overflow-hidden hover:border-yellow-400/50 transition-all"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={getImagenPorDisciplina(membresia.disciplina_nombre)}
                  alt={membresia.nombre}
                  className="w-full h-full object-cover"
                />
                {membresia.tipo === "anual" && (
                  <div className="absolute top-4 right-4 bg-yellow-400 text-black px-4 py-2 rounded-full text-sm font-bold">
                    ⭐ MEJOR PRECIO
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-baseline justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-1">
                      {membresia.nombre}
                    </h3>
                    <p className="text-sm text-gray-400">
                      {membresia.disciplina_nombre}
                    </p>
                  </div>
                  <div className="text-right">
                    <span className="text-3xl font-bold text-yellow-400">
                      ${membresia.precio}
                    </span>
                    <span className="text-gray-400 block text-sm">
                      {membresia.tipo === "mensual" ? "/mes" : "/año"}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">
                      Acceso completo a {membresia.disciplina_nombre}
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">
                      Duración: {membresia.duracion} días
                    </span>
                  </div>
                  <div className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300">
                      {membresia.tipo === "mensual"
                        ? "Renovación mensual"
                        : "Ahorra con el plan anual"}
                    </span>
                  </div>
                  {membresia.tipo === "anual" && (
                    <div className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-300">
                        Equivalente a ${(membresia.precio / 12).toFixed(2)}/mes
                      </span>
                    </div>
                  )}
                </div>

                <button className="w-full bg-yellow-400 text-black py-3.5 rounded-lg font-semibold hover:bg-yellow-500 transition-all transform hover:scale-[1.02]">
                  Seleccionar Plan
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-8 py-6 border-t border-zinc-800/50">
        <div className="text-center text-sm text-gray-400">
          © 2024 Jaguares. Todos los derechos reservados.
        </div>
      </footer>
    </div>
  );
}
