const express = require("express");
const router = express.Router();

const db = require("../db");

router.post("/", (req, res) => {
  const { source_id, target_id } = req.body;

  db.query(
    "SELECT * FROM connections WHERE target_id = ?",
    [target_id],
    (err, results) => {
      if (err) {
        res.status(500).json(err);
        return;
      }

      if (results.length > 0) {
        res.status(400).json({
          message: "Node already has a parent",
        });
        return;
      }

      db.query(
        `
        INSERT INTO connections
        (source_id, target_id)
        VALUES (?, ?)
        `,
        [source_id, target_id],
        (err, result) => {
          if (err) {
            res.status(500).json(err);
            return;
          }

          res.json({
            id: result.insertId,
          });
        }
      );
    }
  );
});

router.get("/", (req, res) => {
  db.query(
    "SELECT * FROM connections",
    (err, results) => {
      if (err) {
        res.status(500).json(err);
        return;
      }

      res.json(results);
    }
  );
});

module.exports = router;