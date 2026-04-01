const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  business: String,

  items: [
    {
      menuItem: String,
      name: String,
      price: Number,
      quantity: Number
    }
  ],

  totalPrice: Number,

  customerLocation: {
    lat: Number,
    lng: Number
  },

  customerPhone: String,

  driver: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Driver",
    default: null
  },

  status: {
    type: String,
    default: "pending"
  }

}, { timestamps: true });

module.exports = mongoose.model("Order", orderSchema);