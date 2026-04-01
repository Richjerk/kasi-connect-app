const mongoose = require("mongoose");

const businessSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ["spaza", "kota", "restaurant", "butchery", "bakery", "drinks"], default: "spaza" },
  description: String,

  location: {
    lat: Number,
    lng: Number
  },
  address: String,

  phone: String,
  ownerName: String,

  // onboarding / moderation
  verified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Business", businessSchema);