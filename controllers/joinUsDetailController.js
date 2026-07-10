const JoinUsSubmission = require("../models/JoinUsSubmission");

// Save a detailed Join Us submission
exports.saveJoinUsDetail = async (req, res) => {
  try {
    const { profession, professionalField, yearsOfPractice, credential } = req.body;
    await JoinUsSubmission.create({ profession, professionalField, yearsOfPractice, credential });
    res.status(201).json({ message: "JoinUs detail saved" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get aggregated Join Us stats
exports.getJoinUsStats = async (req, res) => {
  try {
    const [traffic, byProfessionalField, byYears, byCredential, byMonth] = await Promise.all([
      JoinUsSubmission.countDocuments(),
      JoinUsSubmission.aggregate([
        { $group: { _id: "$professionalField", count: { $sum: 1 } } },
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
      JoinUsSubmission.aggregate([
        {
          $group: {
            _id: {
              month: { $month: "$createdAt" },
              year: { $year: "$createdAt" },
            },
            count: { $sum: 1 },
          },
        },
        { $sort: { "_id.year": 1, "_id.month": 1 } },
      ]),
    ]);

    res.json({ traffic, byProfessionalField, byYears, byCredential, byMonth });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};