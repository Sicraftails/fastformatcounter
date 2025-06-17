const pool = require('../db');

module.exports = () => {
  try {
    const final = pool.prepare('SELECT * FROM informes ORDER BY n DESC, copy DESC LIMIT 1').all();
    if (final.length === 0) {
      console.error("\nERROR----------------------------");
      console.error("No hay filas por editar.");
      return;
    }

    const row = final[0];
    const texto = row.informe;
    const falta = " (FALTA)";
    let nuevoTexto;

    // Verificar si termina con " (FALTA)"
    if (texto.endsWith(falta)) {
      nuevoTexto = texto.slice(0, -falta.length);
    } else {
      nuevoTexto = texto + falta;
    }

    // Actualizar el campo en la base de datos
    pool.prepare('UPDATE informes SET informe = ? WHERE n = ? AND copy = ?').run(nuevoTexto, row.n, row.copy);

    console.log("\nACTUALIZACIÓN----------------------");
    console.log("Informe actualizado: " + nuevoTexto);

  } catch (err) {
    console.error("Error al ejecutar el comando:", err.message);
  }
};
