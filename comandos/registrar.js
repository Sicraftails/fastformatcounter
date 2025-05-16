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
  
    let [rows] = await pool.query('SELECT * FROM informes');
    if (rows.length == 0) {
      let resultado = format.replace('?', numberFormat(1, digits));
      await pool.query('INSERT INTO informes VALUES (1, ?)', [resultado]);
    } else {
      console.log('lo q siga')
    }

  } catch (err) {
    console.error("Error al insertar en la base de datos:", err.message);
  }
}; 