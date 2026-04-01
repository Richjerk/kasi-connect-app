const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema({
  name: String,
  phone: String,

  location: {
    type: {
      type: String,
      enum: ["Point"],
      default: "Point"
    },
    coordinates: {
      type: [Number], // [lng, lat]
      required: true
    }
  },

  available: {
    type: Boolean,
    default: true
  },

  activeOrder: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Order",
    default: null
  }
});

// Required for nearest-driver search
driverSchema.index({ location: "2dsphere" });

module.exports = mongoose.model("Driver", driverSchema);