const pool = require('../db');

module.exports = async (args, rl) => {
  console.log("\nMODO CREACIÓN CONTINUA DE INFORMES-");
  console.log('Escribe "exit" en cualquier paso para salir.');

  const crearInforme = () => {
    rl.question("Escribe el número del informe:\n", (numInput) => {
      if (numInput.trim().toLowerCase() === 'exit') {
        console.log("Saliendo del modo creación de informes.\n");
        return rl.prompt();
      }

      const numero = parseInt(numInput);
      if (isNaN(numero) || numero < 1 || numero >= 100000) {
        console.log("\nERROR------------------------------");
        console.log("Número inválido. Debe ser un número entero positivo.\n");
        return crearInforme(); // Reintentar
      }

      rl.question("Escribe la cantidad mínima de dígitos (1 a 10):\n", (digInput) => {
        if (digInput.trim().toLowerCase() === 'exit') {
          console.log("Saliendo del modo creación de informes.\n");
          return rl.prompt();
        }

        const minDigitos = parseInt(digInput);
        if (isNaN(minDigitos) || minDigitos < 1 || minDigitos > 10) {
          console.log("\nERROR------------------------------");
          console.log("Cantidad de dígitos inválida. Debe ser un número entre 1 y 10.\n");
          return crearInforme(); // Reintentar
        }

        rl.question("Escribe el formato del informe (usa el caracter '?' donde va el número):\n", (formato) => {
          if (formato.trim().toLowerCase() === 'exit') {
            console.log("Saliendo del modo creación de informes.\n");
            return rl.prompt();
          }

          if (!formato.includes("?")) {
            console.log("\nERROR------------------------------");
            console.log("El formato debe incluir al menos un '?' para reemplazar con el número.\n");
            return crearInforme(); // Reintentar
          }

          const numeroFormateado = numero.toString().padStart(minDigitos, '0');
          const resultado = formato.replace(/\?/g, numeroFormateado);

          // Guardar en DB
          try {
            pool.prepare('INSERT INTO informes (n, informe, copy) VALUES (?, ?, ?)').run(numero, resultado, 1);
            console.log("\nÉXITO------------------------------");
            console.log(`Informe guardado: ${resultado}\n`);
          } catch (dbErr) {
            console.log("\nERROR------------------------------");
            console.error("Error al guardar en la base de datos:", dbErr.message);
          }

          // Continuar el bucle
          crearInforme();
        });
      });
    });
  };

  crearInforme();
};