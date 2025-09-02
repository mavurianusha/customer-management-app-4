// server/dbInit.js
const sqlite3 = require("sqlite3").verbose();
const path = require("path");

const DBSOURCE = path.join(__dirname, "database.db");

const db = new sqlite3.Database(DBSOURCE, (err) => {
  if (err) {
    console.error("Failed to connect to DB:", err.message);
    throw err;
  }
  console.log("✅ Connected to SQLite database:", DBSOURCE);
});

// Helpers that return promises (so controllers/models can use async/await)
const run = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.run(sql, params, function (err) {
      if (err) reject(err);
      else resolve({ lastID: this.lastID, changes: this.changes });
    });
  });

const get = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });

const all = (sql, params = []) =>
  new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });

// Enable foreign keys and create tables if they do not exist
(async () => {
  try {
    await run("PRAGMA foreign_keys = ON");

    await run(`
      CREATE TABLE IF NOT EXISTS customers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        first_name TEXT NOT NULL,
        last_name TEXT NOT NULL,
        phone_number TEXT NOT NULL UNIQUE
      )
    `);

    await run(`
      CREATE TABLE IF NOT EXISTS addresses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        customer_id INTEGER NOT NULL,
        address_details TEXT NOT NULL,
        city TEXT NOT NULL,
        state TEXT NOT NULL,
        pin_code TEXT NOT NULL,
        FOREIGN KEY(customer_id) REFERENCES customers(id) ON DELETE CASCADE
      )
    `);

    console.log("✅ Tables ensured (customers, addresses).");
  } catch (err) {
    console.error("DB Init error:", err.message);
  }
})();

module.exports = { db, run, get, all };
