const express = require("express");
const LiveSession = require("../models/LiveSession");

const router = express.Router();

router.post("/start", async (req, res) => {
  const live = await LiveSession.create(req.body);
  res.json(live);
});

router.get("/", async (req, res) => {
  const sessions = await LiveSession.find();
  res.json(sessions);
});

module.exports = router;