const express = require("express");
const router = express.Router();
const Business = require("../models/Business");

// Register new business
router.post("/register", async (req, res) => {
  try {
    const { name, type, address, phone, ownerName, lat, lng } = req.body;

    const business = new Business({
      name,
      type,
      address,
      phone,
      ownerName,
      location: { lat, lng },
      verified: false // requires approval
    });

    await business.save();

    res.json({
      message: "Business submitted for approval",
      business
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Admin: approve business
router.post("/approve/:id", async (req, res) => {
  try {
    const business = await Business.findByIdAndUpdate(
      req.params.id,
      { verified: true },
      { new: true }
    );

    res.json(business);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;