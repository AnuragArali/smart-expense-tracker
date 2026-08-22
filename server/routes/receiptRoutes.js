const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  scanReceipt,
} = require("../controllers/receiptController");

router.post("/", protect, scanReceipt);

module.exports = router;