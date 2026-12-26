const dns = require("dns");
dns.setServers(["8.8.8.8","8.8.4.4"]);

const express = require("express");
const cors = require("cors");
const http = require("http");
const { initializeSocket } = require("./config/socket");
require("dotenv").config();
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const matchRoutes = require("./routes/matchRoutes");
const ballRoutes = require("./routes/ballRoutes");
const predictionRoutes = require("./routes/predictionRoutes");
const chatRoutes = require("./routes/chatRoutes");
const app = express();
const server = http.createServer(app);
const io = initializeSocket(server);
const askMatchRoutes = require("./routes/askMatchRoutes");


// Middleware
app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/matches", matchRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/balls", ballRoutes);
app.use("/api/predictions", predictionRoutes);
app.use("/api/ask-match", askMatchRoutes);
// Socket.IO setup


// Health check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        message: "India AI Open Backend is running!"
    });
});

// Socket connection


// Server port
const PORT = process.env.PORT || 5000;
connectDB();

server.listen(PORT, () => {
    console.log(`India AI Open server running on port ${PORT}`);
});
