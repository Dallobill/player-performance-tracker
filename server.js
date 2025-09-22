// server.js 
const express = require("express");
const app = express();
const PORT = 5003;

const db = require("./db");
require("./models/init"); // ensure tables exist

// Middleware to parse JSON
app.use(express.json());

// Import routes
const performanceRoutes = require("./routes/performance");
const playersRoutes = require("./routes/players");

// Use routes
app.use("/api/performance", performanceRoutes);
app.use("/api/players", playersRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:{PORT}`);
});
