
const express = require("express");
const router = express.Router();

const {
    sendMessage,
    getMessages
} = require("../controllers/chatController");

const { protect } = require("../middleware/authMiddleware");

// Send a chat message (Login required)
router.post("/", protect, sendMessage);

// Get chat history for a match
router.get("/:matchId", protect, getMessages);

module.exports = router;
