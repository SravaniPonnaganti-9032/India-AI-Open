const mongoose = require("mongoose");

const ballSchema = new mongoose.Schema(
    {
        matchId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Match",
            required: true
        },
        innings: {
            type: Number,
            required: true
        },
        over: {
            type: Number,
            required: true
        },
        ball: {
            type: Number,
            required: true
        },
        battingTeam: {
            type: String,
            required: true
        },
        batter: String,
        bowler: String,
        runs: {
            type: Number,
            default: 0
        },
        extras: {
            type: Number,
            default: 0
        },
        wicket: {
            type: Boolean,
            default: false
        },
        commentary: String
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Ball", ballSchema);