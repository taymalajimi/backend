const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req, res) => {
  db.query(
    `SELECT 
      COUNT(*) as total,
      SUM(status='en cours') as en_cours,
      SUM(status='terminée') as terminees
     FROM pannes`,
    (err, result) => {
      if (err) return res.json(err);
      res.json(result[0]);
    }
  );
});

module.exports = router;