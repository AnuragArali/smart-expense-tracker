const Expense = require("../models/Expense");
const Income = require("../models/Income");

const {
  generateFinancialInsights,
} = require("../services/geminiService");

const getAIInsights = async (req, res) => {
  try {
    const userId = req.user._id;

    const expenses = await Expense.find({
      user: userId,
    });

    const income = await Income.find({
      user: userId,
    });

    const totalExpense = expenses.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    const totalIncome = income.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    const balance = totalIncome - totalExpense;

    const averageExpense =
      expenses.length > 0
        ? totalExpense / expenses.length
        : 0;

    const categoryTotals = {};

    expenses.forEach((expense) => {
      categoryTotals[expense.category] =
        (categoryTotals[expense.category] || 0) +
        expense.amount;
    });

    let highestCategory = "None";

    if (Object.keys(categoryTotals).length > 0) {
      highestCategory = Object.keys(categoryTotals).reduce(
        (a, b) =>
          categoryTotals[a] > categoryTotals[b]
            ? a
            : b
      );
    }

    const analytics = {
      totalIncome,
      totalExpense,
      balance,
      averageExpense,
      highestCategory,
      totalTransactions: expenses.length,
    };

    const result =
  await generateFinancialInsights(analytics);

res.json(result);
  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getAIInsights,
};