const express = require("express");
const router = express.Router();

const { addBall } = require("../controllers/ballController");

// Add ball to a match
router.post("/:matchId", addBall);

module.exports = router;