// db.js
// Setup SQLite database

const sqlite3 = require("sqlite3").verbose();

// Connect to the database file (will create if does't exist)
const db = new sqlite3.Database("./performance.db", (err) => {
    if (err) {
        console.error("Error opening database:", err.message);
        
    } else {
        console.log("Connected to SQLite database");
    }
});

module.exports = db;