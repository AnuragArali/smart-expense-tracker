const Expense = require("../models/Expense");
const Income = require("../models/Income");

// =====================================
// Get Analytics
// =====================================

const getAnalytics = async (req, res) => {
  try {
    const { month, year, category } = req.query;

    const selectedYear =
      Number(year) || new Date().getFullYear();

    // =====================================
    // Date Range for Selected Year
    // =====================================

    const yearStart = new Date(
      selectedYear,
      0,
      1
    );

    const yearEnd = new Date(
      selectedYear + 1,
      0,
      1
    );

    // =====================================
    // Expense Filter
    // =====================================

    const expenseFilter = {
      user: req.user._id,
      date: {
        $gte: yearStart,
        $lt: yearEnd,
      },
    };

    if (category && category.trim() !== "") {
      expenseFilter.category = category.trim();
    }

    // =====================================
    // Income Filter
    // =====================================

    const incomeFilter = {
      user: req.user._id,
      date: {
        $gte: yearStart,
        $lt: yearEnd,
      },
    };

    // =====================================
    // Monthly Filter
    // =====================================

    if (month && Number(month) >= 1 && Number(month) <= 12) {
      const selectedMonth = Number(month);

      expenseFilter.date = {
        $gte: new Date(
          selectedYear,
          selectedMonth - 1,
          1
        ),
        $lt: new Date(
          selectedYear,
          selectedMonth,
          1
        ),
      };

      incomeFilter.date = {
        $gte: new Date(
          selectedYear,
          selectedMonth - 1,
          1
        ),
        $lt: new Date(
          selectedYear,
          selectedMonth,
          1
        ),
      };
    }

    // =====================================
    // Fetch Data
    // =====================================

    const expenses = await Expense.find(
      expenseFilter
    ).sort({ date: 1 });

    const income = await Income.find(
      incomeFilter
    ).sort({ date: 1 });

    // =====================================
    // Totals
    // =====================================

    const totalExpense = expenses.reduce(
      (sum, item) =>
        sum + Number(item.amount || 0),
      0
    );

    const totalIncome = income.reduce(
      (sum, item) =>
        sum + Number(item.amount || 0),
      0
    );

    const balance =
      totalIncome - totalExpense;

    // =====================================
    // Savings Rate
    // =====================================

    const savingsRate =
      totalIncome > 0
        ? Number(
            (
              (balance / totalIncome) *
              100
            ).toFixed(1)
          )
        : 0;

    // =====================================
    // Category Breakdown
    // =====================================

    const categoryMap = {};

    expenses.forEach((expense) => {
      const cat =
        expense.category || "Other";

      categoryMap[cat] =
        (categoryMap[cat] || 0) +
        Number(expense.amount || 0);
    });

    const categories = Object.entries(
      categoryMap
    )
      .map(([name, value]) => ({
        name,
        value,
      }))
      .sort((a, b) => b.value - a.value);

    // =====================================
    // Top 5 Categories
    // =====================================

    const topCategories =
      categories.slice(0, 5);

    // =====================================
    // Average Expense
    // =====================================

    const averageExpense =
      expenses.length > 0
        ? Number(
            (
              totalExpense /
              expenses.length
            ).toFixed(2)
          )
        : 0;

    // =====================================
    // Largest Expense
    // =====================================

    let largestExpense = null;

    if (expenses.length > 0) {
      const largest = expenses.reduce(
        (max, expense) =>
          Number(expense.amount) >
          Number(max.amount)
            ? expense
            : max
      );

      largestExpense = {
        amount: Number(
          largest.amount || 0
        ),
        category:
          largest.category || "Other",
        description:
          largest.description ||
          largest.title ||
          "Expense",
        date: largest.date,
      };
    }

    // =====================================
    // Monthly Expense Map
    // =====================================

    const monthlyExpenseMap = {};

    const monthlyIncomeMap = {};

    // Initialize all 12 months
    for (let i = 1; i <= 12; i++) {
      const key = `${selectedYear}-${String(
        i
      ).padStart(2, "0")}`;

      monthlyExpenseMap[key] = 0;
      monthlyIncomeMap[key] = 0;
    }

    // =====================================
    // Monthly Expenses
    // =====================================

    expenses.forEach((expense) => {
      const date = new Date(expense.date);

      const key = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;

      if (
        monthlyExpenseMap[key] !== undefined
      ) {
        monthlyExpenseMap[key] += Number(
          expense.amount || 0
        );
      }
    });

    // =====================================
    // Monthly Income
    // =====================================

    income.forEach((item) => {
      const date = new Date(item.date);

      const key = `${date.getFullYear()}-${String(
        date.getMonth() + 1
      ).padStart(2, "0")}`;

      if (
        monthlyIncomeMap[key] !== undefined
      ) {
        monthlyIncomeMap[key] += Number(
          item.amount || 0
        );
      }
    });

    // =====================================
    // Monthly Expense Array
    // =====================================

    const monthlyExpenses = Object.entries(
      monthlyExpenseMap
    ).map(([month, amount]) => ({
      month,
      amount,
    }));

    // =====================================
    // Monthly Income Array
    // =====================================

    const monthlyIncome = Object.entries(
      monthlyIncomeMap
    ).map(([month, amount]) => ({
      month,
      amount,
    }));

    // =====================================
    // Income vs Expense
    // =====================================

    const incomeVsExpense = Object.keys(
      monthlyExpenseMap
    ).map((monthKey) => ({
      month: monthKey,
      income:
        monthlyIncomeMap[monthKey] || 0,
      expense:
        monthlyExpenseMap[monthKey] || 0,
    }));

    // =====================================
    // Highest Spending Month
    // =====================================

    const highestSpendingMonth =
      monthlyExpenses.reduce(
        (max, current) =>
          current.amount > max.amount
            ? current
            : max,
        {
          month: null,
          amount: 0,
        }
      );

    // =====================================
    // Lowest Spending Month
    // =====================================

    const monthsWithExpenses =
      monthlyExpenses.filter(
        (item) => item.amount > 0
      );

    const lowestSpendingMonth =
      monthsWithExpenses.length > 0
        ? monthsWithExpenses.reduce(
            (min, current) =>
              current.amount < min.amount
                ? current
                : min
          )
        : {
            month: null,
            amount: 0,
          };

    // =====================================
    // Financial Health
    // =====================================

    let financialHealth =
      "No Income Data";

    if (totalIncome > 0) {
      if (savingsRate >= 30) {
        financialHealth = "Excellent";
      } else if (savingsRate >= 20) {
        financialHealth = "Good";
      } else if (savingsRate >= 10) {
        financialHealth = "Fair";
      } else if (savingsRate >= 0) {
        financialHealth = "Poor";
      } else {
        financialHealth = "Critical";
      }
    }

    // =====================================
    // Expense Ratio
    // =====================================

    const expenseRatio =
      totalIncome > 0
        ? Number(
            (
              (totalExpense /
                totalIncome) *
              100
            ).toFixed(1)
          )
        : 0;

    // =====================================
    // Response
    // =====================================

    res.json({
      totalIncome,
      totalExpense,
      balance,

      savingsRate,
      expenseRatio,

      averageExpense,

      largestExpense,

      financialHealth,

      highestSpendingMonth,

      lowestSpendingMonth,

      categories,

      topCategories,

      monthlyExpenses,

      monthlyIncome,

      incomeVsExpense,

      totalTransactions:
        expenses.length + income.length,

      expenseCount: expenses.length,

      incomeCount: income.length,

      selectedMonth:
        month
          ? Number(month)
          : null,

      selectedYear,
    });

  } catch (error) {
    console.error(
      "Analytics Error:",
      error
    );

    res.status(500).json({
      message:
        error.message ||
        "Failed to generate analytics",
    });
  }
};

module.exports = {
  getAnalytics,
};