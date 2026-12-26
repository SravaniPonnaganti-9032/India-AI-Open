const express = require("express");
const router = express.Router();

const { askMatch } = require("../controllers/askMatchController");
const { protect } = require("../middleware/authMiddleware");

router.post("/", protect, askMatch);

module.exports = router;