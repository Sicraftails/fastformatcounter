const readline = require('readline');
const pool = require('./db');
const config = require('./config.json')

// Importar comandos
const registrar = require('./comandos/registrar');
const setnumber = require('./comandos/setnumber');
const change = require('./comandos/change');
const conf = require('./comandos/conf');
const d = require('./comandos/d');
const db = require('./comandos/db');
const dd = require('./comandos/dd');
const del = require('./comandos/del');
const f = require('./comandos/f');
const s = require('./comandos/s');
const help = require('./comandos/help');

const comandos = {
  registrar,
  setnumber,
};

const extracomandos = {
  change, // Cambiar formato del nombre de informe
  conf, // Configurar cantidad de digitos del numero
  d, // Borrar linea anterior
  dd, // Duplicar el ultimo titulo del informe
  db, // Revisar la base de datos limite 50
  del, // Borrar toda la tabla
  f, // Alternar entre poner o no la etiqueta de falta de documento
  s, // Visualizar la ultima fila escrita
  help, // Abre explicacion de comandos
}

let busy = false;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '',
});

console.log("Comandos disponibles: change, config, d, dd, db, del, f, help");
rl.prompt();

rl.on('line', async (line) => {
  if (busy) {
    console.log("COOLDOWN---------------------------")
    console.log('Espera a que termine el comando anterior…');
    rl.prompt();
    return;
  }
  busy = true;

  const partes = line.trim().split(' ');
  const comando = partes[0].toLowerCase();
  const args = partes.slice(0);
  
  try {

  if (comando === '') {
    await comandos.registrar();
  } else if (!isNaN(parseInt(comando)) && isFinite(comando)) {
    await comandos.setnumber(args);
  } else if (extracomandos[comando]) {
    await extracomandos[comando](args);
  } else {
    console.log("Comando no reconocido. Escribe 'help' para ver la lista de comandos.");
  }

  } catch (err) {
  console.error('Error ejecutando el comando:', err.message);
  } finally {
    busy = false;
    rl.prompt();
  }
}).on('close', () => {
  console.log("¡Hasta luego!");
  process.exit(0);
});
