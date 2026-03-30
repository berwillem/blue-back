const B2BSubmission = require("../models/B2BSubmission");

// Save a detailed B2B submission
exports.saveB2BDetail = async (req, res) => {
  try {
    const { industry, companySize, servicesInterest } = req.body;
    await B2BSubmission.create({ industry, companySize, servicesInterest });
    res.status(201).json({ message: "B2B detail saved" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get aggregated B2B stats
exports.getB2BStats = async (req, res) => {
  try {
    const [byIndustry, bySize, byService] = await Promise.all([
      B2BSubmission.aggregate([
        { $group: { _id: "$industry", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      B2BSubmission.aggregate([
        { $group: { _id: "$companySize", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      B2BSubmission.aggregate([
        { $unwind: "$servicesInterest" },
        { $group: { _id: "$servicesInterest", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
    ]);

    res.json({ byIndustry, bySize, byService });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
