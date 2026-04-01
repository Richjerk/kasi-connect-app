const express = require("express");
const router = express.Router();
const MenuItem = require("../models/MenuItem");

// Get menu for a business
router.get("/:businessId", async (req, res) => {
  try {
    const items = await MenuItem.find({
      business: req.params.businessId,
      available: true
    });

    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add menu item (for business owner)
router.post("/", async (req, res) => {
  try {
    const item = new MenuItem(req.body);
    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;