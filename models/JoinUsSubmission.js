const mongoose = require("mongoose");

const joinUsSubmissionSchema = new mongoose.Schema({
  profession: { type: String, default: "unknown" },
  professionalField: { type: String, default: "unknown" },
  yearsOfPractice: { type: String, default: "unknown" },
  credential: { type: String, default: "unknown" },
  createdAt: { type: Date, default: Date.now },
});

joinUsSubmissionSchema.index({ createdAt: -1 });

module.exports = mongoose.model("JoinUsSubmission", joinUsSubmissionSchema);