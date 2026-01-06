// ============================================
// api.js - Servicio de API para DojoSystem
// ============================================

// Configuración de la API
const API_URL = "http://localhost:3001/api";

// Helper para hacer peticiones
const fetchAPI = async (endpoint, options = {}) => {
  try {
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        "Content-Type": "application/json",
        ...options.headers,
      },
      ...options,
    });

    const data = await response.json();

    if (!response.ok) {
      // Si hay un mensaje de error del servidor, usarlo
      throw new Error(data.error || `Error: ${response.statusText}`);
    }

    return data;
  } catch (error) {
    console.error("Error en la petición:", error);
    throw error;
  }
};
// ============================================
// AUTENTICACIÓN
// ============================================

export const loginAPI = async (usuario, contrasena) => {
  return fetchAPI("/login", {
    method: "POST",
    body: JSON.stringify({ usuario, contrasena }),
  });
};

// ============================================
// GESTIÓN DE CLIENTES
// ============================================

export const getClientesAPI = async () => {
  return fetchAPI("/clientes");
};

export const getClienteByIdAPI = async (id) => {
  return fetchAPI(`/clientes/${id}`);
};

export const getClienteByUIDAPI = async (uid) => {
  return fetchAPI(`/clientes/uid/${uid}`);
};

export const createClienteAPI = async (cliente) => {
  return fetchAPI("/clientes", {
    method: "POST",
    body: JSON.stringify(cliente),
  });
};

export const updateClienteAPI = async (id, cliente) => {
  return fetchAPI(`/clientes/${id}`, {
    method: "PUT",
    body: JSON.stringify(cliente),
  });
};

export const deleteClienteAPI = async (id) => {
  return fetchAPI(`/clientes/${id}`, {
    method: "DELETE",
  });
};

export const suspenderClienteAPI = async (id) => {
  return fetchAPI(`/clientes/${id}/suspender`, {
    method: "POST",
  });
};

// ============================================
// GESTIÓN DE MEMBRESÍAS
// ============================================
// MEMBRESÍAS - Agregar estas funciones
export const getMembresiasAPI = async () => {
  return fetchAPI("/membresias");
};
export const createMembresiaAPI = async (membresia) => {
  return fetchAPI("/membresias", {
    method: "POST",
    body: JSON.stringify(membresia),
  });
};

export const updateMembresiaAPI = async (id, membresia) => {
  return fetchAPI(`/membresias/${id}`, {
    method: "PUT",
    body: JSON.stringify(membresia),
  });
};

export const deleteMembresiaAPI = async (id) => {
  return fetchAPI(`/membresias/${id}`, {
    method: "DELETE",
  });
};
// ============================================
// GESTIÓN DE DISCIPLINAS
// ============================================

export const getDisciplinasAPI = async () => {
  return fetchAPI("/disciplinas");
};

export const createDisciplinaAPI = async (disciplina) => {
  return fetchAPI("/disciplinas", {
    method: "POST",
    body: JSON.stringify(disciplina),
  });
};

export const updateDisciplinaAPI = async (id, disciplina) => {
  return fetchAPI(`/disciplinas/${id}`, {
    method: "PUT",
    body: JSON.stringify(disciplina),
  });
};

export const deleteDisciplinaAPI = async (id) => {
  return fetchAPI(`/disciplinas/${id}`, {
    method: "DELETE",
  });
};

// ============================================
// GESTIÓN DE PAGOS
// ============================================

export const registrarPagoAPI = async (pago) => {
  return fetchAPI("/pagos", {
    method: "POST",
    body: JSON.stringify(pago),
  });
};

export const getHistorialPagosAPI = async (id_cliente) => {
  return fetchAPI(`/pagos/cliente/${id_cliente}`);
};

export const getClientesPagosPendientesAPI = async () => {
  return fetchAPI("/pagos/pendientes");
};

export const getUltimoPagoClienteAPI = async (id_cliente) => {
  return fetchAPI(`/pagos/ultimo/${id_cliente}`);
};

export const getPagoByIdAPI = async (id) => {
  return fetchAPI(`/pagos/${id}`);
};

export const updatePagoAPI = async (id, pago) => {
  return fetchAPI(`/pagos/${id}`, {
    method: "PUT",
    body: JSON.stringify(pago),
  });
};

export const deletePagoAPI = async (id) => {
  return fetchAPI(`/pagos/${id}`, {
    method: "DELETE",
  });
};

// ============================================
// GESTIÓN DE ASISTENCIAS
// ============================================

export const registrarAsistenciaAPI = async (asistencia) => {
  return fetchAPI("/asistencias", {
    method: "POST",
    body: JSON.stringify(asistencia),
  });
};

export const getAsistenciasAPI = async () => {
  return fetchAPI("/asistencias");
};

export const getAsistenciasByClienteAPI = async (id_cliente) => {
  return fetchAPI(`/asistencias/cliente/${id_cliente}`);
};

export const getAsistenciasByDisciplinaAPI = async (id_disciplina) => {
  return fetchAPI(`/asistencias/disciplina/${id_disciplina}`);
};

export const getAsistenciasByFechaAPI = async (fecha_inicio, fecha_fin) => {
  return fetchAPI(`/asistencias/fecha?inicio=${fecha_inicio}&fin=${fecha_fin}`);
};

// ============================================
// GESTIÓN DE ALERTAS
// ============================================

export const getAlertaClienteAPI = async (id_cliente) => {
  return fetchAPI(`/alertas/${id_cliente}`);
};

export const getTodasAlertasAPI = async () => {
  return fetchAPI("/alertas");
};

export const marcarAlertaLeidaAPI = async (id_alerta) => {
  return fetchAPI(`/alertas/${id_alerta}/leida`, {
    method: "PUT",
  });
};

// ============================================
// GESTIÓN DE EMPLEADOS
// ============================================

export const getEmpleadosAPI = async () => {
  return fetchAPI("/empleados");
};

export const getEmpleadoByIdAPI = async (id) => {
  return fetchAPI(`/empleados/${id}`);
};

export const createEmpleadoAPI = async (empleado) => {
  return fetchAPI("/empleados", {
    method: "POST",
    body: JSON.stringify(empleado),
  });
};

export const updateEmpleadoAPI = async (id, empleado) => {
  return fetchAPI(`/empleados/${id}`, {
    method: "PUT",
    body: JSON.stringify(empleado),
  });
};

export const deleteEmpleadoAPI = async (id) => {
  return fetchAPI(`/empleados/${id}`, {
    method: "DELETE",
  });
};

export const cambiarPasswordEmpleadoAPI = async (id, passwordData) => {
  return fetchAPI(`/empleados/${id}/password`, {
    method: "PUT",
    body: JSON.stringify(passwordData),
  });
};

// ============================================
// GESTIÓN DE REPORTES (MÓDULO 7)
// ============================================

export const getReporteMensualAPI = async (mes, anio) => {
  return fetchAPI(`/reportes/mensual/${mes}/${anio}`);
};

export const getReporteAsistenciasAPI = async (fecha_inicio, fecha_fin) => {
  return fetchAPI(
    `/reportes/asistencias?inicio=${fecha_inicio}&fin=${fecha_fin}`
  );
};

export const getReportePagosAPI = async (fecha_inicio, fecha_fin) => {
  return fetchAPI(`/reportes/pagos?inicio=${fecha_inicio}&fin=${fecha_fin}`);
};

export const getReporteGeneralAPI = async () => {
  return fetchAPI("/reportes/general");
};

export const getReporteIngresos = async (mes, anio) => {
  return fetchAPI(`/reportes/ingresos/${mes}/${anio}`);
};

export const getReporteDisciplinasAPI = async () => {
  return fetchAPI("/reportes/disciplinas");
};

export const getReporteClientesActivosAPI = async () => {
  return fetchAPI("/reportes/clientes/activos");
};

export const getReporteClientesInactivosAPI = async () => {
  return fetchAPI("/reportes/clientes/inactivos");
};

// Exportar reportes en diferentes formatos
export const exportarReporteCSV = async (tipo, params = {}) => {
  const queryParams = new URLSearchParams(params).toString();
  return fetchAPI(`/reportes/exportar/csv/${tipo}?${queryParams}`);
};

export const exportarReportePDF = async (tipo, params = {}) => {
  const queryParams = new URLSearchParams(params).toString();
  return fetchAPI(`/reportes/exportar/pdf/${tipo}?${queryParams}`);
};

export const exportarReporteExcel = async (tipo, params = {}) => {
  const queryParams = new URLSearchParams(params).toString();
  return fetchAPI(`/reportes/exportar/excel/${tipo}?${queryParams}`);
};

// ============================================
// GESTIÓN DE NOTIFICACIONES (MÓDULO 8)
// ============================================

export const getNotificacionesAPI = async () => {
  return fetchAPI("/notificaciones");
};

export const getNotificacionesByClienteAPI = async (id_cliente) => {
  return fetchAPI(`/notificaciones/cliente/${id_cliente}`);
};

export const createNotificacionAPI = async (notificacion) => {
  return fetchAPI("/notificaciones", {
    method: "POST",
    body: JSON.stringify(notificacion),
  });
};

export const marcarNotificacionLeidaAPI = async (id) => {
  return fetchAPI(`/notificaciones/${id}/leida`, {
    method: "PUT",
  });
};

export const deleteNotificacionAPI = async (id) => {
  return fetchAPI(`/notificaciones/${id}`, {
    method: "DELETE",
  });
};

// ============================================
// SUSPENSIÓN AUTOMÁTICA
// ============================================

export const ejecutarSuspensionAutomaticaAPI = async () => {
  return fetchAPI("/suspension-automatica", {
    method: "POST",
  });
};

export const getSuspensionesAPI = async () => {
  return fetchAPI("/suspensiones");
};

export const reactivarClienteAPI = async (id_cliente) => {
  return fetchAPI(`/clientes/${id_cliente}/reactivar`, {
    method: "POST",
  });
};

// ============================================
// ESTADÍSTICAS Y DASHBOARD
// ============================================

export const getEstadisticasGeneralesAPI = async () => {
  return fetchAPI("/estadisticas/generales");
};

export const getEstadisticasMensualesAPI = async (mes, anio) => {
  return fetchAPI(`/estadisticas/mensuales/${mes}/${anio}`);
};

export const getEstadisticasDisciplinasAPI = async () => {
  return fetchAPI("/estadisticas/disciplinas");
};

export const getClientesMasActivosAPI = async (limite = 10) => {
  return fetchAPI(`/estadisticas/clientes-activos?limite=${limite}`);
};

export const getIngresosDelMesAPI = async () => {
  return fetchAPI("/estadisticas/ingresos-mes");
};

// ============================================
// CONTROL DE ACCESO
// ============================================

export const registrarAccesoClienteAPI = async (id_cliente, uid_tarjeta) => {
  return fetchAPI("/acceso/registrar", {
    method: "POST",
    body: JSON.stringify({ id_cliente, uid_tarjeta }),
  });
};

export const getHistorialAccesosAPI = async (id_cliente) => {
  return fetchAPI(`/acceso/historial/${id_cliente}`);
};

export const getAccesosRecientesAPI = async (limite = 50) => {
  return fetchAPI(`/acceso/recientes?limite=${limite}`);
};

// ============================================
// BÚSQUEDA Y FILTROS
// ============================================

export const buscarClientesAPI = async (termino) => {
  return fetchAPI(`/buscar/clientes?q=${encodeURIComponent(termino)}`);
};

export const buscarEmpleadosAPI = async (termino) => {
  return fetchAPI(`/buscar/empleados?q=${encodeURIComponent(termino)}`);
};

export const filtrarClientesAPI = async (filtros) => {
  const queryParams = new URLSearchParams(filtros).toString();
  return fetchAPI(`/clientes/filtrar?${queryParams}`);
};

// ============================================
// UTILIDADES
// ============================================

export const verificarConexionAPI = async () => {
  try {
    const response = await fetch(`${API_URL}/health`);
    return response.ok;
  } catch (error) {
    console.error("Error verificando conexión:", error);
    return false;
  }
};

export const getVersionAPI = async () => {
  return fetchAPI("/version");
};

export const hacerBackupAPI = async () => {
  return fetchAPI("/backup", {
    method: "POST",
  });
};

export const restaurarBackupAPI = async (archivoBackup) => {
  return fetchAPI("/backup/restaurar", {
    method: "POST",
    body: JSON.stringify({ archivo: archivoBackup }),
  });
};

// ============================================
// EXPORTAR TODAS LAS FUNCIONES
// ============================================

export default {
  // Autenticación
  loginAPI,

  // Clientes
  getClientesAPI,
  getClienteByIdAPI,
  getClienteByUIDAPI,
  createClienteAPI,
  updateClienteAPI,
  deleteClienteAPI,
  suspenderClienteAPI,
  reactivarClienteAPI,

  // Membresías
  getMembresiasAPI,
  createMembresiaAPI,
  updateMembresiaAPI,
  deleteMembresiaAPI,

  // Disciplinas
  getDisciplinasAPI,
  createDisciplinaAPI,
  updateDisciplinaAPI,
  deleteDisciplinaAPI,

  // Pagos
  registrarPagoAPI,
  getHistorialPagosAPI,
  getClientesPagosPendientesAPI,
  getUltimoPagoClienteAPI,
  getPagoByIdAPI,
  updatePagoAPI,
  deletePagoAPI,

  // Asistencias
  registrarAsistenciaAPI,
  getAsistenciasAPI,
  getAsistenciasByClienteAPI,
  getAsistenciasByDisciplinaAPI,
  getAsistenciasByFechaAPI,

  // Alertas
  getAlertaClienteAPI,
  getTodasAlertasAPI,
  marcarAlertaLeidaAPI,

  // Empleados
  getEmpleadosAPI,
  getEmpleadoByIdAPI,
  createEmpleadoAPI,
  updateEmpleadoAPI,
  deleteEmpleadoAPI,
  cambiarPasswordEmpleadoAPI,

  // Reportes
  getReporteMensualAPI,
  getReporteAsistenciasAPI,
  getReportePagosAPI,
  getReporteGeneralAPI,
  getReporteIngresos,
  getReporteDisciplinasAPI,
  getReporteClientesActivosAPI,
  getReporteClientesInactivosAPI,
  exportarReporteCSV,
  exportarReportePDF,
  exportarReporteExcel,

  // Notificaciones
  getNotificacionesAPI,
  getNotificacionesByClienteAPI,
  createNotificacionAPI,
  marcarNotificacionLeidaAPI,
  deleteNotificacionAPI,

  // Suspensión
  ejecutarSuspensionAutomaticaAPI,
  getSuspensionesAPI,

  // Estadísticas
  getEstadisticasGeneralesAPI,
  getEstadisticasMensualesAPI,
  getEstadisticasDisciplinasAPI,
  getClientesMasActivosAPI,
  getIngresosDelMesAPI,

  // Acceso
  registrarAccesoClienteAPI,
  getHistorialAccesosAPI,
  getAccesosRecientesAPI,

  // Búsqueda
  buscarClientesAPI,
  buscarEmpleadosAPI,
  filtrarClientesAPI,

  // Utilidades
  verificarConexionAPI,
  getVersionAPI,
  hacerBackupAPI,
  restaurarBackupAPI,
};
