const pool = require('../db');

module.exports = () => {
  try {
    const final = pool.prepare('SELECT * FROM informes ORDER BY n DESC, copy DESC LIMIT 2').all();
    if (final.length === 0) {
      console.error("\nERROR------------------------------");
      console.error("No hay filas por borrar.");
      return;
    }
    pool.prepare('DELETE FROM informes WHERE informe = ?').run(final[0].informe)
     
    console.log("\nELIMINACIÓN------------------------");
    console.log("Informe eliminado: " + final[0].informe);
    if (final.length != 1) {
    console.log("Último informe: " + final[1].informe); }

  } catch (err) {
    console.error("Error al ejecutar el comando:", err.message);
  }
};