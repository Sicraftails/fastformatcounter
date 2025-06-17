const pool = require('../db');
const readlineSync = require('readline-sync');

module.exports = async (args, rl) => {
  try {
    console.log("\nSELECCIÓN--------------------------");
    console.log("¿Qué desea editar?");
    rl.question('Escribe "1" para editar el formato del informe.\nEscribe "2" para modificar la cantidad de dígitos de los números.\n', (answer) => {
      if (answer === "1") {
        // OPCIÓN 1: Editar formato
        const result = pool.prepare('SELECT format FROM formato LIMIT 1').get();

        let actual = result ? result.format : "";
        console.log("\nEDICIÓN----------------------------");
        console.log(`Formato actual: ${actual}`);
        console.log(`Usa el caracter "?" donde se vayan a posicionar los números.`);
        rl.question("Nuevo formato (deja vacío para cancelar):\n", (nuevoFormato) => {
          if (nuevoFormato === "") {
            console.log("Edición cancelada.");
          } else {
            if (result) {
              pool.prepare('UPDATE formato SET format = ?').run(nuevoFormato);
            } else {
              pool.prepare('INSERT INTO formato (format) VALUES (?)').run(nuevoFormato);
            }
            console.log("Formato actualizado correctamente.");
          }
          rl.prompt();
        });

      } else if (answer === "2") {
        // OPCIÓN 2: Editar cantidad de dígitos
        const result = pool.prepare('SELECT digits FROM formato LIMIT 1').get();

        console.log("\nEDICIÓN----------------------------");
        if (result && typeof result.digits === "number") {
          console.log(`Dígitos actuales: ${result.digits}`);
        }

        rl.question("Nuevo número de dígitos (solo enteros positivos):\n", (input) => {
          const nuevoDigito = parseInt(input);
          if (isNaN(nuevoDigito) || nuevoDigito < 1 || nuevoDigito > 10) {
            console.log("\nERROR------------------------------");
            console.log("Operación cancelada. Solo se aceptan números enteros positivos entre 1 y 10.");
          } else {
            if (result) {
              pool.prepare('UPDATE formato SET digits = ?').run(nuevoDigito);
            } else {
              pool.prepare('INSERT INTO formato (digits) VALUES (?)').run(nuevoDigito);
            }
            console.log("Cantidad de dígitos actualizada correctamente.");
          }
          rl.prompt();
        });

      } else {
        console.log("Entrada no válida. Operación cancelada.");
        rl.prompt();
      }
    });
  } catch (err) {
    console.error("Error al ejecutar el comando:", err.message);
  }
};
