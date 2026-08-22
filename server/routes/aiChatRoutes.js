const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const controller = require("../controllers/aiChatController");

console.log(controller);

router.post("/", protect, controller.chatWithAI);

module.exports = router;