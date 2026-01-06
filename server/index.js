import express from "express";
import cors from "cors";
import { initDatabase, checkDatabase } from "../src/database/init.js";
import * as queries from "../src/database/queries.js";

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(express.json());

// ============================================
// INICIALIZAR BASE DE DATOS
// ============================================
console.log("🔍 Verificando base de datos...");

if (!checkDatabase()) {
  console.log("⚙️ Base de datos no existe. Inicializando...");
  initDatabase();
} else {
  console.log("✅ Base de datos ya existe.");
}

// ============================================
// RUTAS DE AUTENTICACIÓN
// ============================================

app.post("/api/login", (req, res) => {
  const { usuario, contrasena } = req.body;
  const empleado = queries.login(usuario, contrasena);

  if (empleado) {
    res.json({ success: true, empleado });
  } else {
    res
      .status(401)
      .json({ success: false, message: "Credenciales incorrectas" });
  }
});

// ============================================
// RUTAS DE CLIENTES
// ============================================

app.get("/api/clientes", (req, res) => {
  try {
    const clientes = queries.getAllClientes();
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/clientes/:id", (req, res) => {
  try {
    const cliente = queries.getClienteById(req.params.id);
    res.json(cliente);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/clientes/uid/:uid", (req, res) => {
  try {
    const cliente = queries.getClienteByUID(req.params.uid);
    if (cliente) {
      const alerta = queries.verificarAlertaCliente(cliente.id_cliente);
      res.json({ ...cliente, alerta });
    } else {
      res.status(404).json({ message: "Cliente no encontrado" });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/clientes", (req, res) => {
  try {
    const id = queries.insertCliente(req.body);
    res.json({ success: true, id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/clientes/:id", (req, res) => {
  try {
    const success = queries.updateCliente(req.params.id, req.body);
    res.json({ success });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/clientes/:id", (req, res) => {
  try {
    const success = queries.deleteCliente(req.params.id);
    res.json({ success });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/clientes/:id/suspender", (req, res) => {
  try {
    const success = queries.suspenderCliente(req.params.id);
    res.json({ success });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// RUTAS DE MEMBRESÍAS
// ============================================

app.get("/api/membresias", (req, res) => {
  try {
    const membresias = queries.getAllMembresias();
    res.json(membresias);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// MEMBRESÍAS - Reemplaza o agrega después de GET membresias
app.post("/api/membresias", (req, res) => {
  try {
    const result = queries.insertMembresia(req.body);
    res.json({ success: true, id: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/membresias/:id", (req, res) => {
  try {
    const success = queries.updateMembresia(req.params.id, req.body);
    res.json({ success });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/membresias/:id", (req, res) => {
  try {
    const success = queries.deleteMembresia(req.params.id);
    res.json({ success });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// ============================================
// RUTAS DE DISCIPLINAS
// ============================================

app.get("/api/disciplinas", (req, res) => {
  try {
    const disciplinas = queries.getAllDisciplinas();
    res.json(disciplinas);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/disciplinas", (req, res) => {
  try {
    const result = queries.insertDisciplina(req.body);
    res.json({ success: true, id: result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/disciplinas/:id", (req, res) => {
  try {
    const success = queries.updateDisciplina(req.params.id, req.body);
    res.json({ success });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/disciplinas/:id", (req, res) => {
  try {
    const success = queries.deleteDisciplina(req.params.id);
    res.json({ success });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// ============================================
// RUTAS DE PAGOS
// ============================================

app.post("/api/pagos", (req, res) => {
  try {
    const id = queries.registrarPago(req.body);
    res.json({ success: true, id });
  } catch (error) {
    console.error("Error al registrar pago:", error);
    // Enviar el mensaje de error específico al frontend
    res.status(400).json({
      success: false,
      error: error.message || "Error al registrar el pago",
    });
  }
});

app.get("/api/pagos/cliente/:id", (req, res) => {
  try {
    const pagos = queries.getHistorialPagos(req.params.id);
    res.json(pagos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/pagos/pendientes", (req, res) => {
  try {
    const clientes = queries.getClientesConPagoPendiente();
    res.json(clientes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
app.get("/api/pagos/ultimo/:id_cliente", (req, res) => {
  try {
    const ultimoPago = queries.getUltimoPagoCliente(req.params.id_cliente);
    res.json(ultimoPago || {});
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
// ============================================
// RUTAS DE ASISTENCIA
// ============================================

app.post("/api/asistencias", (req, res) => {
  try {
    const result = queries.registrarAsistencia(req.body);
    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/asistencias", (req, res) => {
  try {
    const asistencias = queries.getAsistenciasRecientes(50);
    res.json(asistencias);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// RUTAS DE ALERTAS
// ============================================

app.get("/api/alertas/:id_cliente", (req, res) => {
  try {
    const alerta = queries.verificarAlertaCliente(req.params.id_cliente);
    res.json(alerta);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// RUTAS DE EMPLEADOS
// ============================================

app.get("/api/empleados", (req, res) => {
  try {
    const empleados = queries.getAllEmpleados();
    res.json(empleados);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post("/api/empleados", (req, res) => {
  try {
    const result = queries.insertEmpleado(req.body);
    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put("/api/empleados/:id", (req, res) => {
  try {
    const success = queries.updateEmpleado(req.params.id, req.body);
    res.json({ success });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/empleados/:id", (req, res) => {
  try {
    const success = queries.deleteEmpleado(req.params.id);
    res.json({ success });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// RUTAS DE REPORTES
// ============================================

app.get("/api/reportes/mensual/:mes/:anio", (req, res) => {
  try {
    const reporte = queries.getReporteMensual(req.params.mes, req.params.anio);
    res.json(reporte);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============================================
// SUSPENSIÓN AUTOMÁTICA
// ============================================

app.post("/api/suspension-automatica", (req, res) => {
  try {
    const suspendidos = queries.ejecutarSuspensionAutomatica();
    res.json({ success: true, suspendidos });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log(`Prueba la API en: http://localhost:${PORT}/api/clientes`);
});
