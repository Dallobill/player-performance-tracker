const express = require("express");
const router = express.Router();
const db = require("../db");

// Add performance record
router.post("/", (req, res) => {
    const { playerId, date, points, assists, rebounds, notes } = req.body;
    if (!playerId || !date) return res.status(400).json({ error: "playerId and date required" });

    const stmt = db.prepare(`
        INSERT INTO performance (playerId, date, points, assists, rebounds, notes)
        VALUES (?, ?, ?, ?, ?, ?)
    `);
    const result = stmt.run(playerId, date, points || 0, assists || 0, rebounds || 0, notes || null);

    res.json({ id: result.lastID, playerId, date, points, assists, rebounds, notes });
});

// Get all performance records
router.get("/", (req, res) => {
    const rows = db.prepare(`
        SELECT p.name AS player, pf.*
        FROM performance pf
        JOIN players p ON pf.playerId = p.id
    `).all();
    res.json(rows);
});

module.exports = router;
