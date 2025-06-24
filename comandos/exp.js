const fs = require('fs');
const os = require('os');
const path = require('path');
const pool = require('../db');

function guardarArchivo(ruta, datos) {
  try {
    const contenido = datos.map(row => `"${(row.informe || '').replace(/"/g, '""')}"`).join('\n');
    const contenidoConBOM = '\uFEFF' + contenido;

    fs.writeFileSync(ruta, contenidoConBOM, 'utf8');
    console.log("\nSUCCESS--------------------------");
    console.log("Archivo exportado en el escritorio:", ruta);
    console.log("");
  } catch (err) {
    console.error("\nERROR----------------------------");
    console.error("No se pudo guardar el archivo.\nPrueba cerrar el archivo exportado abierto.\nCódigo de error:", err.message);
    console.log("");
  }
}

module.exports = (args, rl) => {
  try {
    const final = pool.prepare('SELECT * FROM informes ORDER BY n ASC, copy ASC').all();
    if (final.length === 0) {
      console.error("\nERROR----------------------------");
      console.error("No hay filas por seleccionar.");
      console.log("");
      return rl ? rl.prompt() : undefined;
    }

    const escritorio = path.join(os.homedir(), 'Desktop', 'informes_export.csv');

    if (fs.existsSync(escritorio)) {
      console.log("\nADVERTENCIA----------------------");
      console.log(`El archivo ya existe: ${escritorio}`);
      rl.question("¿Deseas sobrescribir el archivo? (s = Sí / n = No):\n", (respuesta) => {
        if (respuesta.toLowerCase() !== 's') {
          console.log("Operación cancelada. No se exportó el archivo.\n");
          return rl.prompt();
        }
        guardarArchivo(escritorio, final);
        rl.prompt();
      });
    } else {
      guardarArchivo(escritorio, final);
      if (rl) rl.prompt();
    }

  } catch (err) {
    console.error("\nERROR----------------------------");
    console.error("Prueba cerrar el archivo exportado abierto.\nCódigo de error:", err.message);
    console.log("");
    if (rl) rl.prompt();
  }
};