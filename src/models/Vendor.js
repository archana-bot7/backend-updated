const mongoose = require("mongoose");

const vendorSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  brandName: String,
  description: String,
  verified: { type: Boolean, default: false }
});

module.exports = mongoose.model("Vendor", vendorSchema);