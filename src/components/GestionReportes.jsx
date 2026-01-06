import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FileText,
  Download,
  Calendar,
  TrendingUp,
  Users,
  DollarSign,
  LogOut,
  User,
  ArrowLeft,
  Printer,
  AlertCircle,
} from "lucide-react";
import {
  getReporteMensualAPI,
  getAsistenciasAPI,
  getClientesAPI,
} from "../services/api";

export default function GestionReportes() {
  const navigate = useNavigate();
  const usuario = JSON.parse(localStorage.getItem("usuario") || "{}");

  const [tipoReporte, setTipoReporte] = useState("mensual");
  const [mes, setMes] = useState(new Date().getMonth() + 1);
  const [anio, setAnio] = useState(new Date().getFullYear());
  const [reporteData, setReporteData] = useState(null);
  const [loading, setLoading] = useState(false);

  const meses = [
    "Enero",
    "Febrero",
    "Marzo",
    "Abril",
    "Mayo",
    "Junio",
    "Julio",
    "Agosto",
    "Septiembre",
    "Octubre",
    "Noviembre",
    "Diciembre",
  ];

  const tiposReporte = [
    { value: "mensual", label: "Reporte Mensual", icon: Calendar },
    { value: "asistencias", label: "Asistencias", icon: Users },
    { value: "general", label: "Reporte General", icon: TrendingUp },
  ];

  const handleGenerarReporte = async () => {
    setLoading(true);
    setReporteData(null); // Limpiar datos anteriores

    try {
      let data;
      switch (tipoReporte) {
        case "mensual":
          data = await getReporteMensualAPI(
            mes.toString().padStart(2, "0"),
            anio
          );
          break;
        case "asistencias":
          data = await getAsistenciasAPI();
          break;
        case "general":
          const [clientesData, asistenciasData] = await Promise.all([
            getClientesAPI(),
            getAsistenciasAPI(),
          ]);
          data = { clientes: clientesData, asistencias: asistenciasData };
          break;
        default:
          data = null;
      }

      // Verificar si hay datos
      if (!data || (Array.isArray(data) && data.length === 0)) {
        setReporteData(null);
      } else {
        setReporteData(data);
      }
    } catch (error) {
      console.error("Error al generar reporte:", error);
      alert("❌ Error al generar el reporte");
      setReporteData(null);
    } finally {
      setLoading(false);
    }
  };

  // Verificar si hay datos válidos para exportar
  const tieneReporteConDatos = () => {
    if (!reporteData) return false;

    if (Array.isArray(reporteData)) {
      return reporteData.length > 0;
    }

    if (typeof reporteData === "object") {
      if (tipoReporte === "general") {
        return (
          reporteData.clientes?.length > 0 ||
          reporteData.asistencias?.length > 0
        );
      }
    }

    return false;
  };

  const handleExportarCSV = () => {
    if (!tieneReporteConDatos()) return;

    let csvContent = "";
    let filename = "";

    switch (tipoReporte) {
      case "mensual":
        filename = `reporte_mensual_${meses[mes - 1]}_${anio}.csv`;
        csvContent =
          "Disciplina,Total Asistencias,Total Pagos,Ingresos Totales\n";
        reporteData.forEach((row) => {
          csvContent += `${row.disciplina || "N/A"},${
            row.total_asistencias || 0
          },${row.total_pagos || 0},${row.ingresos_totales || 0}\n`;
        });
        break;

      case "asistencias":
        filename = `reporte_asistencias_${
          new Date().toISOString().split("T")[0]
        }.csv`;
        csvContent = "Fecha,Cliente,Disciplina,Membresía,Alerta\n";
        reporteData.forEach((row) => {
          csvContent += `${new Date(row.fecha_hora).toLocaleString("es-MX")},${
            row.nombre_completo
          },${row.disciplina_nombre},${row.membresia_nombre},${
            row.alerta_mostrada
          }\n`;
        });
        break;

      case "general":
        filename = `reporte_general_${
          new Date().toISOString().split("T")[0]
        }.csv`;
        csvContent = "Total Clientes,Total Asistencias\n";
        csvContent += `${reporteData.clientes?.length || 0},${
          reporteData.asistencias?.length || 0
        }\n`;
        break;
    }

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  };

  const handleExportarPDF = () => {
    if (!tieneReporteConDatos()) return;
    window.print();
  };

  const handleLogout = () => {
    localStorage.removeItem("isAuthenticated");
    localStorage.removeItem("usuario");
    navigate("/admin/login");
  };

  // Renderizar mensaje cuando no hay datos
  const renderMensajeSinDatos = () => {
    if (loading) return null;

    return (
      <div className="bg-yellow-500/10 border-2 border-yellow-500 rounded-xl p-8 text-center">
        <AlertCircle className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
        <h3 className="text-xl font-bold text-yellow-400 mb-2">
          No se encontraron registros
        </h3>
        <p className="text-gray-300">
          {tipoReporte === "mensual"
            ? `No hay datos disponibles para ${meses[mes - 1]} de ${anio}.`
            : "No hay datos disponibles para este tipo de reporte."}
        </p>
        <p className="text-sm text-gray-400 mt-2">
          Intenta seleccionar un período diferente o verifica que existan
          registros en el sistema.
        </p>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-neutral-900 to-stone-900 text-white">
      {/* Header */}
      <header className="bg-black/40 backdrop-blur-sm border-b border-zinc-800/50 px-8 py-4 print:hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-yellow-400 rounded-lg flex items-center justify-center">
              <FileText className="w-5 h-5 text-black" />
            </div>
            <h1 className="text-xl font-bold">Gestión de Reportes</h1>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate("/admin/panel")}
              className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Volver
            </button>
            <button
              onClick={handleLogout}
              className="p-2.5 hover:bg-zinc-800 rounded-lg transition-colors"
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
        {/* Selector de Tipo de Reporte */}
        <div className="mb-8 print:hidden">
          <h2 className="text-2xl font-bold mb-4">RF 7.1 - Crear Reporte</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {tiposReporte.map((tipo) => {
              const Icon = tipo.icon;
              return (
                <button
                  key={tipo.value}
                  onClick={() => {
                    setTipoReporte(tipo.value);
                    setReporteData(null);
                  }}
                  className={`p-6 rounded-xl border-2 transition-all ${
                    tipoReporte === tipo.value
                      ? "bg-yellow-400 border-yellow-400 text-black"
                      : "bg-zinc-800/50 border-zinc-700 hover:border-yellow-400"
                  }`}
                >
                  <Icon className="w-8 h-8 mb-2 mx-auto" />
                  <p className="font-semibold">{tipo.label}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Filtros */}
        {tipoReporte === "mensual" && (
          <div className="mb-8 bg-zinc-800/50 rounded-xl p-6 print:hidden">
            <h3 className="text-xl font-bold mb-4">Seleccionar Período</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">Mes</label>
                <select
                  value={mes}
                  onChange={(e) => setMes(parseInt(e.target.value))}
                  className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-white"
                >
                  {meses.map((m, i) => (
                    <option key={i} value={i + 1}>
                      {m}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">Año</label>
                <input
                  type="number"
                  value={anio}
                  onChange={(e) => setAnio(parseInt(e.target.value))}
                  className="w-full px-4 py-3 bg-zinc-900 border border-zinc-700 rounded-lg text-white"
                  min="2020"
                  max="2030"
                />
              </div>
            </div>
          </div>
        )}

        {/* Botones de Acción */}
        <div className="flex gap-4 mb-8 print:hidden">
          <button
            onClick={handleGenerarReporte}
            disabled={loading}
            className="flex items-center gap-2 bg-blue-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition-all disabled:opacity-50"
          >
            <TrendingUp className="w-5 h-5" />
            {loading ? "Generando..." : "Generar Reporte"}
          </button>

          {tieneReporteConDatos() && (
            <>
              <button
                onClick={handleExportarCSV}
                className="flex items-center gap-2 bg-green-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-green-600 transition-all"
              >
                <Download className="w-5 h-5" />
                Exportar CSV
              </button>
              <button
                onClick={handleExportarPDF}
                className="flex items-center gap-2 bg-red-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-red-600 transition-all"
              >
                <Printer className="w-5 h-5" />
                Imprimir/PDF
              </button>
            </>
          )}
        </div>

        {/* Mensaje de sin datos */}
        {!loading &&
          reporteData !== null &&
          !tieneReporteConDatos() &&
          renderMensajeSinDatos()}

        {/* RF 7.2 - Vista del Reporte */}
        {tieneReporteConDatos() && (
          <div className="bg-white text-black rounded-xl p-8">
            {/* Encabezado del Reporte */}
            <div className="border-b-2 border-black pb-4 mb-6">
              <h1 className="text-3xl font-bold">Centro Deportivo Jaguares</h1>
              <p className="text-gray-600">
                {tiposReporte.find((t) => t.value === tipoReporte)?.label}
              </p>
              <p className="text-sm text-gray-500">
                Generado: {new Date().toLocaleString("es-MX")}
              </p>
              {tipoReporte === "mensual" && (
                <p className="text-sm text-gray-500">
                  Período: {meses[mes - 1]} {anio}
                </p>
              )}
            </div>

            {/* Contenido del Reporte */}
            {tipoReporte === "mensual" && (
              <table className="w-full">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="px-4 py-2 text-left">Disciplina</th>
                    <th className="px-4 py-2 text-right">Asistencias</th>
                    <th className="px-4 py-2 text-right">Pagos</th>
                    <th className="px-4 py-2 text-right">Ingresos</th>
                  </tr>
                </thead>
                <tbody>
                  {reporteData.map((row, i) => (
                    <tr key={i} className="border-b">
                      <td className="px-4 py-2">{row.disciplina || "N/A"}</td>
                      <td className="px-4 py-2 text-right">
                        {row.total_asistencias || 0}
                      </td>
                      <td className="px-4 py-2 text-right">
                        {row.total_pagos || 0}
                      </td>
                      <td className="px-4 py-2 text-right">
                        ${row.ingresos_totales || 0}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {tipoReporte === "asistencias" && (
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-200">
                    <th className="px-4 py-2 text-left">Fecha</th>
                    <th className="px-4 py-2 text-left">Cliente</th>
                    <th className="px-4 py-2 text-left">Disciplina</th>
                    <th className="px-4 py-2 text-left">Alerta</th>
                  </tr>
                </thead>
                <tbody>
                  {reporteData.slice(0, 50).map((row, i) => (
                    <tr key={i} className="border-b">
                      <td className="px-4 py-2">
                        {new Date(row.fecha_hora).toLocaleString("es-MX")}
                      </td>
                      <td className="px-4 py-2">{row.nombre_completo}</td>
                      <td className="px-4 py-2">{row.disciplina_nombre}</td>
                      <td className="px-4 py-2">{row.alerta_mostrada}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {tipoReporte === "general" && (
              <div className="grid grid-cols-2 gap-8">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-2">Total Clientes</h3>
                  <p className="text-4xl font-bold text-blue-600">
                    {reporteData.clientes?.length || 0}
                  </p>
                </div>
                <div className="bg-green-50 p-6 rounded-lg">
                  <h3 className="text-xl font-bold mb-2">Total Asistencias</h3>
                  <p className="text-4xl font-bold text-green-600">
                    {reporteData.asistencias?.length || 0}
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Estilos de impresión */}
      <style jsx>{`
        @media print {
          body {
            background: white;
          }
          .print\\:hidden {
            display: none !important;
          }
        }
      `}</style>
    </div>
  );
}
