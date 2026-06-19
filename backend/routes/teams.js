const express = require("express");
const router = express.Router();
const db = require("../db");

// GET ALL TEAMS
router.get("/", (req, res) => {
  db.query(
    "SELECT * FROM teams",
    (err, results) => {
      if (err) {
        res.status(500).send(err);
        return;
      }

      res.json(results);
    }
  );
});

router.post("/", (req, res) => {
  const { name } = req.body;

  db.query(
    "INSERT INTO teams (name) VALUES (?)",
    [name],
    (err, result) => {
      if (err) {
        res.status(500).json(err);
        return;
      }

      const newId = result.insertId;

      db.query(
        `
        INSERT INTO node_positions
        (team_id, x, y)
        VALUES (?, 100, 100)
        `,
        [newId],
        (positionErr) => {
          if (positionErr) {
            res.status(500).json(positionErr);
            return;
          }

          res.json({
            id: newId,
            name,
          });
        }
      );
    }
  );
});

// DELETE TEAM
router.delete("/:id", (req, res) => {
  const teamId = req.params.id;

  db.query(
    "DELETE FROM teams WHERE id = ?",
    [teamId],
    (err) => {
      if (err) {
        res.status(500).json(err);
        return;
      }

      res.json({
        message: "Deleted",
      });
    }
  );
});

router.delete("/:id", (req, res) => {
  db.query(
    "DELETE FROM teams WHERE id = ?",
    [req.params.id],
    (err) => {
      if (err) {
        res.status(500).json(err);
        return;
      }

      res.json({
        message: "Deleted",
      });
    }
  );
});

module.exports = router;
