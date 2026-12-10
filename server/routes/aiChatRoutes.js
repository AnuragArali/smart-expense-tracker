const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { chatWithAI } = require("../controllers/aiChatController");

router.post("/", protect, chatWithAI);

module.exports = router;
