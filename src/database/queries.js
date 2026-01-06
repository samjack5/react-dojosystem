// ============================================
// queries.js
// ============================================

import db from "./connection.js";

// ============================================
// AUTENTICACIÓN
// ============================================

export const login = (usuario, contrasena) => {
  try {
    const stmt = db.prepare(
      "SELECT * FROM Empleado WHERE usuario = ? AND contrasena = ? AND activo = 1"
    );
    return stmt.get(usuario, contrasena);
  } catch (error) {
    console.error("Error en login:", error);
    return null;
  }
};

// ============================================
// GESTIÓN DE CLIENTES
// ============================================

export const getAllClientes = () => {
  try {
    const stmt = db.prepare(`
      SELECT 
        c.*,
        m.nombre as nombre_membresia,
        m.tipo as tipo_membresia,
        d.nombre as disciplina_nombre,
        e.nombre as empleado_nombre,
        hp.fecha_fin as fecha_vencimiento,
        hp.estado as estado_pago
      FROM Cliente c
      LEFT JOIN Membresia m ON c.id_membresia = m.id_membresia
      LEFT JOIN Disciplina d ON m.id_disciplina = d.id_disciplina
      LEFT JOIN Empleado e ON c.id_empleado = e.id_empleado
      LEFT JOIN (
        SELECT id_cliente, MAX(fecha_fin) as fecha_fin, estado
        FROM Historial_pago
        GROUP BY id_cliente
      ) hp ON c.id_cliente = hp.id_cliente
      WHERE c.estado IS NULL OR c.estado != 'eliminado'
      ORDER BY c.fecha_registro DESC
    `);
    return stmt.all();
  } catch (error) {
    console.error("Error al obtener clientes:", error);
    return [];
  }
};

export const getClienteById = (id) => {
  try {
    const stmt = db.prepare(`
      SELECT 
        c.*,
        m.nombre as nombre_membresia,
        m.precio as precio_membresia,
        m.tipo as tipo_membresia,
        d.nombre as disciplina_nombre
      FROM Cliente c
      LEFT JOIN Membresia m ON c.id_membresia = m.id_membresia
      LEFT JOIN Disciplina d ON m.id_disciplina = d.id_disciplina
      WHERE c.id_cliente = ?
    `);
    return stmt.get(id);
  } catch (error) {
    console.error("Error al obtener cliente:", error);
    return null;
  }
};

export const getClienteByUID = (uid) => {
  try {
    const stmt = db.prepare(`
      SELECT 
        c.*,
        m.nombre as nombre_membresia,
        d.nombre as disciplina_nombre,
        hp.fecha_fin as fecha_vencimiento,
        hp.estado as estado_pago
      FROM Cliente c
      LEFT JOIN Membresia m ON c.id_membresia = m.id_membresia
      LEFT JOIN Disciplina d ON m.id_disciplina = d.id_disciplina
      LEFT JOIN (
        SELECT id_cliente, MAX(fecha_fin) as fecha_fin, estado
        FROM Historial_pago
        GROUP BY id_cliente
      ) hp ON c.id_cliente = hp.id_cliente
      WHERE c.uid_tarjeta = ? AND (c.estado IS NULL OR c.estado != 'eliminado')
    `);
    return stmt.get(uid);
  } catch (error) {
    console.error("Error al buscar cliente por UID:", error);
    return null;
  }
};

export const insertCliente = (cliente) => {
  try {
    const stmt = db.prepare(`
      INSERT INTO Cliente (nombre, apellidoP, apellidoM, edad, telefono, correo_electronico, notas, id_membresia, id_empleado, uid_tarjeta, fecha_registro)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, datetime('now', 'localtime'))
    `);
    const result = stmt.run(
      cliente.nombre,
      cliente.apellidoP,
      cliente.apellidoM || null,
      cliente.edad || null,
      cliente.telefono || null,
      cliente.correo_electronico || null,
      cliente.notas || null,
      cliente.id_membresia,
      cliente.id_empleado,
      cliente.uid_tarjeta
    );
    return result.lastInsertRowid;
  } catch (error) {
    console.error("Error al insertar cliente:", error);
    return null;
  }
};
export const updateCliente = (id, cliente) => {
  try {
    const stmt = db.prepare(`
      UPDATE Cliente 
      SET nombre = ?, apellidoP = ?, apellidoM = ?, edad = ?, telefono = ?, correo_electronico = ?, notas = ?, id_membresia = ?
      WHERE id_cliente = ?
    `);
    stmt.run(
      cliente.nombre,
      cliente.apellidoP,
      cliente.apellidoM || null,
      cliente.edad || null,
      cliente.telefono || null,
      cliente.correo_electronico || null,
      cliente.notas || null,
      cliente.id_membresia,
      id
    );
    return true;
  } catch (error) {
    console.error("Error al actualizar cliente:", error);
    return false;
  }
};

export const deleteCliente = (id) => {
  try {
    // Evitar eliminar físicamente el cliente para no romper claves foráneas.
    // Realizamos una eliminación lógica marcando el estado como 'eliminado'.
    const stmt = db.prepare(
      "UPDATE Cliente SET estado = 'eliminado', uid_tarjeta = NULL, id_membresia = NULL WHERE id_cliente = ?"
    );
    const result = stmt.run(id);
    return result.changes > 0;
  } catch (error) {
    console.error("Error al eliminar cliente:", error);
    return false;
  }
};

export const suspenderCliente = (id) => {
  try {
    const stmt = db.prepare(
      "UPDATE Cliente SET estado = ? WHERE id_cliente = ?"
    );
    stmt.run("suspendido", id);
    return true;
  } catch (error) {
    console.error("Error al suspender cliente:", error);
    return false;
  }
};

// ============================================
// GESTIÓN DE MEMBRESÍAS
// ============================================

export const getAllMembresias = () => {
  try {
    const stmt = db.prepare(`
      SELECT m.*, d.nombre as disciplina_nombre
      FROM Membresia m
      LEFT JOIN Disciplina d ON m.id_disciplina = d.id_disciplina
      WHERE m.activo = 1
    `);
    return stmt.all();
  } catch (error) {
    console.error("Error al obtener membresías:", error);
    return [];
  }
};
// MEMBRESÍAS - Agregar después de getAllMembresias
export const insertMembresia = (membresia) => {
  try {
    const stmt = db.prepare(`
      INSERT INTO Membresia (nombre, id_disciplina, tipo, duracion, precio, activo)
      VALUES (?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      membresia.nombre,
      membresia.id_disciplina,
      membresia.tipo,
      membresia.duracion,
      membresia.precio,
      membresia.activo !== undefined ? (membresia.activo ? 1 : 0) : 1
    );
    return result.lastInsertRowid;
  } catch (error) {
    console.error("Error al insertar membresía:", error);
    throw error;
  }
};

export const updateMembresia = (id, membresia) => {
  try {
    const fields = [];
    const values = [];

    if (membresia.nombre !== undefined) {
      fields.push("nombre = ?");
      values.push(membresia.nombre);
    }
    if (membresia.id_disciplina !== undefined) {
      fields.push("id_disciplina = ?");
      values.push(membresia.id_disciplina);
    }
    if (membresia.tipo !== undefined) {
      fields.push("tipo = ?");
      values.push(membresia.tipo);
    }
    if (membresia.duracion !== undefined) {
      fields.push("duracion = ?");
      values.push(membresia.duracion);
    }
    if (membresia.precio !== undefined) {
      fields.push("precio = ?");
      values.push(membresia.precio);
    }
    if (membresia.activo !== undefined) {
      fields.push("activo = ?");
      values.push(membresia.activo ? 1 : 0);
    }

    if (fields.length === 0) {
      throw new Error("No hay campos para actualizar");
    }

    values.push(id);
    const query = `UPDATE Membresia SET ${fields.join(
      ", "
    )} WHERE id_membresia = ?`;
    const stmt = db.prepare(query);
    const result = stmt.run(...values);
    return result.changes > 0;
  } catch (error) {
    console.error("Error al actualizar membresía:", error);
    throw error;
  }
};

export const deleteMembresia = (id) => {
  try {
    const stmt = db.prepare(
      "UPDATE Membresia SET activo = 0 WHERE id_membresia = ?"
    );
    const result = stmt.run(id);
    return result.changes > 0;
  } catch (error) {
    console.error("Error al eliminar membresía:", error);
    throw error;
  }
};

// ============================================
// GESTIÓN DE DISCIPLINAS
// ============================================

export const getAllDisciplinas = () => {
  try {
    const stmt = db.prepare("SELECT * FROM Disciplina WHERE activo = 1");
    return stmt.all();
  } catch (error) {
    console.error("Error al obtener disciplinas:", error);
    return [];
  }
};
export const insertDisciplina = (disciplina) => {
  try {
    const stmt = db.prepare(`
      INSERT INTO Disciplina (nombre, horario, capacidad_maxima, nivel, activo)
      VALUES (?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      disciplina.nombre,
      disciplina.horario || null,
      disciplina.capacidad_maxima || null,
      disciplina.nivel || null,
      disciplina.activo !== undefined ? (disciplina.activo ? 1 : 0) : 1
    );
    return result.lastInsertRowid;
  } catch (error) {
    console.error("Error al insertar disciplina:", error);
    throw error;
  }
};

export const updateDisciplina = (id, disciplina) => {
  try {
    const fields = [];
    const values = [];

    if (disciplina.nombre !== undefined) {
      fields.push("nombre = ?");
      values.push(disciplina.nombre);
    }
    if (disciplina.horario !== undefined) {
      fields.push("horario = ?");
      values.push(disciplina.horario);
    }
    if (disciplina.capacidad_maxima !== undefined) {
      fields.push("capacidad_maxima = ?");
      values.push(disciplina.capacidad_maxima);
    }
    if (disciplina.nivel !== undefined) {
      fields.push("nivel = ?");
      values.push(disciplina.nivel);
    }
    if (disciplina.activo !== undefined) {
      fields.push("activo = ?");
      values.push(disciplina.activo ? 1 : 0);
    }

    if (fields.length === 0) {
      throw new Error("No hay campos para actualizar");
    }

    values.push(id);
    const query = `UPDATE Disciplina SET ${fields.join(
      ", "
    )} WHERE id_disciplina = ?`;
    const stmt = db.prepare(query);
    const result = stmt.run(...values);
    return result.changes > 0;
  } catch (error) {
    console.error("Error al actualizar disciplina:", error);
    throw error;
  }
};

export const deleteDisciplina = (id) => {
  try {
    const stmt = db.prepare(
      "UPDATE Disciplina SET activo = 0 WHERE id_disciplina = ?"
    );
    const result = stmt.run(id);
    return result.changes > 0;
  } catch (error) {
    console.error("Error al eliminar disciplina:", error);
    throw error;
  }
};
// ============================================
// HISTORIAL DE PAGOS
// ============================================

// En src/database/queries.js
// Reemplaza la función registrarPago con esta versión mejorada:

export const registrarPago = (pago) => {
  try {
    // VALIDAR SI YA EXISTE UN PAGO EN EL MISMO RANGO DE FECHAS
    const pagoExistente = db
      .prepare(
        `
      SELECT hp.*, m.nombre as nombre_membresia
      FROM Historial_pago hp
      LEFT JOIN Membresia m ON hp.id_membresia = m.id_membresia
      WHERE hp.id_cliente = ?
      AND hp.id_membresia = ?
      AND (
        -- Verificar si las fechas se superponen
        (DATE(?) BETWEEN DATE(hp.fecha_inicio) AND DATE(hp.fecha_fin))
        OR (DATE(?) BETWEEN DATE(hp.fecha_inicio) AND DATE(hp.fecha_fin))
        OR (DATE(hp.fecha_inicio) BETWEEN DATE(?) AND DATE(?))
        OR (DATE(hp.fecha_fin) BETWEEN DATE(?) AND DATE(?))
      )
    `
      )
      .get(
        pago.id_cliente,
        pago.id_membresia,
        pago.fecha_inicio,
        pago.fecha_fin,
        pago.fecha_inicio,
        pago.fecha_fin,
        pago.fecha_inicio,
        pago.fecha_fin
      );

    if (pagoExistente) {
      throw new Error(
        `Ya existe un pago registrado para la membresía "${pagoExistente.nombre_membresia}" ` +
          `en el período del ${new Date(
            pagoExistente.fecha_inicio
          ).toLocaleDateString("es-MX")} ` +
          `al ${new Date(pagoExistente.fecha_fin).toLocaleDateString(
            "es-MX"
          )}. ` +
          `No se puede registrar un pago duplicado.`
      );
    }

    const stmt = db.prepare(`
      INSERT INTO Historial_pago (id_cliente, id_membresia, fecha_inicio, fecha_fin, estado, monto_pagado, id_empleado_registro, notas)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      pago.id_cliente,
      pago.id_membresia,
      pago.fecha_inicio,
      pago.fecha_fin,
      "pagado",
      pago.monto_pagado,
      pago.id_empleado_registro,
      pago.notas
    );

    // Actualizar estado del cliente
    db.prepare("UPDATE Cliente SET estado = ? WHERE id_cliente = ?").run(
      "activo",
      pago.id_cliente
    );

    return result.lastInsertRowid;
  } catch (error) {
    console.error("Error al registrar pago:", error);
    throw error; // Lanzar el error para manejarlo en el frontend
  }
};
export const getHistorialPagos = (id_cliente) => {
  try {
    const stmt = db.prepare(`
      SELECT hp.*, m.nombre as nombre_membresia, e.nombre as empleado_nombre
      FROM Historial_pago hp
      LEFT JOIN Membresia m ON hp.id_membresia = m.id_membresia
      LEFT JOIN Empleado e ON hp.id_empleado_registro = e.id_empleado
      WHERE hp.id_cliente = ?
      ORDER BY hp.fecha_pago DESC
    `);
    return stmt.all(id_cliente);
  } catch (error) {
    console.error("Error al obtener historial de pagos:", error);
    return [];
  }
};

export const getClientesConPagoPendiente = () => {
  try {
    const stmt = db.prepare(`
      SELECT 
        c.*,
        m.nombre as nombre_membresia,
        hp.fecha_fin as fecha_vencimiento,
        JULIANDAY(hp.fecha_fin) - JULIANDAY('now') as dias_restantes
      FROM Cliente c
      LEFT JOIN Membresia m ON c.id_membresia = m.id_membresia
      LEFT JOIN (
        SELECT id_cliente, MAX(fecha_fin) as fecha_fin, estado
        FROM Historial_pago
        GROUP BY id_cliente
      ) hp ON c.id_cliente = hp.id_cliente
      WHERE JULIANDAY(hp.fecha_fin) - JULIANDAY('now') <= 7
      OR hp.fecha_fin < DATE('now')
      ORDER BY dias_restantes ASC
    `);
    return stmt.all();
  } catch (error) {
    console.error("Error al obtener clientes con pago pendiente:", error);
    return [];
  }
};

// ============================================
// ASISTENCIA
// ============================================

export const registrarAsistencia = (asistencia) => {
  try {
    const stmt = db.prepare(`
      INSERT INTO Asistencia (id_cliente, id_membresia, id_disciplina, fecha_hora, alerta_mostrada)
      VALUES (?, ?, ?, datetime('now', 'localtime'), ?)
    `);
    return stmt.run(
      asistencia.id_cliente,
      asistencia.id_membresia,
      asistencia.id_disciplina,
      asistencia.alerta_mostrada || "ninguna"
    );
  } catch (error) {
    console.error("Error al registrar asistencia:", error);
    return null;
  }
};
export const getAsistenciasRecientes = (limite = 50) => {
  try {
    const stmt = db.prepare(`
      SELECT 
        a.*,
        c.nombre || ' ' || c.apellidoP as nombre_completo,
        d.nombre as disciplina_nombre,
        m.nombre as membresia_nombre
      FROM Asistencia a
      JOIN Cliente c ON a.id_cliente = c.id_cliente
      JOIN Disciplina d ON a.id_disciplina = d.id_disciplina
      JOIN Membresia m ON a.id_membresia = m.id_membresia
      ORDER BY a.fecha_hora DESC
      LIMIT ?
    `);
    return stmt.all(limite);
  } catch (error) {
    console.error("Error al obtener asistencias:", error);
    return [];
  }
};

// ============================================
// NOTIFICACIONES Y ALERTAS
// ============================================

export const verificarAlertaCliente = (id_cliente) => {
  try {
    const ultimoPago = getUltimoPagoCliente(id_cliente);

    if (!ultimoPago) {
      return {
        tipo: "pago_vencido",
        mensaje:
          "No tienes pagos registrados. Acércate a un empleado o administrador para activar tu membresía.",
        color: "red",
      };
    }

    const diasRestantes = ultimoPago.dias_restantes;

    // Pago vencido
    if (diasRestantes < 0) {
      return {
        tipo: "pago_vencido",
        mensaje: `Tu pago está vencido desde hace ${Math.abs(
          Math.floor(diasRestantes)
        )} días. Acércate a un empleado o administrador para renovar.`,
        color: "red",
      };
    }

    // Próximo a vencer (7 días)
    if (diasRestantes <= 7 && diasRestantes >= 0) {
      return {
        tipo: "proximo_vencimiento",
        mensaje: `Tu pago vence en ${Math.floor(
          diasRestantes
        )} días. Te recomendamos renovar pronto.`,
        color: "yellow",
      };
    }

    return { tipo: "ninguna", mensaje: "", color: "green" };
  } catch (error) {
    console.error("Error al verificar alerta:", error);
    return { tipo: "ninguna", mensaje: "" };
  }
};

export const crearNotificacion = (notificacion) => {
  try {
    const stmt = db.prepare(`
      INSERT INTO Notificaciones (id_cliente, tipo, mensaje)
      VALUES (?, ?, ?)
    `);
    return stmt.run(
      notificacion.id_cliente,
      notificacion.tipo,
      notificacion.mensaje
    );
  } catch (error) {
    console.error("Error al crear notificación:", error);
    return null;
  }
};

// ============================================
// SUSPENSIÓN AUTOMÁTICA
// ============================================

export const ejecutarSuspensionAutomatica = () => {
  try {
    // Suspender clientes con más de 30 días de adeudo
    const stmt = db.prepare(`
      UPDATE Cliente
      SET estado = 'suspendido'
      WHERE id_cliente IN (
        SELECT c.id_cliente
        FROM Cliente c
        LEFT JOIN (
          SELECT id_cliente, MAX(fecha_fin) as fecha_fin
          FROM Historial_pago
          GROUP BY id_cliente
        ) hp ON c.id_cliente = hp.id_cliente
        WHERE JULIANDAY('now') - JULIANDAY(hp.fecha_fin) > 30
        AND c.estado != 'suspendido'
      )
    `);

    const result = stmt.run();
    console.log(`✅ Suspendidos ${result.changes} clientes por inactividad`);
    return result.changes;
  } catch (error) {
    console.error("Error en suspensión automática:", error);
    return 0;
  }
};

// ============================================
// EMPLEADOS Y ADMINISTRADORES
// ============================================

export const getAllEmpleados = () => {
  try {
    const stmt = db.prepare(
      "SELECT * FROM Empleado WHERE activo = 1 AND rol != ?"
    );
    return stmt.all("master");
  } catch (error) {
    console.error("Error al obtener empleados:", error);
    return [];
  }
};

export const insertEmpleado = (empleado) => {
  try {
    const stmt = db.prepare(`
      INSERT INTO Empleado (usuario, contrasena, nombre, apellidoP, apellidoM, telefono, correo_electronico, rol, activo)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, 1)
    `);
    const result = stmt.run(
      empleado.usuario,
      empleado.contrasena,
      empleado.nombre,
      empleado.apellidoP,
      empleado.apellidoM || null,
      empleado.telefono || null,
      empleado.correo_electronico || null,
      empleado.rol || "empleado"
    );
    return result;
  } catch (error) {
    console.error("Error al insertar empleado:", error);
    throw error;
  }
};

export const updateEmpleado = (id, empleado) => {
  try {
    // Construir query dinámicamente
    const fields = [];
    const values = [];

    if (empleado.usuario !== undefined) {
      fields.push("usuario = ?");
      values.push(empleado.usuario);
    }

    if (empleado.nombre !== undefined) {
      fields.push("nombre = ?");
      values.push(empleado.nombre);
    }

    if (empleado.apellidoP !== undefined) {
      fields.push("apellidoP = ?");
      values.push(empleado.apellidoP);
    }

    if (empleado.apellidoM !== undefined) {
      fields.push("apellidoM = ?");
      values.push(empleado.apellidoM);
    }

    if (empleado.telefono !== undefined) {
      fields.push("telefono = ?");
      values.push(empleado.telefono);
    }

    if (empleado.correo_electronico !== undefined) {
      fields.push("correo_electronico = ?");
      values.push(empleado.correo_electronico);
    }

    if (empleado.rol !== undefined) {
      fields.push("rol = ?");
      values.push(empleado.rol);
    }

    // IMPORTANTE: Solo actualizar contraseña si viene en el request
    if (empleado.contrasena && empleado.contrasena.trim() !== "") {
      fields.push("contrasena = ?");
      values.push(empleado.contrasena);
    }

    if (fields.length === 0) {
      throw new Error("No hay campos para actualizar");
    }

    // Agregar el ID al final
    values.push(id);

    const query = `UPDATE Empleado SET ${fields.join(
      ", "
    )} WHERE id_empleado = ?`;

    const stmt = db.prepare(query);
    const result = stmt.run(...values);

    return result.changes > 0;
  } catch (error) {
    console.error("Error al actualizar empleado:", error);
    throw error;
  }
};

export const deleteEmpleado = (id) => {
  try {
    const stmt = db.prepare(
      "UPDATE Empleado SET activo = 0 WHERE id_empleado = ?"
    );
    stmt.run(id);
    return true;
  } catch (error) {
    console.error("Error al eliminar empleado:", error);
    return false;
  }
};

// ============================================
// REPORTES
// ============================================

export const getReporteMensual = (mes, anio) => {
  try {
    const stmt = db.prepare(`
      SELECT 
        COUNT(DISTINCT a.id_cliente) as total_asistencias,
        COUNT(DISTINCT hp.id_pago) as total_pagos,
        SUM(hp.monto_pagado) as ingresos_totales,
        d.nombre as disciplina
      FROM Asistencia a
      LEFT JOIN Historial_pago hp ON a.id_cliente = hp.id_cliente 
        AND strftime('%m', hp.fecha_pago) = ?
        AND strftime('%Y', hp.fecha_pago) = ?
      LEFT JOIN Disciplina d ON a.id_disciplina = d.id_disciplina
      WHERE strftime('%m', a.fecha_hora) = ?
        AND strftime('%Y', a.fecha_hora) = ?
      GROUP BY d.id_disciplina
    `);
    return stmt.all(mes, anio, mes, anio);
  } catch (error) {
    console.error("Error al generar reporte mensual:", error);
    return [];
  }
};
export const getUltimoPagoCliente = (id_cliente) => {
  try {
    const stmt = db.prepare(`
      SELECT 
        hp.*,
        m.nombre as nombre_membresia,
        JULIANDAY(hp.fecha_fin) - JULIANDAY('now', 'localtime') as dias_restantes
      FROM Historial_pago hp
      LEFT JOIN Membresia m ON hp.id_membresia = m.id_membresia
      WHERE hp.id_cliente = ?
      ORDER BY hp.fecha_pago DESC
      LIMIT 1
    `);
    return stmt.get(id_cliente);
  } catch (error) {
    console.error("Error al obtener último pago:", error);
    return null;
  }
};
