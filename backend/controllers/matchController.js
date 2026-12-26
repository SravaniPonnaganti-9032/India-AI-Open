const Match = require("../models/Match");
const Ball = require("../models/Ball");

// Create a new match
const createMatch = async (req, res) => {
    try {
        const { teamA, teamB, venue } = req.body;

        if (!teamA || !teamB || teamA === teamB) {
            return res.status(400).json({
                message: "Provide two different team names"
            });
        }

        const match = await Match.create({
            teamA,
            teamB,
            venue,
            status: "upcoming"
        });

        res.status(201).json({
            message: "Match created successfully",
            match
        });

    } catch (error) {
        res.status(500).json({
            message: "Match creation failed",
            error: error.message
        });
    }
};

// Get all matches
const getMatches = async (req, res) => {
    try {
        const matches = await Match.find().sort({ createdAt: -1 });

        res.status(200).json(matches);

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch matches",
            error: error.message
        });
    }
};

// Get match by ID
const getMatchById = async (req, res) => {
    try {
        const match = await Match.findById(req.params.id);

        if (!match) {
            return res.status(404).json({
                message: "Match not found"
            });
        }

        const balls = await Ball.find({
            matchId: match._id
        }).sort({ innings: 1, over: 1, ball: 1 });

        res.status(200).json({
            match,
            balls
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch match",
            error: error.message
        });
    }
};

module.exports = {
    createMatch,
    getMatches,
    getMatchById
};