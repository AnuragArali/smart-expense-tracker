const Budget = require("../models/Budget");
const Expense = require("../models/Expense");
const createNotification = require("../utils/createNotification");

// ==============================
// Get Current Month Budget
// ==============================

const getBudget = async (req, res) => {
  try {
    const today = new Date();

    const month = today.getMonth() + 1;
    const year = today.getFullYear();

    const budget = await Budget.findOne({
      user: req.user._id,
      month,
      year,
    });

    if (!budget) {
      return res.json(null);
    }

    const expenses = await Expense.find({
      user: req.user._id,
    });

    const spent = expenses.reduce(
      (sum, expense) => sum + expense.amount,
      0
    );

    const remaining = budget.limit - spent;

    const progress = Math.min(
      (spent / budget.limit) * 100,
      100
    );

    res.json({
      ...budget.toObject(),
      spent,
      remaining,
      progress,
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==============================
// Create Budget
// ==============================

const createBudget = async (req, res) => {
  try {
    const { limit } = req.body;

    const today = new Date();

    const month = today.getMonth() + 1;
    const year = today.getFullYear();

    const exists = await Budget.findOne({
      user: req.user._id,
      month,
      year,
    });

    if (exists) {
      return res.status(400).json({
        message: "Budget already exists for this month",
      });
    }

    const budget = await Budget.create({
      user: req.user._id,
      month,
      year,
      limit,
    });

    await createNotification({
      user: req.user._id,
      title: "Budget Created",
      message: `Monthly budget set to ₹${limit}`,
      type: "budget",
    });

    res.status(201).json(budget);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==============================
// Update Budget
// ==============================

const updateBudget = async (req, res) => {
  try {
    const budget = await Budget.findById(req.params.id);

    if (!budget) {
      return res.status(404).json({
        message: "Budget not found",
      });
    }

    budget.limit = req.body.limit;

    const updated = await budget.save();

    await createNotification({
      user: req.user._id,
      title: "Budget Updated",
      message: `Budget updated to ₹${updated.limit}`,
      type: "budget",
    });

    res.json(updated);

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// ==============================
// Delete Budget
// ==============================

const deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findById(req.params.id);

    if (!budget) {
      return res.status(404).json({
        message: "Budget not found",
      });
    }

    await budget.deleteOne();

    await createNotification({
      user: req.user._id,
      title: "Budget Deleted",
      message: "Monthly budget removed",
      type: "budget",
    });

    res.json({
      message: "Budget deleted successfully",
    });

  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getBudget,
  createBudget,
  updateBudget,
  deleteBudget,
};