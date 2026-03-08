const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  vendorId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  title: String,
  price: Number,
  description: String,
  image: String,
  stock: Number
});

module.exports = mongoose.model("Product", productSchema);