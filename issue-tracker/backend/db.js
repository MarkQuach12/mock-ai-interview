const { DatabaseSync } = require('node:sqlite');
const path = require('path');

const dbFile = process.env.DB_FILE || path.join(__dirname, 'database.db');
const db = new DatabaseSync(dbFile);

db.exec(`
  CREATE TABLE IF NOT EXISTS issues (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    status TEXT NOT NULL DEFAULT 'OPEN',
    priority INTEGER NOT NULL DEFAULT 3
  )
`);

module.exports = db;
