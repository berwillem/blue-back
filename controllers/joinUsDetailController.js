const JoinUsSubmission = require("../models/JoinUsSubmission");

// Save a detailed Join Us submission
exports.saveJoinUsDetail = async (req, res) => {
  try {
    const { profession, yearsOfPractice, credential } = req.body;
    await JoinUsSubmission.create({ profession, yearsOfPractice, credential });
    res.status(201).json({ message: "JoinUs detail saved" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get aggregated Join Us stats
exports.getJoinUsStats = async (req, res) => {
  try {
    const [byProfession, byYears, byCredential] = await Promise.all([
      JoinUsSubmission.aggregate([
        { $group: { _id: "$profession", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      JoinUsSubmission.aggregate([
        { $group: { _id: "$yearsOfPractice", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      JoinUsSubmission.aggregate([
        { $group: { _id: "$credential", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
    ]);

    res.json({ byProfession, byYears, byCredential });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
