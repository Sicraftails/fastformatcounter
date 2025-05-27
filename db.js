const sqlite3 = require('sqlite3');
const sql3 = sqlite3.verbose();

const pool = new sql3.Database('./mydata.db', sqlite3.OPEN_READWRITE | sqlite3.OPEN_CREATE, connected);

function connected(err) {
  if (err) {
    console.log(err.message);
    return;
  }
  console.log('Created the DB or SQLite DB does already exist');
}

let sql = `
CREATE TABLE IF NOT EXISTS informes (
  n BIGINT,
  informe VARCHAR(255),
  copy BIGINT
);

CREATE TABLE IF NOT EXISTS formato (
  format VARCHAR(255),
  digits BIGINT
);
`;

pool.exec(sql, (err) => {
  if (err) {
    console.log('Error creating tables:', err.message);
    return;
  }
  console.log('Tables created successfully');
});


module.exports = pool;