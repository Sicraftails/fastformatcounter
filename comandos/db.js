const pool = require('../db');

module.exports = () => {
  try {
    const final = pool.prepare('SELECT * FROM informes ORDER BY n DESC, copy DESC LIMIT 50').all();
    if (final.length === 0) {
      console.error("\nERROR------------------------------");
      console.error("No hay filas por seleccionar.");
      return;
    }

    const ancho = String(final.length).length;
     
    console.log("\nSELECCIÓN--------------------------");
    for (let i = final.length - 1; i >= 0; i--) {
      const numero = String(final.length - i).padStart(ancho, '0');
      console.log(`[${numero}] Informe: ` + final[i].informe);
    }
    console.log('-----------------------------------');

  } catch (err) {
    console.error("Error al ejecutar el comando:", err.message);
  }
};