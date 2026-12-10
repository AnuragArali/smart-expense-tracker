import * as XLSX from "xlsx";
import { saveAs } from "file-saver";

const exportExcel = (expenses, income) => {
  const expenseRows = expenses.map((expense) => ({
    Type: "Expense",
    Title: expense.title,
    Category: expense.category,
    Amount: expense.amount,
    Date: new Date(expense.date).toLocaleDateString("en-IN"),
    Note: expense.note || "",
  }));

  const incomeRows = income.map((item) => ({
    Type: "Income",
    Title: item.source || item.title,
    Category: item.category || "Income",
    Amount: item.amount,
    Date: new Date(item.date).toLocaleDateString("en-IN"),
    Note: item.note || "",
  }));

  const data = [...incomeRows, ...expenseRows];

  const worksheet = XLSX.utils.json_to_sheet(data);

  const workbook = XLSX.utils.book_new();

  XLSX.utils.book_append_sheet(
    workbook,
    worksheet,
    "Transactions"
  );

  const excelBuffer = XLSX.write(workbook, {
    bookType: "xlsx",
    type: "array",
  });

  const file = new Blob([excelBuffer], {
    type:
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8",
  });

  saveAs(file, "ExpenseTracker_Report.xlsx");
};

export default exportExcel;