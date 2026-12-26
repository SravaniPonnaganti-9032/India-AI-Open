import { useEffect, useState } from "react";
import API from "../services/api";

function Leaderboard({ matchId }) {
    const [players, setPlayers] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchLeaderboard = async () => {
            try {
                const response = await API.get(
                    `/predictions/leaderboard/${matchId}`
                );

                setPlayers(response.data.leaderboard || []);
            } catch (err) {
                setError("Unable to load leaderboard.");
            }
        };

        fetchLeaderboard();
    }, [matchId]);

    return (
        <section className="leaderboard-section">
            <h2>🏆 Prediction Leaderboard</h2>

            {error && <p className="error">{error}</p>}

            {!error && players.length === 0 && (
                <p>No completed predictions yet.</p>
            )}

            {players.length > 0 && (
                <div className="leaderboard-list">
                    {players.map((player, index) => (
                        <div className="leaderboard-item" key={player._id}>
                            <span>#{index + 1}</span>
                            <strong>{player.username}</strong>
                            <span>{player.totalPoints} points</span>
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default Leaderboard;