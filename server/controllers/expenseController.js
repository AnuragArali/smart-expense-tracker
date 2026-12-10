const Expense = require("../models/Expense");
const Budget = require("../models/Budget");
const createNotification = require("../utils/createNotification");
const {
  getMonthRange,
  escapeRegex,
  isValidObjectId,
} = require("../utils/helpers");

// Add Expense
const addExpense = async (req, res) => {
  try {
    const { title, amount, category, date, note } = req.body;

    if (!title?.trim() || amount === undefined || amount === "" || !category) {
      return res.status(400).json({
        message: "Title, amount, and category are required",
      });
    }

    const numericAmount = Number(amount);
    if (Number.isNaN(numericAmount) || numericAmount < 0) {
      return res.status(400).json({
        message: "Amount must be a non-negative number",
      });
    }

    const expense = await Expense.create({
      user: req.user._id,
      title: title.trim(),
      amount: numericAmount,
      category,
      date: date || undefined,
      note: note ? String(note).trim() : "",
    });

    await createNotification({
      user: req.user._id,
      title: "Expense Added",
      message: `₹${numericAmount} spent on ${category}`,
      type: "expense",
    });

    // Check current month budget alert
    const today = new Date();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();

    const budget = await Budget.findOne({
      user: req.user._id,
      month,
      year,
    });

    if (budget && budget.limit > 0) {
      const { start, end } = getMonthRange(year, month);
      const monthlyExpenses = await Expense.find({
        user: req.user._id,
        date: { $gte: start, $lt: end },
      });

      const totalSpent = monthlyExpenses.reduce(
        (sum, item) => sum + Number(item.amount || 0),
        0
      );

      const percent = (totalSpent / budget.limit) * 100;

      if (percent >= 100) {
        await createNotification({
          user: req.user._id,
          title: "🚨 Budget Exceeded",
          message: `You've exceeded your budget by ₹${(
            totalSpent - budget.limit
          ).toFixed(0)}`,
          type: "budget",
        });
      } else if (percent >= 80) {
        await createNotification({
          user: req.user._id,
          title: "⚠️ Budget Warning",
          message: `${percent.toFixed(0)}% of your monthly budget has been used.`,
          type: "budget",
        });
      }
    }

    res.status(201).json(expense);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Get Expenses
const getExpenses = async (req, res) => {
  try {
    const {
      search,
      category,
      min,
      max,
      startDate,
      endDate,
      sort,
    } = req.query;

    const query = {
      user: req.user._id,
    };

    if (search && search.trim()) {
      const safeSearch = escapeRegex(search.trim());
      query.$or = [
        { title: { $regex: safeSearch, $options: "i" } },
        { note: { $regex: safeSearch, $options: "i" } },
      ];
    }

    if (category && category !== "All") {
      query.category = category;
    }

    if (
      (min !== undefined && min !== "") ||
      (max !== undefined && max !== "")
    ) {
      query.amount = {};
      if (min !== undefined && min !== "" && !Number.isNaN(Number(min))) {
        query.amount.$gte = Number(min);
      }
      if (max !== undefined && max !== "" && !Number.isNaN(Number(max))) {
        query.amount.$lte = Number(max);
      }
      if (Object.keys(query.amount).length === 0) {
        delete query.amount;
      }
    }

    if (startDate || endDate) {
      query.date = {};
      if (startDate) {
        const parsedStart = new Date(startDate);
        if (!Number.isNaN(parsedStart.getTime())) {
          query.date.$gte = parsedStart;
        }
      }
      if (endDate) {
        const parsedEnd = new Date(endDate);
        if (!Number.isNaN(parsedEnd.getTime())) {
          parsedEnd.setHours(23, 59, 59, 999);
          query.date.$lte = parsedEnd;
        }
      }
      if (Object.keys(query.date).length === 0) {
        delete query.date;
      }
    }

    const sortMap = {
      amountAsc: { amount: 1 },
      amountDesc: { amount: -1 },
      dateAsc: { date: 1 },
      dateDesc: { date: -1 },
    };

    const sortOption = sortMap[sort] || { createdAt: -1 };

    const expenses = await Expense.find(query).sort(sortOption);
    res.status(200).json(expenses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Update Expense
const updateExpense = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid expense ID" });
    }

    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    if (expense.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const allowedUpdates = {};
    for (const field of ["title", "amount", "category", "date", "note"]) {
      if (req.body[field] !== undefined) {
        allowedUpdates[field] = req.body[field];
      }
    }

    const updatedExpense = await Expense.findByIdAndUpdate(
      req.params.id,
      allowedUpdates,
      {
        new: true,
        runValidators: true,
      }
    );

    await createNotification({
      user: req.user._id,
      title: "Expense Updated",
      message: `${updatedExpense.title} was updated`,
      type: "expense",
    });

    res.status(200).json(updatedExpense);
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: error.message });
    }
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

// Delete Expense
const deleteExpense = async (req, res) => {
  try {
    if (!isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid expense ID" });
    }

    const expense = await Expense.findById(req.params.id);

    if (!expense) {
      return res.status(404).json({ message: "Expense not found" });
    }

    if (expense.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    const expenseTitle = expense.title;
    await expense.deleteOne();

    await createNotification({
      user: req.user._id,
      title: "Expense Deleted",
      message: `${expenseTitle} was removed`,
      type: "expense",
    });

    res.status(200).json({
      message: "Expense deleted successfully",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
};
