const fs = require('fs');
const os = require('os');
const path = require('path');
const pool = require('../db');

module.exports = () => {
  try {
    const final = pool.prepare('SELECT * FROM informes ORDER BY n ASC, copy ASC').all();
    if (final.length === 0) {
      console.error("\nERROR----------------------------");
      console.error("No hay filas por seleccionar.");
      return;
    }

    const escritorio = path.join(os.homedir(), 'Desktop', 'informes_export.csv');
    const contenido = final.map(row => `"${(row.informe || '').replace(/"/g, '""')}"`).join('\n');
    const contenidoConBOM = '\uFEFF' + contenido;

    fs.writeFileSync(escritorio, contenidoConBOM, 'utf8');
    console.log("\nSUCCESS----------------------------");
    console.log("Archivo exportado en el escritorio:", escritorio);
  } catch (err) {
    console.error("\nERROR----------------------------");
    console.error("Prueba cerrar el archivo exportado abierto.\nCódigo de error", err.message);
  }
};