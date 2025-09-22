// models/init.js
const db = require("../db");

// Players table
db.run(`
    CREATE TABLE IF NOT EXISTS players (
        id INTEGER PRIMARY KEY AUTOINCREMENT, 
        name TEXT NOT NULL,
        team TEXT
    )
`);

// Performance table table (links to players)
db.run(`
    CREATE TABLE IF NOT EXISTS performance (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        playerId INTEGER NOT NULL,
        date TEXT NOT NULL,
        points INTEGER DEFAULT 0,
        assists INTEGER DEFAULT 0,
        rebounds INTEGER DEFAULT 0,
        notes TEXT,
        FOREIGN KEY (playerId) REFERENCES players(id)
    )
    `);

    console.log("Database initialized with tables: players, performance");