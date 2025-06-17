const pool = require('../db');
function numberFormat(numero, digitos) {
  const numeroStr = numero.toString();
  if (numeroStr.length >= digitos) {
    return numeroStr;
  }
  return numeroStr.padStart(digitos, '0');
}

module.exports = () => {
  try {
    const formatoRows = pool.prepare('SELECT format, digits FROM formato LIMIT 1').all();
    if (formatoRows.length === 0) {
      console.error("\nERROR----------------------------");
      console.error("Los datos de la tabla 'format' de tu base de datos está vacía o el formato es incorrecto.");
      return;
    }

    const format = formatoRows[0].format;
    const digits = formatoRows[0].digits;

    const rows = pool.prepare('SELECT * FROM informes WHERE n = (SELECT n FROM informes ORDER BY n DESC LIMIT 1);').all();
    let resultado;

    if (rows.length === 0) {
      console.error("\nERROR----------------------------");
      console.error("La tabla de informes está vacía, no hay datos por duplicar.");
      return;
    } else {
      let args = rows[0].n
      const last = rows.length + 1;
      resultado = format.replace('?', numberFormat(args, digits));
      resultado = resultado + " (" + last + ")";
      pool.prepare('INSERT INTO informes (n, informe, copy) VALUES (?, ?, ?)').run(args, resultado, last);
    }

    const final = pool.prepare('SELECT * FROM informes WHERE informe = ?').get(resultado);

    console.log("\nDUPLICACIÓN------------------------");
    console.log("Número: " + final.n);
    console.log("Informe: " + final.informe);

  } catch (err) {
    console.error("Error al ejecutar el comando:", err.message);
  }
};
