const User = require("../models/User");
const Expense = require("../models/Expense");
const Income = require("../models/Income");
const Budget = require("../models/Budget");
const sendEmail = require("../utils/sendEmail");
const { getMonthRange, escapeHtml } = require("../utils/helpers");

// Send Monthly Report
const sendReport = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const today = new Date();
    const month = today.getMonth() + 1;
    const year = today.getFullYear();
    const { start, end } = getMonthRange(year, month);

    const expenses = await Expense.find({ user: req.user._id });
    const income = await Income.find({ user: req.user._id });
    const monthlyExpenses = await Expense.find({
      user: req.user._id,
      date: { $gte: start, $lt: end },
    });

    const budget = await Budget.findOne({
      user: req.user._id,
      month,
      year,
    });

    const totalExpense = expenses.reduce(
      (sum, item) => sum + Number(item.amount || 0),
      0
    );

    const totalIncome = income.reduce(
      (sum, item) => sum + Number(item.amount || 0),
      0
    );

    const monthlySpent = monthlyExpenses.reduce(
      (sum, item) => sum + Number(item.amount || 0),
      0
    );

    const balance = totalIncome - totalExpense;

    const budgetUsed =
      budget && budget.limit > 0
        ? `${((monthlySpent / budget.limit) * 100).toFixed(1)}%`
        : "N/A";

    const html = `
    <div style="font-family:Arial,sans-serif;padding:30px">
      <h1 style="color:#4F46E5">ExpenseAI Report</h1>
      <hr/>
      <h2>Hello ${escapeHtml(user.name)},</h2>
      <p>Here's your latest financial summary.</p>
      <table style="border-collapse:collapse;width:100%;margin-top:20px;">
        <tr>
          <td style="padding:8px 0;"><b>Total Income</b></td>
          <td style="padding:8px 0;">₹${totalIncome.toLocaleString("en-IN")}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;"><b>Total Expense</b></td>
          <td style="padding:8px 0;">₹${totalExpense.toLocaleString("en-IN")}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;"><b>Balance</b></td>
          <td style="padding:8px 0;">₹${balance.toLocaleString("en-IN")}</td>
        </tr>
        <tr>
          <td style="padding:8px 0;"><b>This Month Budget Used</b></td>
          <td style="padding:8px 0;">${budgetUsed}</td>
        </tr>
      </table>
      <br/>
      <h3>Keep tracking your expenses 🚀</h3>
      <p>Thank you for using ExpenseAI.</p>
    </div>
    `;

    await sendEmail({
      to: user.email,
      subject: "ExpenseAI Financial Report",
      html,
    });

    res.json({
      success: true,
      message: "Report sent successfully.",
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: error.message || "Failed to send email report",
    });
  }
};

module.exports = {
  sendReport,
};
