
const Prediction = require("../models/Prediction");
const Match = require("../models/Match");
const Ball = require("../models/Ball");
const User = require("../models/User");

// Submit a prediction
const createPrediction = async (req, res) => {
  try {
    const { matchId, targetOver, predictedRuns } = req.body;

    if (!matchId || targetOver === undefined || predictedRuns === undefined) {
      return res.status(400).json({
        message: "Please provide matchId, targetOver and predictedRuns"
      });
    }

    if (
      !Number.isInteger(targetOver) ||
      targetOver < 0 ||
      !Number.isInteger(predictedRuns) ||
      predictedRuns < 0
    ) {
      return res.status(400).json({
        message: "Invalid over or predicted runs"
      });
    }

    const match = await Match.findById(matchId);

    if (!match) {
      return res.status(404).json({
        message: "Match not found"
      });
    }

    if (match.status !== "live") {
      return res.status(400).json({
        message: "Predictions are available only for live matches"
      });
    }

    const currentInnings = match.currentInnings || 1;

    // Find the latest delivery in the current innings
    const latestBall = await Ball.findOne({
      matchId: match._id,
      innings: currentInnings
    }).sort({ over: -1, ball: -1 });

    // Determine the next upcoming over
    const nextOver = latestBall ? latestBall.over + 1 : 0;

    if (targetOver !== nextOver) {
      return res.status(400).json({
        message: `You can predict only for the next over: ${nextOver}`
      });
    }

    // Check whether the target over has already started
    const overStarted = await Ball.findOne({
      matchId: match._id,
      innings: currentInnings,
      over: targetOver
    });

    if (overStarted) {
      return res.status(400).json({
        message: "Predictions are closed because this over has started"
      });
    }

    // Check duplicate prediction for this innings and over
    const existingPrediction = await Prediction.findOne({
      userId: req.user.id,
      matchId,
      innings: currentInnings,
      targetOver
    });

    if (existingPrediction) {
      return res.status(400).json({
        message: "You have already predicted for this over"
      });
    }

    // Save prediction with innings number
    const prediction = await Prediction.create({
      userId: req.user.id,
      matchId,
      innings: currentInnings,
      targetOver,
      predictedRuns
    });

    res.status(201).json({
      message: "Prediction submitted successfully",
      prediction
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to submit prediction",
      error: error.message
    });
  }
};

// Get match leaderboard
const getLeaderboard = async (req, res) => {
  try {
    const { matchId } = req.params;

    const match = await Match.findById(matchId);

    if (!match) {
      return res.status(404).json({
        message: "Match not found"
      });
    }

    const leaderboard = await Prediction.aggregate([
      {
        $match: {
          matchId: match._id,
          status: "completed"
        }
      },
      {
        $group: {
          _id: "$userId",
          totalPoints: { $sum: "$points" },
          totalPredictions: { $sum: 1 }
        }
      },
      {
        $sort: { totalPoints: -1 }
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user"
        }
      },
      {
        $unwind: "$user"
      },
      {
        $project: {
          _id: 0,
          name: "$user.name",
          totalPoints: 1,
          totalPredictions: 1
        }
      }
    ]);

    res.status(200).json({
      message: "Leaderboard fetched successfully",
      leaderboard
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch leaderboard",
      error: error.message
    });
  }
};

module.exports = {
  createPrediction,
  getLeaderboard
};
