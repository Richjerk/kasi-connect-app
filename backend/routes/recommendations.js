const express = require("express");
const router = express.Router();
const Business = require("../models/Business");

// Recommend nearby spaza shops / food
router.get("/", async (req, res) => {
  try {
    const { lat, lng, type } = req.query;

const nearby = await Business.find({
  verified: true,
  "location.lat": { $gte: parseFloat(lat) - 0.01, $lte: parseFloat(lat) + 0.01 },
  "location.lng": { $gte: parseFloat(lng) - 0.01, $lte: parseFloat(lng) + 0.01 }
});
    if (!lat || !lng) return res.status(400).json({ error: "Location required" });

    // Simple radius filter (approx)
    const nearby = await Business.find({
      type: type || { $exists: true },
      "location.lat": { $gte: parseFloat(lat) - 0.01, $lte: parseFloat(lat) + 0.01 },
      "location.lng": { $gte: parseFloat(lng) - 0.01, $lte: parseFloat(lng) + 0.01 }
    }).limit(10);

    // Optional: could use AI scoring here (e.g., popularity, food type)
    res.json(nearby);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;