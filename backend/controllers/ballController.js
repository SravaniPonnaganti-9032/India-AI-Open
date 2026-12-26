
const Ball = require("../models/Ball");
const Match = require("../models/Match");
const Prediction = require("../models/Prediction");
const { getIO } = require("../config/socket");
const generateCommentary = require("../services/aiService");

// Add a ball to the match
const addBall = async (req, res) => {
    try {
        const {
            innings,
            over,
            ball,
            battingTeam,
            batter,
            bowler,
            runs,
            extras,
            wicket
        } = req.body;

        const match = await Match.findById(req.params.matchId);

        if (!match) {
            return res.status(404).json({
                message: "Match not found"
            });
        }

        if (match.status === "completed") {
            return res.status(400).json({
                message: "Match is already completed"
            });
        }

        if (
            battingTeam !== match.teamA &&
            battingTeam !== match.teamB
        ) {
            return res.status(400).json({
                message: "Invalid batting team"
            });
        }

        // Prevent duplicate deliveries
        const existingBall = await Ball.findOne({
            matchId: match._id,
            innings,
            over,
            ball
        });

        if (existingBall) {
            return res.status(400).json({
                message: "This delivery has already been added"
            });
        }

        const newBall = await Ball.create({
            matchId: match._id,
            innings,
            over,
            ball,
            battingTeam,
            batter,
            bowler,
            runs,
            extras,
            wicket
        });

        // Generate AI commentary
        newBall.commentary = await generateCommentary({
            battingTeam,
            batter,
            bowler,
            runs,
            extras,
            wicket
        });

        await newBall.save();

        // Recalculate scoreboard from saved ball records
        const allBalls = await Ball.find({
            matchId: match._id,
            innings
        });

        const teamABalls = allBalls.filter(
            item => item.battingTeam === match.teamA
        );

        const teamBBalls = allBalls.filter(
            item => item.battingTeam === match.teamB
        );

        match.teamAScore = teamABalls.reduce(
            (total, item) =>
                total + Number(item.runs || 0) + Number(item.extras || 0),
            0
        );

        match.teamAWickets = teamABalls.filter(
            item => item.wicket
        ).length;

        match.teamBScore = teamBBalls.reduce(
            (total, item) =>
                total + Number(item.runs || 0) + Number(item.extras || 0),
            0
        );

        match.teamBWickets = teamBBalls.filter(
            item => item.wicket
        ).length;

        // Update overs for the current batting team
        if (battingTeam === match.teamA) {
            match.teamAOvers = `${over}.${ball}`;
        } else {
            match.teamBOvers = `${over}.${ball}`;
        }

        // Calculate prediction points after six deliveries
        if (Number(ball) === 6) {
            const overBalls = await Ball.find({
                matchId: match._id,
                innings,
                over,
                battingTeam
            });

            const actualRuns = overBalls.reduce(
                (total, item) =>
                    total + Number(item.runs || 0) + Number(item.extras || 0),
                0
            );

            const predictions = await Prediction.find({
                matchId: match._id,
                innings,
                targetOver: over,
                status: "pending"
            });

            for (const prediction of predictions) {
                const difference = Math.abs(
                    prediction.predictedRuns - actualRuns
                );

                let points = 0;

                if (difference === 0) {
                    points = 10;
                } else if (difference === 1) {
                    points = 5;
                } else if (difference === 2) {
                    points = 2;
                }

                prediction.actualRuns = actualRuns;
                prediction.points = points;
                prediction.status = "completed";

                await prediction.save();
            }
        }

        match.currentInnings = innings;
        match.status = "live";

        await match.save();

        // Emit real-time scoreboard update
        const io = getIO();

        io.emit("scoreUpdate", {
            matchId: match._id,
            scoreboard: match,
            ball: newBall
        });

        return res.status(201).json({
            message: "Ball added successfully",
            ball: newBall,
            scoreboard: match
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to add ball",
            error: error.message
        });
    }
};

module.exports = { addBall };
