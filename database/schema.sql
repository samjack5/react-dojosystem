-- ============================================
-- SCRIPT DE CREACIÓN DE BASE DE DATOS
-- DojoSystem - Centro Deportivo Jaguares
-- ============================================

-- TABLA: Empleado
CREATE TABLE IF NOT EXISTS Empleado (
    id_empleado INTEGER PRIMARY KEY AUTOINCREMENT,
    usuario VARCHAR(50) UNIQUE NOT NULL,
    contrasena VARCHAR(255) NOT NULL,
    nombre VARCHAR(100) NOT NULL,
    apellidoP VARCHAR(100) NOT NULL,
    apellidoM VARCHAR(100),
    telefono VARCHAR(15),
    correo_electronico VARCHAR(100),
    rol VARCHAR(20) DEFAULT 'empleado', -- 'admin', 'empleado', 'master'
    activo BOOLEAN DEFAULT 1,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- TABLA: Disciplina
CREATE TABLE IF NOT EXISTS Disciplina (
    id_disciplina INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre VARCHAR(100) NOT NULL,
    horario VARCHAR(100),
    capacidad_maxima INTEGER,
    nivel VARCHAR(50),
    id_empleado INTEGER,
    activo BOOLEAN DEFAULT 1,
    FOREIGN KEY (id_empleado) REFERENCES Empleado(id_empleado)
);

-- TABLA: Membresia
CREATE TABLE IF NOT EXISTS Membresia (
    id_membresia INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre VARCHAR(100) NOT NULL,
    precio DECIMAL(10,2) NOT NULL,
    tipo VARCHAR(50) NOT NULL, -- 'mensual', 'anual'
    duracion INTEGER NOT NULL, -- días
    id_disciplina INTEGER,
    activo BOOLEAN DEFAULT 1,
    FOREIGN KEY (id_disciplina) REFERENCES Disciplina(id_disciplina)
);

-- TABLA: Cliente
CREATE TABLE IF NOT EXISTS Cliente (
    id_cliente INTEGER PRIMARY KEY AUTOINCREMENT,
    nombre VARCHAR(100) NOT NULL,
    apellidoP VARCHAR(100) NOT NULL,
    apellidoM VARCHAR(100),
    edad INTEGER,
    telefono VARCHAR(15),
    correo_electronico VARCHAR(100),
    notas TEXT,
    fecha_registro DATETIME DEFAULT CURRENT_TIMESTAMP,
    id_membresia INTEGER,
    id_empleado INTEGER,
    uid_tarjeta VARCHAR(50) UNIQUE, -- UID de la tarjeta RFID
    estado VARCHAR(20) DEFAULT 'activo', -- 'activo', 'suspendido', 'vencido'
    FOREIGN KEY (id_membresia) REFERENCES Membresia(id_membresia),
    FOREIGN KEY (id_empleado) REFERENCES Empleado(id_empleado)
);

-- TABLA: Historial_pago
CREATE TABLE IF NOT EXISTS Historial_pago (
    id_pago INTEGER PRIMARY KEY AUTOINCREMENT,
    id_cliente INTEGER NOT NULL,
    id_membresia INTEGER NOT NULL,
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NOT NULL,
    estado VARCHAR(20) DEFAULT 'pendiente', -- 'pagado', 'pendiente', 'vencido'
    monto_pagado DECIMAL(10,2) NOT NULL,
    fecha_pago DATETIME DEFAULT CURRENT_TIMESTAMP,
    id_empleado_registro INTEGER,
    notas TEXT,
    FOREIGN KEY (id_cliente) REFERENCES Cliente(id_cliente),
    FOREIGN KEY (id_membresia) REFERENCES Membresia(id_membresia),
    FOREIGN KEY (id_empleado_registro) REFERENCES Empleado(id_empleado)
);

-- TABLA: Asistencia
CREATE TABLE IF NOT EXISTS Asistencia (
    id_asistencia INTEGER PRIMARY KEY AUTOINCREMENT,
    id_cliente INTEGER NOT NULL,
    id_membresia INTEGER NOT NULL,
    id_disciplina INTEGER NOT NULL,
    fecha_hora DATETIME DEFAULT CURRENT_TIMESTAMP,
    alerta_mostrada VARCHAR(100), -- 'ninguna', 'proximo_vencimiento', 'pago_vencido'
    FOREIGN KEY (id_cliente) REFERENCES Cliente(id_cliente),
    FOREIGN KEY (id_membresia) REFERENCES Membresia(id_membresia),
    FOREIGN KEY (id_disciplina) REFERENCES Disciplina(id_disciplina)
);

-- TABLA: Notificaciones (para el sistema de alertas)
CREATE TABLE IF NOT EXISTS Notificaciones (
    id_notificacion INTEGER PRIMARY KEY AUTOINCREMENT,
    id_cliente INTEGER NOT NULL,
    tipo VARCHAR(50) NOT NULL, -- 'proximo_vencimiento', 'pago_vencido', 'suspension'
    mensaje TEXT NOT NULL,
    fecha_creacion DATETIME DEFAULT CURRENT_TIMESTAMP,
    mostrada BOOLEAN DEFAULT 0,
    FOREIGN KEY (id_cliente) REFERENCES Cliente(id_cliente)
);

-- ============================================
-- DATOS INICIALES
-- ============================================

-- Insertar usuario MASTER (llave maestra)
INSERT INTO Empleado (usuario, contrasena, nombre, apellidoP, rol) 
VALUES ('admin', 'admin', 'Administrador', 'Master', 'master');

-- Insertar disciplinas
INSERT INTO Disciplina (nombre, horario, capacidad_maxima, nivel) VALUES
('CrossFit', 'Lunes a Viernes 6:00-8:00', 20, 'Todos'),
('Artes Marciales', 'Lunes y Miércoles 18:00-20:00', 15, 'Intermedio'),
('Box', 'Martes y Jueves 17:00-19:00', 15, 'Principiante'),
('Lima Lama / Jiu Jitsu', 'Sábado 9:00-12:00', 12, 'Avanzado');

-- Insertar membresías
INSERT INTO Membresia (nombre, precio, tipo, duracion, id_disciplina) VALUES
('CrossFit Mensual', 300.00, 'mensual', 30, 1),
('CrossFit Anual', 3000.00, 'anual', 365, 1),
('Artes Marciales Mensual', 300.00, 'mensual', 30, 2),
('Artes Marciales Anual', 3000.00, 'anual', 365, 2),
('Box Mensual', 300.00, 'mensual', 30, 3),
('Lima Lama Mensual', 300.00, 'mensual', 30, 4);

-- ============================================
-- ÍNDICES PARA OPTIMIZACIÓN
-- ============================================

CREATE INDEX idx_cliente_uid ON Cliente(uid_tarjeta);
CREATE INDEX idx_asistencia_fecha ON Asistencia(fecha_hora);
CREATE INDEX idx_historial_pago_fecha ON Historial_pago(fecha_inicio, fecha_fin);
CREATE INDEX idx_notificaciones_cliente ON Notificaciones(id_cliente, mostrada);
