const mongoose = require("mongoose");

const statsSchema = new mongoose.Schema({
  b2bSubmissions: { type: Number, default: 0 },
  b2cSubmissions: { type: Number, default: 0 },
  joinUsSubmissions: { type: Number, default: 0 },
});

module.exports = mongoose.model("Stats", statsSchema);
