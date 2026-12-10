const express = require("express");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  getBudget,
  createBudget,
  updateBudget,
  deleteBudget,
} = require("../controllers/budgetController");

// Get current month's budget
router.get("/", protect, getBudget);

// Create budget
router.post("/", protect, createBudget);

// Update budget
router.put("/:id", protect, updateBudget);

// Delete budget
router.delete("/:id", protect, deleteBudget);

module.exports = router;