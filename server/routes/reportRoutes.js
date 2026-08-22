const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  sendReport,
} = require("../controllers/reportController");

// ======================================
// Email Report
// ======================================

router.post(
  "/send",
  protect,
  sendReport
);

module.exports = router;