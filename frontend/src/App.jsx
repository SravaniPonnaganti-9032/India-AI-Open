
import { useEffect, useState } from "react";
import API from "./services/api";
import socket from "./services/socket";
import "./App.css";

import BallCommentary from "./components/BallCommentary";
import Login from "./components/Login";
import Prediction from "./components/Prediction";
import Leaderboard from "./components/Leaderboard";
import AskMatch from "./components/AskMatch";

function App() {
    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    const [matches, setMatches] = useState([]);
    const [balls, setBalls] = useState([]);
    const [selectedMatchId] = useState(
        "6b2c99429417a57dd3851c0d"
    );

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fan Chat states
    const [messages, setMessages] = useState([]);
    const [newMessage, setNewMessage] = useState("");
    const [chatError, setChatError] = useState("");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const matchResponse = await API.get("/matches");
                setMatches(matchResponse.data);

                const ballResponse = await API.get(
                    `/matches/${selectedMatchId}`
                );

                setBalls(ballResponse.data.balls);

                // Chat history requires login
                if (user) {
                    const chatResponse = await API.get(
                        `/chat/${selectedMatchId}`
                    );

                    setMessages(chatResponse.data.messages);
                }
            } catch (err) {
                setError(
                    "Unable to load some data. Please try again."
                );
                console.error(err);
            } finally {
                setLoading(false);
            }
        };

        fetchData();

        // Real-time scoreboard updates
        const handleScoreUpdate = (data) => {
            setMatches((previousMatches) =>
                previousMatches.map((match) =>
                    match._id === data.matchId
                        ? data.scoreboard
                        : match
                )
            );

            if (data.matchId === selectedMatchId) {
                setBalls((previousBalls) => {
                    if (
                        previousBalls.some(
                            (ball) => ball._id === data.ball._id
                        )
                    ) {
                        return previousBalls;
                    }

                    return [...previousBalls, data.ball];
                });
            }
        };

        // Real-time chat updates
        const handleNewMessage = (message) => {
            if (String(message.matchId) !== selectedMatchId) {
                return;
            }

            setMessages((previousMessages) => {
                if (
                    previousMessages.some(
                        (item) => item._id === message._id
                    )
                ) {
                    return previousMessages;
                }

                return [...previousMessages, message];
            });
        };

        socket.on("scoreUpdate", handleScoreUpdate);
        socket.on("newMessage", handleNewMessage);

        return () => {
            socket.off("scoreUpdate", handleScoreUpdate);
            socket.off("newMessage", handleNewMessage);
        };
    }, [selectedMatchId, user]);

    // Login success
    const handleLogin = (loggedInUser) => {
        setUser(loggedInUser);
        setError("");
    };

    // Logout
    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);
        setMessages([]);
        setNewMessage("");
        setChatError("");
    };

    // Send chat message
    const sendMessage = async (e) => {
        e.preventDefault();

        if (!newMessage.trim()) return;

        try {
            setChatError("");

            await API.post("/chat", {
                matchId: selectedMatchId,
                message: newMessage.trim()
            });

            setNewMessage("");
        } catch (err) {
            setChatError(
                err.response?.data?.message ||
                "Unable to send message. Please try again."
            );
        }
    };

    // Show login page if user is not logged in
    if (!user) {
        return <Login onLogin={handleLogin} />;
    }

    return (
        <div className="app">
            <header className="navbar">
                <h1>🏏 India AI Open</h1>

                <span>AI-Powered Cricket Platform</span>

                <div>
                    <span>Welcome, {user.name}</span>
                    <button onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </header>

            <main className="container">
                <h2>Cricket Matches</h2>

                {loading && <p>Loading matches...</p>}

                {error && <p className="error">{error}</p>}

                {!loading && !error && matches.length === 0 && (
                    <p>No matches available.</p>
                )}

                <div className="match-list">
                    {matches.map((match) => (
                        <div className="match-card" key={match._id}>
                            <span className="status">
                                {match.status.toUpperCase()}
                            </span>

                            <h3>
                                {match.teamA} vs {match.teamB}
                            </h3>

                            <div className="score">
                                <p>
                                    {match.teamA}: {match.teamAScore}/
                                    {match.teamAWickets}
                                </p>

                                <p>
                                    {match.teamB}: {match.teamBScore}/
                                    {match.teamBWickets}
                                </p>
                            </div>

                            <p className="venue">
                                📍 {match.venue}
                            </p>
                        </div>
                    ))}
                </div>

                <BallCommentary balls={balls} />
                <Prediction matchId={selectedMatchId} />
                <Leaderboard matchId={selectedMatchId} />
                <AskMatch matchId={selectedMatchId} />
                {/* Fan Chat */}
                <section className="chat-section">
                    <h2>💬 Fan Chat</h2>

                    <div className="chat-messages">
                        {messages.length === 0 ? (
                            <p>
                                No messages yet. Start the conversation!
                            </p>
                        ) : (
                            messages.map((message) => (
                                <div
                                    className="chat-message"
                                    key={message._id}
                                >
                                    <strong>{message.username}</strong>
                                    <p>{message.message}</p>
                                </div>
                            ))
                        )}
                    </div>

                    <form
                        onSubmit={sendMessage}
                        className="chat-form"
                    >
                        <input
                            type="text"
                            placeholder="Share your thoughts..."
                            value={newMessage}
                            onChange={(e) =>
                                setNewMessage(e.target.value)
                            }
                            maxLength={300}
                        />

                        <button type="submit">
                            Send
                        </button>
                    </form>

                    {chatError && (
                        <p className="error">{chatError}</p>
                    )}
                </section>
            </main>
        </div>
    );
}

export default App;
