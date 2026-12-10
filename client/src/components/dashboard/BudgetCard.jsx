import { useState } from "react";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";

import {
  createBudget,
  updateBudget,
  deleteBudget,
} from "../../services/budgetAPI";

function BudgetCard({ budget, onBudgetUpdated }) {
  const [draftLimit, setDraftLimit] = useState(null);
  const [saving, setSaving] = useState(false);

  const limitValue =
    draftLimit !== null ? draftLimit : budget?.limit ?? "";

  const saveBudget = async () => {
    const numericLimit = Number(limitValue);

    if (!limitValue || Number.isNaN(numericLimit) || numericLimit <= 0) {
      return toast.error("Enter a valid budget");
    }

    try {
      setSaving(true);

      if (budget) {
        await updateBudget(budget._id, numericLimit);
        toast.success("Budget Updated");
      } else {
        await createBudget(numericLimit);
        toast.success("Budget Created");
      }

      setDraftLimit(null);
      if (onBudgetUpdated) {
        await onBudgetUpdated();
      }
    } catch (err) {
      console.error(err);
      toast.error(
        err.response?.data?.message || "Something went wrong"
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!budget) return;
    if (!window.confirm("Delete this month's budget?")) return;

    try {
      setSaving(true);
      await deleteBudget(budget._id);
      toast.success("Budget Deleted");
      setDraftLimit("");
      if (onBudgetUpdated) {
        await onBudgetUpdated();
      }
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete budget");
    } finally {
      setSaving(false);
    }
  };

  const spent = Number(budget?.spent || 0);
  const remaining =
    budget?.remaining ?? Number(limitValue || 0);
  const progress = Number(budget?.progress || 0);

  let color = "bg-green-500";
  if (progress >= 70) color = "bg-yellow-500";
  if (progress >= 90) color = "bg-red-500";

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-xl font-bold text-slate-800 dark:text-white">
          Monthly Budget
        </h2>

        {budget && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={saving}
            title="Delete Budget"
            className="p-2 rounded-lg text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40 transition"
          >
            <Trash2 size={18} />
          </button>
        )}
      </div>

      <input
        type="number"
        min="1"
        placeholder="Enter Monthly Budget"
        value={limitValue}
        onChange={(e) => setDraftLimit(e.target.value)}
        className="w-full border rounded-xl p-3"
      />

      <button
        type="button"
        onClick={saveBudget}
        disabled={saving}
        className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl py-3 font-semibold transition"
      >
        {saving
          ? "Saving..."
          : budget
          ? "Update Budget"
          : "Save Budget"}
      </button>

      {budget && (
        <div className="mt-6">
          <div className="flex justify-between text-sm mb-2 text-slate-700 dark:text-slate-300">
            <span>Spent</span>
            <span>₹{spent.toLocaleString("en-IN")}</span>
          </div>

          <div className="w-full bg-slate-200 dark:bg-slate-800 rounded-full h-3 overflow-hidden">
            <div
              className={`${color} h-3 rounded-full transition-all duration-500`}
              style={{
                width: `${Math.min(progress, 100)}%`,
              }}
            />
          </div>

          <div className="flex justify-between mt-2 text-sm text-slate-600 dark:text-slate-400">
            <span>{progress.toFixed(0)}%</span>

            <span
              className={
                remaining < 0
                  ? "text-red-600 dark:text-red-400 font-semibold"
                  : ""
              }
            >
              {remaining < 0
                ? `Over by ₹${Math.abs(remaining).toLocaleString("en-IN")}`
                : `Remaining ₹${remaining.toLocaleString("en-IN")}`}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default BudgetCard;
