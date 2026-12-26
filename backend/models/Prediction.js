
const mongoose = require("mongoose");

const predictionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    matchId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Match",
      required: true
    },

    innings: {
      type: Number,
      required: true,
      enum: [1, 2]
    },

    targetOver: {
      type: Number,
      required: true,
      min: 0
    },

    predictedRuns: {
      type: Number,
      required: true,
      min: 0
    },

    actualRuns: {
      type: Number,
      default: null
    },

    points: {
      type: Number,
      default: 0
    },

    status: {
      type: String,
      enum: ["pending", "completed"],
      default: "pending"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Prediction", predictionSchema);
