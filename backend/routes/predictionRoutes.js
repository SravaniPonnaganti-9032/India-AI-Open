
const express = require("express");
const router = express.Router();

const {
  createPrediction,
  getLeaderboard
} = require("../controllers/predictionController");

const { protect } = require("../middleware/authMiddleware");

// Submit a prediction
router.post("/", protect, createPrediction);

// Get match leaderboard
router.get("/leaderboard/:matchId", getLeaderboard);

module.exports = router;
