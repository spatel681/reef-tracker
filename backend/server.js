const express = require("express");
const cors = require("cors");
require("dotenv").config();
const db = require("./database");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// GET all readings
app.get("/api/parameters", (req, res) => {
  const readings = db
    .prepare("SELECT * FROM readings ORDER BY created_at DESC")
    .all();
  res.json(readings);
});

// POST a new reading
app.post("/api/parameters", (req, res) => {
  const { parameter, value, unit, notes } = req.body;

  if (!parameter || value === undefined || !unit) {
    return res
      .status(400)
      .json({ error: "parameter, value unit are required" });
  }

  const stmt = db.prepare(
    "INSERT INTO readings (parameter, value, unit, notes) VALUES (?, ?, ?, ?)",
  );
  const result = stmt.run(parameter, value, unit, notes || null);

  const newReading = db
    .prepare("SELECT * FROM readings WHERE id = ?")
    .get(result.lastInsertRowid);
  res.status(201).json(newReading);
});

app.listen(PORT, () => {
  console.log(`Reef tracker API running on port ${PORT}`);
});
