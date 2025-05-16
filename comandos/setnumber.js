const pool = require('../db');

module.exports = async (args) => {
  try {
    await pool.query('INSERT INTO informes VALUES (?, 1)', [args]);
  } catch (err) {
    console.error("Error al insertar en la base de datos:", err.message);
  }
}; 