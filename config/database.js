const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');
const bcrypt = require('bcrypt');

const DB_PATH = path.join(__dirname, '..', 'database.sqlite');

async function init() {
  const db = await open({
    filename: DB_PATH,
    driver: sqlite3.Database
  });

  await db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL
    );
  `);

  // Seed default admin user if not exists
  const admin = await db.get('SELECT * FROM users WHERE email = ?', ['admin@example.com']);
  if (!admin) {
    const hashed = await bcrypt.hash('password123', 10);
    await db.run('INSERT INTO users (name, email, password) VALUES (?, ?, ?)', ['Administrador', 'admin@example.com', hashed]);
    console.log('✅  Usuário de teste criado: admin@example.com / password123');
  }

  return db;
}

let _db = null;

module.exports = {
  async get(...args) {
    if (!_db) _db = await init();
    return _db.get(...args);
  },
  async run(...args) {
    if (!_db) _db = await init();
    return _db.run(...args);
  },
  async all(...args) {
    if (!_db) _db = await init();
    return _db.all(...args);
  }
};
