const express = require("express");
const router = express.Router();
const db = require("../db");

// GET all pannes
router.get("/", (req, res) => {
  db.query("SELECT * FROM pannes", (err, result) => {
    if (err) return res.json(err);
    res.json(result);
  }); 
});

// ADD panne
router.post("/", (req, res) => {
  const { description, status, priority } = req.body;

  db.query(
    "INSERT INTO pannes (description, status, priority) VALUES (?, ?, ?)",
    [description, status, priority],
    (err, result) => {
      if (err) return res.json(err);
      res.json("Panne added");
    }
  );
});
router.put("/assign/:id", (req, res) => {
  const { technicien_id } = req.body;

  db.query(
    "UPDATE pannes SET technicien_id=? WHERE id=?",
    [technicien_id, req.params.id],
    (err, result) => {
      if (err) return res.json(err);
      res.json("Technicien assigned");
    }
  );
});
// UPDATE
router.put("/:id", (req, res) => {
  const { status, priority } = req.body;

  db.query(
    "UPDATE pannes SET status=?, priority=? WHERE id=?",
    [status, priority, req.params.id],
    (err, result) => {
      if (err) return res.json(err);
      res.json("Panne updated");
    }
  );
});

// DELETE
router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM pannes WHERE id=?",
    [req.params.id],
    (err, result) => {
      if (err) return res.json(err);
      res.json("Deleted");
    }
  );
});

module.exports = router;