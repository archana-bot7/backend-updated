const LiveSession = require("../models/LiveSession");

exports.startLive = async (req, res) => {
  const live = await LiveSession.create(req.body);
  res.json(live);
};

exports.getLiveSessions = async (req, res) => {
  const sessions = await LiveSession.find();
  res.json(sessions);
};