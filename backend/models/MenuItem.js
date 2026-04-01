const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema({
  name: String,
  price: Number,
  businessId: String
});

module.exports = mongoose.model("MenuItem", menuItemSchema);