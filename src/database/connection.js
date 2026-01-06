// ============================================
// connection.js
// ============================================
import Database from "better-sqlite3";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Crear carpeta database si no existe
const dbDir = path.join(__dirname, "../../database");
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir, { recursive: true });
}

// Ruta de la base de datos
const dbPath = path.join(dbDir, "dojosystem.db");

console.log("📂 Ruta de la base de datos:", dbPath);

// Crear conexión
const db = new Database(dbPath, { verbose: console.log });

// Configurar timezone
db.exec(`
  PRAGMA timezone = 'America/Mexico_City';
`);
// Configurar para mejor rendimiento
db.pragma("journal_mode = WAL");

export default db;
