const mongoose = require("mongoose");

const testEventSchema = new mongoose.Schema({
  testType: {
    type: String,
    enum: ["metabolic", "personal"],
    required: true,
  },

  status: {
    type: String,
    enum: ["started", "passed"],
    required: true,
  },

  categories: {
    type: Map,
    of: Number,
    default: null,
  },

  createdAt: {
    type: Date,
    default: Date.now,
  },
});

testEventSchema.index({ testType: 1, status: 1 });
testEventSchema.index({ createdAt: -1 });

module.exports = mongoose.model("TestEvent", testEventSchema);
