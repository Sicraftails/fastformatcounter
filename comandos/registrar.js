const pool = require('../db');
function numberFormat(numero, digitos) {
  const numeroStr = numero.toString();
  if (numeroStr.length >= digitos) {
    return numeroStr;
  }
  return numeroStr.padStart(digitos, '0');
}

module.exports = async () => {
  try {
    const [formatoRows] = await pool.query('SELECT format, digits FROM formato LIMIT 1');
    if (formatoRows.length == 0){
      console.error("ERROR----------------------------")
      console.error("Los datos de la tabla 'format' de tu base de datos está vacía o el formato es incorrecto.")
    }    
    const format = formatoRows[0].format;
    const digits = formatoRows[0].digits;
  
    let [rows] = await pool.query('SELECT * FROM informes ORDER BY n DESC LIMIT 1');
    if (rows.length == 0) {
      let resultado = format.replace('?', numberFormat(1, digits));
      await pool.query('INSERT INTO informes (n, informe) VALUES (1, ?)', [resultado]);
    } else {
      const last = (rows[0].n + 1);
      let resultado = format.replace('?', numberFormat(last, digits));
      await pool.query('INSERT INTO informes (n, informe) VALUES (?, ?)', [last, resultado]);
    }
  
    const [final] = await pool.query('SELECT * FROM informes ORDER BY n DESC LIMIT 1');
    console.log("ADICCIÓN---------------------------")
    console.log("Número: "+final[0].n)
    console.log("Informe: "+final[0].informe)
    
  } catch (err) {
    console.error("Error al ejecutar el comando:", err.message);
  }
};  