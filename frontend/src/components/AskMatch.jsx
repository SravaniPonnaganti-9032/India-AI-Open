import { useState } from "react";
import API from "../services/api";

function AskMatch({ matchId }) {
    const [question, setQuestion] = useState("");
    const [answer, setAnswer] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleAsk = async (e) => {
        e.preventDefault();

        if (!question.trim()) return;

        try {
            setLoading(true);
            setError("");
            setAnswer("");

            const response = await API.post("/ask-match", {
                matchId,
                question
            });

            setAnswer(response.data.answer);
            setQuestion("");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to get an answer."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="ask-match-section">
            <h2>🤖 Ask the Match AI</h2>

            <p>Ask questions about the current cricket match.</p>

            <form onSubmit={handleAsk}>
                <input
                    type="text"
                    placeholder="Example: What is the current score?"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    maxLength={300}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Thinking..." : "Ask AI"}
                </button>
            </form>

            {answer && (
                <div className="ai-answer">
                    <strong>Answer:</strong>
                    <p>{answer}</p>
                </div>
            )}

            {error && <p className="error">{error}</p>}
        </section>
    );
}

export default AskMatch;