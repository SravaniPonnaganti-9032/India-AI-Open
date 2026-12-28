
const dns = require("dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const express = require("express");
const cors = require("cors");
const http = require("http");
require("dotenv").config();

const { initializeSocket } = require("./config/socket");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const matchRoutes = require("./routes/matchRoutes");
const ballRoutes = require("./routes/ballRoutes");
const predictionRoutes = require("./routes/predictionRoutes");
const chatRoutes = require("./routes/chatRoutes");
const askMatchRoutes = require("./routes/askMatchRoutes");

const app = express();
const server = http.createServer(app);

const allowedOrigins = [
    "http://localhost:5173",
    "https://india-ai-open-frontend.onrender.com"
];

// CORS configuration
app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    credentials: true
}));

app.use(express.json());

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/matches", matchRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/balls", ballRoutes);
app.use("/api/predictions", predictionRoutes);
app.use("/api/ask-match", askMatchRoutes);

// Health check API
app.get("/api/health", (req, res) => {
    res.status(200).json({
        status: "ok",
        message: "India AI Open Backend is running!"
    });
});

// Initialize Socket.IO
const io = initializeSocket(server);

// Connect MongoDB
connectDB();

// Start server
const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
    console.log(`India AI Open server running on port ${PORT}`);
});
