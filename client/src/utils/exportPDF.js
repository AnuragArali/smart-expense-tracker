import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const exportPDF = (expenses, income, aiInsights) => {
  const doc = new jsPDF();

  const totalExpense = expenses.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const totalIncome = income.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const balance = totalIncome - totalExpense;

  doc.setFontSize(22);
  doc.text("Expense Tracker Report", 14, 18);

  doc.setFontSize(12);
  doc.text(`Generated: ${new Date().toLocaleDateString("en-IN")}`, 14, 30);
  doc.text(`Total Income: Rs. ${totalIncome.toLocaleString("en-IN")}`, 14, 42);
  doc.text(`Total Expense: Rs. ${totalExpense.toLocaleString("en-IN")}`, 14, 50);
  doc.text(`Balance: Rs. ${balance.toLocaleString("en-IN")}`, 14, 58);

  autoTable(doc, {
    startY: 70,
    head: [["Title", "Category", "Amount", "Date"]],
    body: expenses.map((expense) => [
      expense.title,
      expense.category,
      `Rs. ${Number(expense.amount || 0).toLocaleString("en-IN")}`,
      expense.date
        ? new Date(expense.date).toLocaleDateString("en-IN")
        : "",
    ]),
  });

  let currentY = (doc.lastAutoTable?.finalY || 70) + 15;
  if (currentY > 260) {
    doc.addPage();
    currentY = 20;
  }

  doc.setFontSize(16);
  doc.text("AI Financial Summary", 14, currentY);
  currentY += 10;

  doc.setFontSize(11);
  const summaryText = aiInsights?.summary || "No AI Summary";
  const wrappedSummary = doc.splitTextToSize(summaryText, 180);
  doc.text(wrappedSummary, 14, currentY);

  doc.save("Expense_Report.pdf");
};

export default exportPDF;
