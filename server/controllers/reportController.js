const User = require("../models/User");
const Expense = require("../models/Expense");
const Income = require("../models/Income");
const Budget = require("../models/Budget");

const sendEmail = require("../utils/sendEmail");

// ==========================================
// Send Monthly Report
// ==========================================

const sendReport = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    const expenses = await Expense.find({
      user: req.user._id,
    });

    const income = await Income.find({
      user: req.user._id,
    });

    const budget = await Budget.findOne({
      user: req.user._id,
    });

    const totalExpense = expenses.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    const totalIncome = income.reduce(
      (sum, item) => sum + item.amount,
      0
    );

    const balance =
      totalIncome - totalExpense;

    const budgetUsed = budget
      ? (
          (totalExpense / budget.limit) *
          100
        ).toFixed(1)
      : "N/A";

    const html = `
    <div style="font-family:Arial;padding:30px">

      <h1 style="color:#4F46E5">
        ExpenseAI Report
      </h1>

      <hr/>

      <h2>Hello ${user.name},</h2>

      <p>
        Here's your latest financial summary.
      </p>

      <table
        style="
        border-collapse:collapse;
        width:100%;
        margin-top:20px;
        "
      >

        <tr>
          <td><b>Total Income</b></td>
          <td>₹${totalIncome.toLocaleString()}</td>
        </tr>

        <tr>
          <td><b>Total Expense</b></td>
          <td>₹${totalExpense.toLocaleString()}</td>
        </tr>

        <tr>
          <td><b>Balance</b></td>
          <td>₹${balance.toLocaleString()}</td>
        </tr>

        <tr>
          <td><b>Budget Used</b></td>
          <td>${budgetUsed}%</td>
        </tr>

      </table>

      <br/>

      <h3>Keep tracking your expenses 🚀</h3>

      <p>
        Thank you for using ExpenseAI.
      </p>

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
      message: error.message,
    });
  }
};

module.exports = {
  sendReport,
};