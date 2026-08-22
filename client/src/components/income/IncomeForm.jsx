import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  addIncome,
  updateIncome,
} from "../../services/api";

function IncomeForm({
  fetchIncome,
  editingIncome,
  setEditingIncome,
}) {
  const [form, setForm] = useState({
    title: "",
    amount: "",
    source: "Salary",
    date: "",
    note: "",
  });

  useEffect(() => {
    if (editingIncome) {
      setForm({
        title: editingIncome.title,
        amount: editingIncome.amount,
        source: editingIncome.source,
        date: editingIncome.date
          ? editingIncome.date.substring(0, 10)
          : "",
        note: editingIncome.note || "",
      });
    }
  }, [editingIncome]);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const clearForm = () => {
    setForm({
      title: "",
      amount: "",
      source: "Salary",
      date: "",
      note: "",
    });

    setEditingIncome(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingIncome) {
        await updateIncome(editingIncome._id, form);

        toast.success("Income updated successfully");
      } else {
        await addIncome(form);

        toast.success("Income added successfully");
      }

      clearForm();

      fetchIncome();
    } catch (error) {
      console.error(error);

      toast.error("Operation failed");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-2xl font-semibold mb-6">
        {editingIncome ? "Edit Income" : "Add Income"}
      </h2>

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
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
            className="flex-1 bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition"
          >
            {editingIncome ? "Update Income" : "Save Income"}
          </button>

          {editingIncome && (
            <button
              type="button"
              onClick={clearForm}
              className="flex-1 bg-gray-300 py-3 rounded-xl hover:bg-gray-400 transition"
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