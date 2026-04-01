const express = require("express");
const router = express.Router();

let drivers = [];

router.post("/update", (req, res) => {
  const { id, lat, lng } = req.body;

  drivers[id] = { lat, lng };

  res.json({ status: "updated" });
});

router.get("/:id", (req, res) => {
  res.json(drivers[req.params.id]);
});

module.exports = router;