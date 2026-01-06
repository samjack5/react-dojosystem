import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Shield } from "lucide-react";
import { loginAPI } from "../services/api";

export default function PaginaLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const [formData, setFormData] = useState({
    usuario: "",
    password: "",
    remember: false,
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await loginAPI(formData.usuario, formData.password);

      if (response.success) {
        // Guardar sesión
        localStorage.setItem("isAuthenticated", "true");
        localStorage.setItem("usuario", JSON.stringify(response.empleado));

        // Redirigir a la página de donde venía o según el rol
        const from = location.state?.from?.pathname;

        if (from && from !== "/admin/login") {
          navigate(from);
        } else {
          // Redirigir según el rol
          if (response.empleado.rol === "master") {
            navigate("/admin/panel-master");
          } else if (response.empleado.rol === "admin") {
            navigate("/admin/panel");
          } else {
            navigate("/empleado/panel");
          }
        }
      } else {
        alert("❌ Credenciales incorrectas");
      }
    } catch (error) {
      console.error("Error en login:", error);
      alert("❌ Error al iniciar sesión. Intenta nuevamente.");
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-neutral-900 to-stone-900 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center justify-center w-20 h-20 bg-yellow-400/10 rounded-full mb-6 hover:bg-yellow-400/20 transition-colors"
          >
            <Shield className="w-10 h-10 text-yellow-400" />
          </button>
          <h1 className="text-4xl font-bold mb-3">Iniciar Sesión</h1>
          <p className="text-gray-400">
            Accede a tu cuenta del centro deportivo.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Usuario</label>
            <input
              type="text"
              name="usuario"
              value={formData.usuario}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
              placeholder="Ingresa tu usuario"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">Contraseña</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-700 rounded-lg focus:outline-none focus:border-yellow-400 transition-colors text-white"
              placeholder="Ingresa tu contraseña"
              required
              disabled={loading}
            />
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="remember"
                checked={formData.remember}
                onChange={handleChange}
                className="w-4 h-4 rounded border-zinc-700 bg-zinc-800/50"
                disabled={loading}
              />
              <span className="text-sm text-gray-300">Recuérdame</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-yellow-400 text-black py-3.5 rounded-lg font-semibold hover:bg-yellow-500 transition-all transform hover:scale-[1.02] disabled:opacity-50"
          >
            {loading ? "Iniciando sesión..." : "Iniciar Sesión"}
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full text-gray-400 hover:text-white transition-colors text-sm"
            disabled={loading}
          >
            Volver al inicio
          </button>
        </form>
      </div>
    </div>
  );
}
