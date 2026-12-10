import { useState } from "react";
import toast from "react-hot-toast";
import { addIncome, updateIncome } from "../../services/api";

const createInitialIncome = (editingIncome) => {
  if (editingIncome) {
    return {
      title: editingIncome.title || "",
      amount: editingIncome.amount ?? "",
      source: editingIncome.source || "Salary",
      date: editingIncome.date ? editingIncome.date.substring(0, 10) : "",
      note: editingIncome.note || "",
    };
  }

  return {
    title: "",
    amount: "",
    source: "Salary",
    date: "",
    note: "",
  };
};

function IncomeForm({ fetchIncome, editingIncome, setEditingIncome }) {
  const [form, setForm] = useState(() => createInitialIncome(editingIncome));
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const clearForm = () => {
    setForm(createInitialIncome(null));
    setEditingIncome(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSubmitting(true);

      const payload = {
        ...form,
        amount: Number(form.amount),
      };

      if (editingIncome) {
        await updateIncome(editingIncome._id, payload);
        toast.success("Income updated successfully");
      } else {
        await addIncome(payload);
        toast.success("Income added successfully");
      }

      clearForm();
      await fetchIncome();
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Operation failed");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold mb-6 text-slate-800 dark:text-white">
        {editingIncome ? "Edit Income" : "Add Income"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="title"
          placeholder="Income Title"
          value={form.title}
          onChange={handleChange}
          className="w-full border rounded-xl p-3"
          required
        />

        <input
          type="number"
          name="amount"
          min="0"
          step="any"
          placeholder="Amount"
          value={form.amount}
          onChange={handleChange}
          className="w-full border rounded-xl p-3"
          required
        />

        <select
          name="source"
          value={form.source}
          onChange={handleChange}
          className="w-full border rounded-xl p-3"
        >
          <option>Salary</option>
          <option>Freelance</option>
          <option>Business</option>
          <option>Investment</option>
          <option>Gift</option>
          <option>Other</option>
        </select>

        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          className="w-full border rounded-xl p-3"
        />

        <textarea
          name="note"
          placeholder="Note"
          value={form.note}
          onChange={handleChange}
          className="w-full border rounded-xl p-3"
          rows={4}
        />

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 disabled:opacity-50 transition"
          >
            {submitting
              ? "Saving..."
              : editingIncome
              ? "Update Income"
              : "Save Income"}
          </button>

          {editingIncome && (
            <button
              type="button"
              onClick={clearForm}
              className="flex-1 bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-white py-3 rounded-xl hover:bg-slate-300 dark:hover:bg-slate-600 transition"
            >
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default IncomeForm;
