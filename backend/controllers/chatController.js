
const Chat = require("../models/Chat");
const Match = require("../models/Match");
const User = require("../models/User");
const { getIO } = require("../config/socket");

// Send chat message
const sendMessage = async (req, res) => {
    try {
        const { matchId, message } = req.body;

        // Validate input
        if (!matchId || !message || !message.trim()) {
            return res.status(400).json({
                message: "Match ID and message are required"
            });
        }

        if (message.trim().length > 300) {
            return res.status(400).json({
                message: "Message cannot exceed 300 characters"
            });
        }

        // Check match
        const match = await Match.findById(matchId);

        if (!match) {
            return res.status(404).json({
                message: "Match not found"
            });
        }

        // Get logged-in user
        const user = await User.findById(req.user.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Create chat message
        const chat = await Chat.create({
            matchId,
            userId: user._id,
            username: user.name,
            message: message.trim()
        });

        // Broadcast message using Socket.IO
        const io = getIO();

        io.emit("newMessage", chat);

        return res.status(201).json({
            message: "Chat message sent successfully",
            chat
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to send message",
            error: error.message
        });
    }
};


// Get match chat history
const getMessages = async (req, res) => {
    try {
        const { matchId } = req.params;

        const match = await Match.findById(matchId);

        if (!match) {
            return res.status(404).json({
                message: "Match not found"
            });
        }

        const messages = await Chat.find({ matchId })
            .sort({ createdAt: 1 })
            .limit(100)
            .populate("userId", "name");

        return res.status(200).json({
            message: "Chat messages fetched successfully",
            messages
        });

    } catch (error) {
        return res.status(500).json({
            message: "Failed to fetch messages",
            error: error.message
        });
    }
};


module.exports = {
    sendMessage,
    getMessages
};
