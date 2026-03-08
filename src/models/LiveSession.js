const mongoose = require("mongoose");

const liveSessionSchema = new mongoose.Schema({
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: "Vendor" },
  title: String,
  startTime: Date,
  endTime: Date,
  viewers: Number
});

module.exports = mongoose.model("LiveSession", liveSessionSchema);