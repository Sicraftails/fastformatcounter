const pool = require('../db');
function numberFormat(numero, digitos) {
  const numeroStr = numero.toString();
  if (numeroStr.length >= digitos) {
    return numeroStr;
  }
  return numeroStr.padStart(digitos, '0');
}

module.exports = async (args) => {
  try {
    const [formatoRows] = await pool.query('SELECT format, digits FROM formato LIMIT 1');
    if (formatoRows.length == 0){
      console.error("ERROR----------------------------")
      console.error("Los datos de la tabla 'format' de tu base de datos está vacía o el formato es incorrecto.")
    }    
    const format = formatoRows[0].format;
    const digits = formatoRows[0].digits;
  
    let [rows] = await pool.query('SELECT * FROM informes WHERE n = ?', [args]);
    let resultado;
    if (rows.length <= 0) {
      resultado = format.replace('?', numberFormat(args, digits));
      await pool.query('INSERT INTO informes (n, informe) VALUES (?, ?)', [args, resultado]);
    } else {
      const last = (rows.length + 1);
      resultado = format.replace('?', numberFormat(args, digits));
      resultado = resultado+" ("+last+")";
      await pool.query('INSERT INTO informes (n, informe) VALUES (?, ?)', [args, resultado]);
    }
  
    const [final] = await pool.query('SELECT * FROM informes WHERE informe = ?', [resultado]);
    if (rows.length <= 0){
      console.log("ADICCIÓN---------------------------")
    } else {
      console.log("DUPLICACIÓN------------------------")
    }
    console.log("Número: "+final[0].n)
    console.log("Informe: "+final[0].informe)
    
  } catch (err) {
    console.error("Error al ejecutar el comando:", err.message);
  }
};  