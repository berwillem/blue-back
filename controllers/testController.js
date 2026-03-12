const TestEvent = require("../models/TestEvent");

// Record a test event
exports.recordTest = async (req, res) => {
  try {
    const { testType, status, categories } = req.body;

    // ✅ Validate testType
    if (!["metabolic", "personal"].includes(testType)) {
      return res.status(400).json({ error: "Invalid testType" });
    }

    // ✅ Validate status
    if (!["started", "passed"].includes(status)) {
      return res.status(400).json({ error: "Invalid status" });
    }

    // ✅ Only save categories if personal + passed
    const event = await TestEvent.create({
      testType,
      status,
      categories:
        testType === "personal" && status === "passed" ? categories : null,
    });

    res.status(201).json({ message: "Test recorded" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getTestStats = async (req, res) => {
  try {
    const stats = await TestEvent.aggregate([
      {
        $group: {
          _id: {
            testType: "$testType",
            status: "$status",
            month: { $month: "$createdAt" },
            year: { $year: "$createdAt" },
          },
          count: { $sum: 1 },
        },
      },
      {
        $sort: { "_id.year": 1, "_id.month": 1 },
      },
    ]);

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getPersonalCategoryAverages = async (req, res) => {
  try {
    const averages = await TestEvent.aggregate([
      { $match: { testType: "personal", status: "passed" } },
      { $project: { categories: { $objectToArray: "$categories" } } },
      { $unwind: "$categories" },
      {
        $group: {
          _id: "$categories.k",
          averageScore: { $avg: "$categories.v" },
        },
      },
    ]);

    res.json(averages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
