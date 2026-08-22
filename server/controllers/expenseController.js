const Expense = require("../models/Expense");
const Budget = require("../models/Budget");
const createNotification = require("../utils/createNotification");

// ========================================
// Add Expense
// ========================================

const addExpense = async (req, res) => {
  try {
    const {
      title,
      amount,
      category,
      date,
      note,
    } = req.body;

    const expense = await Expense.create({
      user: req.user._id,
      title,
      amount,
      category,
      date,
      note,
    });

    // =============================
    // Notification
    // =============================

    await createNotification({
      user: req.user._id,
      title: "Expense Added",
      message: `₹${amount} spent on ${category}`,
      type: "expense",
    });

    // =============================
    // Budget Alert
    // =============================

    const today = new Date();

    const month = today.getMonth() + 1;
    const year = today.getFullYear();

    const budget = await Budget.findOne({
      user: req.user._id,
      month,
      year,
    });

    if (budget) {
      const expenses = await Expense.find({
        user: req.user._id,
      });

      const totalSpent = expenses.reduce(
        (sum, item) => sum + item.amount,
        0
      );

      const percent =
        (totalSpent / budget.limit) * 100;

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
          message: `${percent.toFixed(
            0
          )}% of your monthly budget has been used.`,
          type: "budget",
        });
      }
    }

    res.status(201).json(expense);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ========================================
// Get Expenses
// ========================================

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

    // Search

    if (search) {
      query.$or = [
        {
          title: {
            $regex: search,
            $options: "i",
          },
        },
        {
          note: {
            $regex: search,
            $options: "i",
          },
        },
      ];
    }

    // Category

    if (
      category &&
      category !== "All"
    ) {
      query.category = category;
    }

    // Amount

    if (min || max) {
      query.amount = {};

      if (min)
        query.amount.$gte =
          Number(min);

      if (max)
        query.amount.$lte =
          Number(max);
    }

    // Date

    if (startDate || endDate) {
      query.date = {};

      if (startDate)
        query.date.$gte =
          new Date(startDate);

      if (endDate)
        query.date.$lte =
          new Date(endDate);
    }

    // Sorting

    let sortOption = {
      createdAt: -1,
    };

    switch (sort) {
      case "amountAsc":
        sortOption = {
          amount: 1,
        };
        break;

      case "amountDesc":
        sortOption = {
          amount: -1,
        };
        break;

      case "dateAsc":
        sortOption = {
          date: 1,
        };
        break;

      case "dateDesc":
        sortOption = {
          date: -1,
        };
        break;

      default:
        sortOption = {
          createdAt: -1,
        };
    }

    const expenses =
      await Expense.find(query)
        .sort(sortOption);

    res.status(200).json(expenses);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};
// ========================================
// Update Expense
// ========================================

const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(
      req.params.id
    );

    if (!expense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    if (
      expense.user.toString() !==
      req.user._id.toString()
    ) {
      return res.status(401).json({
        message: "Unauthorized",
      });
    }

    const updatedExpense =
      await Expense.findByIdAndUpdate(
        req.params.id,
        req.body,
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
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

// ========================================
// Delete Expense
// ========================================

const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(
      req.params.id
    );

    if (!expense) {
      return res.status(404).json({
        message: "Expense not found",
      });
    }

    if (
      expense.user.toString() !==
      req.user._id.toString()
    ) {
      return res.status(401).json({
        message: "Unauthorized",
      });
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

    res.status(500).json({
      message: error.message,
    });
  }
};

// ========================================
// Exports
// ========================================

module.exports = {
  addExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
};