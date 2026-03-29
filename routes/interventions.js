const express = require("express");
const router = express.Router();
const db = require("../db");

// ADD intervention
router.post("/", (req, res) => {
  const { panne_id, report } = req.body;

  db.query(
    "INSERT INTO interventions (panne_id, report) VALUES (?, ?)",
    [panne_id, report],
    (err, result) => {
      if (err) return res.json(err);
      res.json("Intervention added");
    }
  );
});

// GET interventions
router.get("/", (req, res) => {
  db.query("SELECT * FROM interventions", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  });
});

module.exports = router;