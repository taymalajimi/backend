const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all materiel
router.get("/", (req, res) => {
  db.query("SELECT * FROM materiel", (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// ADD materiel
router.post("/", (req, res) => {
  const { name, status } = req.body;

  if (!name || !status) {
    return res.status(400).json({ error: "Name and status are required" });
  }

  db.query(
    "INSERT INTO materiel (name, status) VALUES (?, ?)",
    [name, status],
    (err, result) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ message: "Materiel added", id: result.insertId });
    }
  );
});

module.exports = router;