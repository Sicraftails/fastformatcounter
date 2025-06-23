const Database = require('better-sqlite3');

const pool = new Database('./mydata.db');

// Crear las tablas si no existen
pool.exec(`
  CREATE TABLE IF NOT EXISTS informes (
    ord INTEGER PRIMARY KEY AUTOINCREMENT,
    n INTEGER,
    informe TEXT,
    copy INTEGER
  );

  CREATE TABLE IF NOT EXISTS formato (
    format TEXT,
    digits INTEGER
  );
`);

module.exports = pool;