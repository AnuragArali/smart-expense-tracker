import { useState } from "react";
import API from "../services/api";
import toast from "react-hot-toast";
import ReceiptScanner from "./ReceiptScanner";

const createInitialExpense = (editingExpense) => {
  if (editingExpense) {
    return {
      title: editingExpense.title || "",
      amount: editingExpense.amount ?? "",
      category: editingExpense.category || "Food",
      date: editingExpense.date ? editingExpense.date.substring(0, 10) : "",
      note: editingExpense.note || "",
    };
  }

  return {
    title: "",
    amount: "",
    category: "Food",
    date: "",
    note: "",
  };
};

function ExpenseForm({
  fetchExpenses,
  editingExpense,
  setEditingExpense,
}) {
  const [expense, setExpense] = useState(() =>
    createInitialExpense(editingExpense)
  );
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setExpense((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const resetForm = () => {
    setExpense(createInitialExpense(null));
    setEditingExpense(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      const payload = {
        ...expense,
        amount: Number(expense.amount),
      };

      if (editingExpense) {
        await API.put(`/expenses/${editingExpense._id}`, payload);
        toast.success("Expense updated successfully");
      } else {
        await API.post("/expenses", payload);
        toast.success("Expense added successfully");
      }

      await fetchExpenses();
      resetForm();
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Operation failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-5 text-slate-800 dark:text-white">
        {editingExpense ? "Edit Expense" : "Add Expense"}
      </h2>

      <ReceiptScanner setForm={setExpense} />

      <form onSubmit={handleSubmit} className="space-y-4">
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
          min="0"
          step="any"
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
            disabled={submitting}
            className="flex-1 bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 disabled:opacity-50 transition"
          >
            {submitting
              ? "Saving..."
              : editingExpense
              ? "Update Expense"
              : "Add Expense"}
          </button>

          {editingExpense && (
            <button
              type="button"
              onClick={resetForm}
              className="px-5 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white rounded-xl hover:bg-slate-300 dark:hover:bg-slate-600 transition"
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
