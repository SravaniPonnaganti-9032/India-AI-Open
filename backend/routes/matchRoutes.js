const express = require("express");
const router = express.Router();

const {
    createMatch,
    getMatches,
    getMatchById
} = require("../controllers/matchController");

// Create match
router.post("/", createMatch);

// Get all matches
router.get("/", getMatches);

// Get match by ID
router.get("/:id", getMatchById);

module.exports = router;