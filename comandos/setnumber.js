const pool = require('../db');
function numberFormat(numero, digitos) {
  const numeroStr = numero.toString();
  if (numeroStr.length >= digitos) {
    return numeroStr;
  }
  return numeroStr.padStart(digitos, '0');
}

module.exports = (args) => {
  try {
    const formatoRows = pool.prepare('SELECT format, digits FROM formato LIMIT 1').all();
    if (formatoRows.length === 0) {
      console.error("\nERROR----------------------------");
      console.error("Los datos de la tabla 'format' de tu base de datos está vacía o el formato es incorrecto.");
      return;
    }

    const format = formatoRows[0].format;
    const digits = formatoRows[0].digits;

    const rows = pool.prepare('SELECT * FROM informes WHERE n = ?').all(args);
    let resultado;

    if (rows.length === 0) {
      resultado = format.replace('?', numberFormat(args, digits));
      pool.prepare('INSERT INTO informes (n, informe, copy) VALUES (?, ?, ?)').run(args, resultado, 1);
    } else {
      const last = rows.length + 1;
      resultado = format.replace('?', numberFormat(args, digits));
      resultado = resultado + " (" + last + ")";
      pool.prepare('INSERT INTO informes (n, informe, copy) VALUES (?, ?, ?)').run(args, resultado, last);
    }

    const final = pool.prepare('SELECT * FROM informes WHERE informe = ?').get(resultado);

    if (rows.length === 0) {
      console.log("\nADICCIÓN---------------------------");
    } else {
      console.log("\nDUPLICACIÓN------------------------");
    }
    console.log("Número: " + final.n);
    console.log("Informe: " + final.informe);

  } catch (err) {
    console.error("Error al ejecutar el comando:", err.message);
  }
};
