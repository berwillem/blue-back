const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const statsController = require("./controllers/statsController");
const testController = require("./controllers/testController");
const b2bDetailController = require("./controllers/b2bDetailController");
const joinUsDetailController = require("./controllers/joinUsDetailController");
const app = express();
// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log(err));

/* ===== ROUTES ===== */
app.post("/stats/b2b", statsController.incrementB2B);
app.post("/stats/b2c", statsController.incrementB2C);
app.post("/stats/join", statsController.incrementJoinUs);
app.get("/stats", statsController.getStats);
app.post("/tests", testController.recordTest);
app.get("/tests/stats", testController.getTestStats);
app.get("/tests/personal/averages", testController.getPersonalCategoryAverages);

// Detail submission routes
app.post("/stats/b2b-detail", b2bDetailController.saveB2BDetail);
app.get("/stats/b2b-detail", b2bDetailController.getB2BStats);
app.post("/stats/joinus-detail", joinUsDetailController.saveJoinUsDetail);
app.get("/stats/joinus-detail", joinUsDetailController.getJoinUsStats);

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
