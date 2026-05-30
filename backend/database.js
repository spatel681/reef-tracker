const Database = require("better-sqlite3");
const path = require("path");

const db = new Database(path.join(__dirname, "reef-tracker.db"));

// Create tables if they don't exist
db.exec(`
CREATE TABLE IF NOT EXISTS readings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    parameter TEXT NOT NULL,
    value REAL NOT NULL,
    unit TEXT NOT NULL,
    notes TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    );
`);

module.exports = db;
