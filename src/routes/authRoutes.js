const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");

router.post("/register", authController.register);
router.post("/login", authController.login);
router.post("/resend-verification", authController.resendVerification);

// Email verification route
router.get("/verify-email/:token", authController.verifyEmail);

module.exports = router;