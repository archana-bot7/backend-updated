const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");
const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");
const vendorRoutes = require("./routes/vendorRoutes");
const liveRoutes = require("./routes/liveRoutes");
const paymentRoutes = require("./routes/paymentRoutes");

const app = express();

/* -------------------- CORS CONFIGURATION -------------------- */
app.use(
  cors({
    origin: "http://localhost:8081",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);

/* -------------------- MIDDLEWARE -------------------- */
app.use(express.json());

/* -------------------- TEST ROUTE -------------------- */
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend Connected Successfully" });
});

/* -------------------- API ROUTES -------------------- */
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/vendors", vendorRoutes);
app.use("/api/live", liveRoutes);
app.use("/api/payments", paymentRoutes);

/* -------------------- DEFAULT ROUTE -------------------- */
app.get("/", (req, res) => {
  res.send("server is running...");
});

/* ---------------- 404 ROUTE ---------------- */
app.use((req, res) => {
  res.status(404).json({
    message: "API route not found",
  });
});

/* ---------------- ERROR HANDLER ---------------- */
app.use((err, req, res, next) => {
  console.error(err.stack);

  res.status(500).json({
    message: "Something went wrong on the server",
  });
});

module.exports = app;