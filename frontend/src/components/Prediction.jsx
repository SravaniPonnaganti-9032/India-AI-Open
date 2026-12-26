
import { useState } from "react";
import API from "../services/api";

function Prediction({ matchId }) {
    const [predictedRuns, setPredictedRuns] = useState("");
    const [targetOver, setTargetOver] = useState(3);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const submitPrediction = async (e) => {
        e.preventDefault();

        if (predictedRuns === "" || Number(predictedRuns) < 0) {
            setError("Enter a valid runs prediction.");
            return;
        }

        try {
            setLoading(true);
            setError("");
            setMessage("");

            const response = await API.post("/predictions", {
                matchId,
                targetOver: Number(targetOver),
                predictedRuns: Number(predictedRuns)
            });

            setMessage(
                response.data.message || "Prediction submitted successfully!"
            );

            setPredictedRuns("");
        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to submit prediction."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="prediction-section">
            <h2>🏏 Next Over Prediction</h2>

            <p>Predict how many runs India will score!</p>

            <form onSubmit={submitPrediction}>
                <label>Target Over</label>

                <input
                    type="number"
                    min="0"
                    value={targetOver}
                    onChange={(e) => setTargetOver(e.target.value)}
                    required
                />

                <label>Predicted Runs</label>

                <input
                    type="number"
                    min="0"
                    placeholder="Enter predicted runs"
                    value={predictedRuns}
                    onChange={(e) => setPredictedRuns(e.target.value)}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Submitting..." : "Submit Prediction"}
                </button>
            </form>

            {message && <p className="success">{message}</p>}
            {error && <p className="error">{error}</p>}
        </section>
    );
}

export default Prediction;
