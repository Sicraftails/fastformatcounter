// index.js
const readline = require('readline');
const pool = require('./db'); // Por si lo necesitas luego

// Importar comandos desde carpeta
const saludar = require('./comandos/saludar');
const fecha = require('./comandos/fecha');
const chiste = require('./comandos/chiste');

const comandos = {
  saludar,
  fecha,
  chiste,
};

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: '> ',
});

console.log("Comandos disponibles: saludar, fecha, chiste");
rl.prompt();

rl.on('line', async (line) => {
  const comando = line.trim().toLowerCase();

  if (comandos[comando]) {
    comandos[comando]();
  } else {
    console.log("❌ Comando no reconocido. Usa: saludar, fecha, chiste.");
  }

  rl.prompt();
}).on('close', () => {
  console.log("👋 ¡Hasta luego!");
  process.exit(0);
});
