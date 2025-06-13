const pool = require('../db');

module.exports = async (args, rl) => {
  try {
    const final = pool.prepare('SELECT * FROM informes ORDER BY n DESC, copy DESC LIMIT 1').all();
    if (final.length === 0) {
      console.error("ERROR------------------------------");
      console.error("No hay filas por borrar.");
      return;
    }

    console.warn("ADVERTENCIA------------------------");
    console.warn("Se encontraron informes en la base de datos.");
    rl.question("¿Deseas eliminarlos todos? (1 = Sí / 0 = No):\n", (answer) => {
      if (answer === "1") {
        pool.prepare('DELETE FROM informes').run();
        console.log("");
        console.log("ELIMINACIÓN------------------------");
        console.log("Se eliminaron todos los informes de la tabla.");
      } else if (answer === "0") {
        console.log("Operación cancelada. No se eliminó nada.");
      } else {
        console.log("Entrada no válida. Operación cancelada.");
      }
      rl.prompt();
    });

  } catch (err) {
    console.error("Error al ejecutar el comando:", err.message);
  }
};