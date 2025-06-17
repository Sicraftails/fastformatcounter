const pool = require('../db');

module.exports = () => {
  try {
    const final = pool.prepare('SELECT * FROM informes ORDER BY n DESC, copy DESC LIMIT 1').all();
    if (final.length === 0) {
      console.error("\nERROR----------------------------");
      console.error("No hay filas por seleccionar.");
      return;
    }

    console.log("\nSELECCIÓN--------------------------");
    console.log("Número: " + final[0].n);
    console.log("Informe: " + final[0].informe);

  } catch (err) {
    console.error("Error al ejecutar el comando:", err.message);
  }
};