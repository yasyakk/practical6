const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./energy.db', (err) => {
  if (err) {
    console.error('DB error:', err.message);
  } else {
    console.log('SQLite connected');
  }
});
db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT UNIQUE,
      password TEXT,
      name TEXT,
      role TEXT
    )
  `);
});
module.exports = db;