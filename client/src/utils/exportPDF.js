import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const exportPDF = (
  expenses,
  income,
  aiInsights
) => {
  const doc = new jsPDF();

  const totalExpense = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const totalIncome = income.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const balance = totalIncome - totalExpense;

  doc.setFontSize(22);

  doc.text(
    "Expense Tracker Report",
    14,
    18
  );

  doc.setFontSize(12);

  doc.text(
    `Generated: ${new Date().toLocaleDateString()}`,
    14,
    30
  );

  doc.text(
    `Total Income: ₹${totalIncome}`,
    14,
    42
  );

  doc.text(
    `Total Expense: ₹${totalExpense}`,
    14,
    50
  );

  doc.text(
    `Balance: ₹${balance}`,
    14,
    58
  );

  autoTable(doc, {
    startY: 70,
    head: [["Title", "Category", "Amount"]],
    body: expenses.map((expense) => [
      expense.title,
      expense.category,
      `₹${expense.amount}`,
    ]),
  });

  let currentY =
    doc.lastAutoTable.finalY + 15;

  doc.setFontSize(16);

  doc.text(
    "AI Financial Summary",
    14,
    currentY
  );

  currentY += 10;

  doc.setFontSize(11);

  doc.text(
    aiInsights?.summary ||
      "No AI Summary",
    14,
    currentY
  );

  doc.save("Expense_Report.pdf");
};

export default exportPDF;