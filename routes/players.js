const express = require("express");
const router = express.Router();
const db = require("../db");

// Add player
router.post("/", (req, res) => {
    const { name, team } = req.body;
    if (!name) return res.status(400).json({ error: "Player name required" });

    const stmt = db.prepare("INSERT INTO players (name, team) VALUES (?, ?)");
    const result = stmt.run(name, team || null);
    res.json({ id: result.lastID, name, team });
});

// Get all players
router.get("/", (req, res) => {
    const rows = db.prepare("SELECT * FROM players").all();
    res.json(rows);
});

module.exports = router;
