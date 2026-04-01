const express = require("express");
const router = express.Router();

// Temporary sample data
let businesses = [
  { name: "Mama Thandi Spaza", type: "Grocery", lat: -26.322, lng: 27.865 },
  { name: "Kasi Kota Palace", type: "Food", lat: -26.323, lng: 27.866 },
];

// Get all businesses
router.get("/", (req, res) => {
  res.json(businesses);
});

module.exports = router;