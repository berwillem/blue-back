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
app.use(
  cors({
    origin: ["http://localhost:3000", "http://localhost:5173", "http://localhost:5000","https://blu-path.com"],
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true,
  })
);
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

// Global error handler (évite que CORS headers sautent en cas de crash)
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Internal server error" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});