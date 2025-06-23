const pool = require('../db');

module.exports = async (args, rl) => {
  try {
    console.log("\nCREACIÓN DE INFORME-----------------");

    rl.question("Escribe el número del informe:\n", (numInput) => {
      const numero = parseInt(numInput);
      if (isNaN(numero) || numero < 1 || numero >= 100000) {
        console.log("\nERROR------------------------------");
        console.log("Número inválido. Debe ser un número entero positivo.\nOperación cancelada.");
        return rl.prompt();
      }

      rl.question("Escribe la cantidad mínima de dígitos (1 a 10):\n", (digInput) => {
        const minDigitos = parseInt(digInput);
        if (isNaN(minDigitos) || minDigitos < 1 || minDigitos > 10) {
          console.log("\nERROR------------------------------");
          console.log("Cantidad de dígitos inválida. Debe ser un número entre 1 y 10.");
          return rl.prompt();
        }

        rl.question("Escribe el formato del informe (usa el caracter '?' donde va el número):\n", (formato) => {
            if (!formato.includes("?")) {
            console.log("\nERROR------------------------------");
            console.log("El formato debe incluir al menos un '?' para reemplazar con el número.\nOperación cancelada.");
            return rl.prompt();
            }
  
        const numeroFormateado = numero.toString().padStart(minDigitos, '0');
        const resultado = formato.replace(/\?/g, numeroFormateado);

        pool.prepare('INSERT INTO informes (n, informe, copy) VALUES (?, ?, ?)').run(numero, resultado, 1);

        console.log("\nÉXITO------------------------------");
        console.log(`Informe guardado: ${resultado}`);
        rl.prompt();
      });
     });
    });

  } catch (err) {
    console.error("Error al ejecutar el comando:", err.message);
  }
};