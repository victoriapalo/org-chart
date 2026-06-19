const express = require("express");
const router = express.Router();

const db = require("../db");

// GET POSITIONS
router.get("/", (req, res) => {
  db.query(
    "SELECT * FROM node_positions",
    (err, results) => {
      if (err) {
        res.status(500).json(err);
        return;
      }

      res.json(results);
    }
  );
});

router.put("/", (req, res) => {
  const { team_id, x, y } = req.body;

  db.query(
    `
    INSERT INTO node_positions
    (team_id, x, y)
    VALUES (?, ?, ?)
    ON DUPLICATE KEY UPDATE
      x = VALUES(x),
      y = VALUES(y)
    `,
    [team_id, x, y],
    (err) => {
      if (err) {
        res.status(500).json(err);
        return;
      }

      res.json({
        message: "Position Updated",
      });
    }
  );
});

module.exports = router;