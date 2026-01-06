// ============================================
//init.js
// ============================================

import db from "./connection.js";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Inicializar la base de datos
export function initDatabase() {
  try {
    const schemaPath = path.join(__dirname, "../../database/schema.sql");
    const schema = fs.readFileSync(schemaPath, "utf-8");

    // Ejecutar el script SQL
    db.exec(schema);

    console.log("Base de datos inicializada correctamente");
  } catch (error) {
    console.error("Error al inicializar la base de datos:", error);
  }
}

// Verificar si la BD ya existe
export function checkDatabase() {
  try {
    const result = db
      .prepare(
        "SELECT name FROM sqlite_master WHERE type='table' AND name='Cliente'"
      )
      .get();
    return !!result;
  } catch (error) {
    return false;
  }
}
