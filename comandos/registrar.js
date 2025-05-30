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
      console.error("ERROR----------------------------");
      console.error("Los datos de la tabla 'formato' de tu base de datos están vacíos o el formato es incorrecto.");
      return;
    }

    const format = formatoRows[0].format;
    const digits = formatoRows[0].digits;

    const rows = pool.prepare('SELECT * FROM informes ORDER BY n DESC LIMIT 1').all();

    if (rows.length === 0) {
      const resultado = format.replace('?', numberFormat(1, digits));
      pool.prepare('INSERT INTO informes (n, informe, copy) VALUES (?, ?, ?)').run(1, resultado, 1);
    } else {
      const last = rows[0].n + 1;
      const resultado = format.replace('?', numberFormat(last, digits));
      pool.prepare('INSERT INTO informes (n, informe, copy) VALUES (?, ?, ?)').run(last, resultado, 1);
    }

    const final = pool.prepare('SELECT * FROM informes ORDER BY n DESC, copy DESC LIMIT 1').all();

    console.log("ADICCIÓN---------------------------");
    console.log("Número: " + final[0].n);
    console.log("Informe: " + final[0].informe);

  } catch (err) {
    console.error("Error al ejecutar el comando:", err.message);
  }
};
