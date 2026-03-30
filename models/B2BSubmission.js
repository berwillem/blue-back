const mongoose = require("mongoose");

const b2bSubmissionSchema = new mongoose.Schema({
  industry: { type: String, default: "unknown" },
  companySize: { type: String, default: "unknown" },
  servicesInterest: { type: [String], default: [] },
  createdAt: { type: Date, default: Date.now },
});

b2bSubmissionSchema.index({ createdAt: -1 });

module.exports = mongoose.model("B2BSubmission", b2bSubmissionSchema);
