const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema({
  orderId: String,
  paymentId: String,
  status: String,
  timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Transaction", transactionSchema);