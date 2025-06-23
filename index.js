const readline = require('readline');
const pool = require('./db');

// Importar comandos
const registrar = require('./comandos/registrar');
const setnumber = require('./comandos/setnumber');
const c = require('./comandos/c');
const conf = require('./comandos/conf');
const d = require('./comandos/d');
const db = require('./comandos/db');
const dd = require('./comandos/dd');
const del = require('./comandos/del');
const f = require('./comandos/f');
const manual = require('./comandos/manual');
const s = require('./comandos/s');
const help = require('./comandos/help');
const exp = require('./comandos/exp');
const z = require('./comandos/exp');


const comandos = {
  registrar,
  setnumber,
};

const extracomandos = {
  c, // Especifica numero y formato de informe una sola vez
  conf, // Configurar cantidad de digitos del numero y formato del nombre de informe
  d, // Borrar el titulo de informe de mayor numeración
  dd, // Duplicar el titulo del informe de mayor numeración
  db, // Revisar la base de datos limite 50
  del, // Borrar toda la tabla
  f, // Alternar entre poner o no la etiqueta de falta de documento
  manual, // Modo de creación continua de informes
  s, // Visualizar la ultima fila escrita
  help, // Abre explicacion de comandos
  exp, // Exporta toda la tabla a un archivo CSV
  z, // Elimina último informe escrito
}

let busy = false;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '',
});

console.clear();
console.log("fastformatcounter versión 1.1\n");
console.log("Copyright (C) Sicraft & OPMI-MDAV.");
console.log(`Escriba "help" para ver la lista de comandos.`);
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
    await extracomandos[comando](args, rl);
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
  console.clear();
  process.exit(0);
});