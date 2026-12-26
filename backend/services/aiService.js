const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

const generateCommentary = async (ballData) => {
    try {
        const prompt = `
You are an expert cricket commentator.

Generate an exciting, natural cricket commentary
for this delivery.

Match details:
Batting Team: ${ballData.battingTeam}
Batter: ${ballData.batter}
Bowler: ${ballData.bowler}
Runs: ${ballData.runs}
Extras: ${ballData.extras}
Wicket: ${ballData.wicket}

Keep the commentary within 2 sentences.
Do not invent match events.
`;

        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents: prompt
        });

        return response.text;

    } catch (error) {
        console.error("Gemini Error:", error.message);
        return "AI commentary is temporarily unavailable.";
    }
};

module.exports = generateCommentary;