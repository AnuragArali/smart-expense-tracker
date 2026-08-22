import { useState, useEffect } from "react";
import API from "../services/api";
import toast from "react-hot-toast";
import ReceiptScanner from "./ReceiptScanner";

function ExpenseForm({
  fetchExpenses,
  editingExpense,
  setEditingExpense,
}) {
  const [expense, setExpense] = useState({
    title: "",
    amount: "",
    category: "Food",
    date: "",
    note: "",
  });

  useEffect(() => {
    if (editingExpense) {
      setExpense({
        title: editingExpense.title,
        amount: editingExpense.amount,
        category: editingExpense.category,
        date: editingExpense.date
          ? editingExpense.date.substring(0, 10)
          : "",
        note: editingExpense.note || "",
      });
    }
  }, [editingExpense]);

  const handleChange = (e) => {
    setExpense({
      ...expense,
      [e.target.name]: e.target.value,
    });
  };

  const resetForm = () => {
    setExpense({
      title: "",
      amount: "",
      category: "Food",
      date: "",
      note: "",
    });

    setEditingExpense(null);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    if (editingExpense) {
      await API.put(
        `/expenses/${editingExpense._id}`,
        expense
      );

      toast.success("Expense updated successfully");
    } else {
      await API.post(
        "/expenses",
        expense
      );

      toast.success("Expense added successfully");
    }

    // Wait until latest expenses are fetched
    await fetchExpenses();

    // Reset form after refresh
    resetForm();

  } catch (error) {
    console.error(error);

    toast.error(
      error.response?.data?.message ||
      "Operation failed"
    );
  }
};

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-2xl font-bold mb-5">
        {editingExpense ? "Edit Expense" : "Add Expense"}
      </h2>

      {/* Receipt Scanner */}

      <ReceiptScanner
        setForm={setExpense}
      />

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >

        <input
          type="text"
          name="title"
          placeholder="Expense Title"
          value={expense.title}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />

        <input
          type="number"
          name="amount"
          placeholder="Amount"
          value={expense.amount}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />

        <select
          name="category"
          value={expense.category}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Shopping</option>
          <option>Education</option>
          <option>Entertainment</option>
          <option>Health</option>
          <option>Bills</option>
          <option>Other</option>
        </select>

        <input
          type="date"
          name="date"
          value={expense.date}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          required
        />

        <textarea
          name="note"
          placeholder="Note"
          value={expense.note}
          onChange={handleChange}
          className="w-full border rounded-lg p-3"
          rows={4}
        />

        <div className="flex gap-3">

          <button
            type="submit"
            className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition"
          >
            {editingExpense
              ? "Update Expense"
              : "Add Expense"}
          </button>

          {editingExpense && (
            <button
              type="button"
              onClick={resetForm}
              className="px-5 bg-gray-200 rounded-xl hover:bg-gray-300 transition"
            >
              Cancel
            </button>
          )}

        </div>

      </form>

    </div>
  );
}

export default ExpenseForm;