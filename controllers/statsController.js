const Stats = require("../models/Stats");

// Ensure one stats document exists
const getStatsDocument = async () => {
  let stats = await Stats.findOne();
  if (!stats) {
    stats = await Stats.create({});
  }
  return stats;
};

// Increment B2B
exports.incrementB2B = async (req, res) => {
  const stats = await getStatsDocument();
  stats.b2bSubmissions += 1;
  await stats.save();
  res.json({ message: "B2B counted" });
};

// Increment B2C
exports.incrementB2C = async (req, res) => {
  const stats = await getStatsDocument();
  stats.b2cSubmissions += 1;
  await stats.save();
  res.json({ message: "B2C counted" });
};

// Increment Join Us
exports.incrementJoinUs = async (req, res) => {
  const stats = await getStatsDocument();
  stats.joinUsSubmissions += 1;
  await stats.save();
  res.json({ message: "Join Us counted" });
};

// Get all stats
exports.getStats = async (req, res) => {
  const stats = await getStatsDocument();
  res.json(stats);
};
