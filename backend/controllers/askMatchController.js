const Match = require("../models/Match");
const Ball = require("../models/Ball");

const askMatch = async (req, res) => {
    try {
        const { matchId, question } = req.body;

        if (!matchId || !question || !question.trim()) {
            return res.status(400).json({
                message: "Match ID and question are required"
            });
        }

        const match = await Match.findById(matchId);

        if (!match) {
            return res.status(404).json({
                message: "Match not found"
            });
        }

        const balls = await Ball.find({ matchId })
            .sort({ innings: 1, over: 1, ball: 1 });

        const score = `${match.teamA}: ${match.teamAScore}/${match.teamAWickets}, ${match.teamB}: ${match.teamBScore}/${match.teamBWickets}`;

        const answer = `Current match score: ${score}. Total recorded deliveries: ${balls.length}. Your question was: ${question}.`;

        res.json({ answer });

    } catch (error) {
        console.error("Ask Match Error:", error);

        res.status(500).json({
            message: "Unable to answer your question"
        });
    }
};

module.exports = { askMatch };