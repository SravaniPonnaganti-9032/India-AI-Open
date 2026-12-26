const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema(
    {
        teamA: {
            type: String,
            required: true
        },
        teamB: {
            type: String,
            required: true
        },
        teamAScore: {
            type: Number,
            default: 0
        },
        teamAWickets: {
            type: Number,
            default: 0
        },
        teamAOvers: {
            type: String,
            default: "0.0"
        },
        teamBScore: {
            type: Number,
            default: 0
        },
        teamBWickets: {
            type: Number,
            default: 0
        },
        teamBOvers: {
            type: String,
            default: "0.0"
        },
        status: {
            type: String,
            enum: ["upcoming", "live", "completed"],
            default: "upcoming"
        },
        currentInnings: {
            type: Number,
            default: 1
        },
        venue: {
            type: String,
            default: "India"
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Match", matchSchema);
