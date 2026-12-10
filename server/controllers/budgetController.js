const Budget = require("../models/Budget");
const Expense = require("../models/Expense");
const createNotification = require("../utils/createNotification");
const { getMonthRange, isValidObjectId } = require("../utils/helpers");

// Get Current Month Budget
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

    const { start, end } = getMonthRange(year, month);
    const expenses = await Expense.find({
      user: req.user._id,
      date: { $gte: start, $lt: end },
    });

    const spent = expenses.reduce(
      (sum, expense) => sum + Number(expense.amount || 0),
      0
    );

    const remaining = budget.limit - spent;
    const progress =
      budget.limit > 0
        ? Math.min((spent / budget.limit) * 100, 100)
        : 0;

    res.json({
      ...budget.toObject(),
      spent,
      remaining,
      progress,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create Budget
const createBudget = async (req, res) => {
  try {
    const numericLimit = Number(req.body.limit);

    if (!req.body.limit || Number.isNaN(numericLimit) || numericLimit <= 0) {
      return res.status(400).json({
        message: "Budget limit must be a positive number",
      });
    }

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
      limit: numericLimit,
    });

    await createNotification({
      user: req.user._id,
      title: "Budget Created",
      message: `Monthly budget set to ₹${numericLimit}`,
      type: "budget",
    });

    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update Budget
const updateBudget = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid budget ID" });
    }

    const numericLimit = Number(req.body.limit);
    if (!req.body.limit || Number.isNaN(numericLimit) || numericLimit <= 0) {
      return res.status(400).json({
        message: "Budget limit must be a positive number",
      });
    }

    const budget = await Budget.findById(req.params.id);

    if (!budget) {
      return res.status(404).json({ message: "Budget not found" });
    }

    if (budget.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    budget.limit = numericLimit;
    const updated = await budget.save();

    await createNotification({
      user: req.user._id,
      title: "Budget Updated",
      message: `Budget updated to ₹${updated.limit}`,
      type: "budget",
    });

    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete Budget
const deleteBudget = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid budget ID" });
    }

    const budget = await Budget.findById(req.params.id);

    if (!budget) {
      return res.status(404).json({ message: "Budget not found" });
    }

    if (budget.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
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
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getBudget,
  createBudget,
  updateBudget,
  deleteBudget,
};
