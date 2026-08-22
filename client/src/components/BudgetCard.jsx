import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import {
  Wallet,
  Pencil,
  Trash2,
  IndianRupee,
} from "lucide-react";

import {
  createBudget,
  updateBudget,
  deleteBudget,
} from "../../services/budgetAPI";

function BudgetCard({
  budget,
  onBudgetUpdated,
}) {
  const [limit, setLimit] = useState("");
  const [editing, setEditing] = useState(false);

  useEffect(() => {
    if (budget) {
      setLimit(budget.limit);
    } else {
      setLimit("");
    }
  }, [budget]);

  const handleSave = async () => {
    if (!limit || Number(limit) <= 0) {
      return toast.error("Enter a valid budget");
    }

    try {
      if (budget) {
        await updateBudget(
          budget._id,
          Number(limit)
        );

        toast.success("Budget Updated");
      } else {
        await createBudget(Number(limit));

        toast.success("Budget Created");
      }

      setEditing(false);

      if (onBudgetUpdated) {
        await onBudgetUpdated();
      }
    } catch (err) {
      console.error(err);

      toast.error(
        err.response?.data?.message ||
          "Something went wrong"
      );
    }
  };

  const handleDelete = async () => {
    if (!budget) return;

    if (
      !window.confirm(
        "Delete this month's budget?"
      )
    ) {
      return;
    }

    try {
      await deleteBudget(budget._id);

      toast.success("Budget Deleted");

      setEditing(false);
      setLimit("");

      if (onBudgetUpdated) {
        await onBudgetUpdated();
      }
    } catch (err) {
      console.error(err);
      toast.error("Delete Failed");
    }
  };

  const spent = budget?.spent || 0;
  const remaining = budget?.remaining || 0;
  const progress = budget?.progress || 0;

  let color = "bg-green-500";
  let badge = "Safe";

  if (progress >= 70) {
    color = "bg-yellow-500";
    badge = "Warning";
  }

  if (progress >= 90) {
    color = "bg-red-500";
    badge = "Danger";
  }

  if (progress >= 100) {
    color = "bg-red-700";
    badge = "Exceeded";
  }

  return (
    <div
      className="
        bg-white
        dark:bg-slate-900
        border
        border-slate-200
        dark:border-slate-800
        rounded-2xl
        shadow-lg
        p-6
        transition-all
        duration-300
      "
    >

      {/* Header */}

      <div className="flex justify-between items-center">

        <div className="flex items-center gap-3">

          <div
            className="
              p-2.5
              rounded-xl
              bg-indigo-100
              dark:bg-indigo-500/10
            "
          >
            <Wallet
              className="
                text-indigo-600
                dark:text-indigo-400
              "
              size={24}
            />
          </div>

          <div>
            <h2
              className="
                text-xl
                font-bold
                text-slate-800
                dark:text-white
              "
            >
              Monthly Budget
            </h2>

            <p className="
              text-xs
              text-slate-500
              dark:text-slate-400
              mt-1
            ">
              Track your monthly spending
            </p>
          </div>

        </div>

        {budget && (
          <span
            className={`
              px-3
              py-1
              rounded-full
              text-white
              text-xs
              font-semibold
              shadow-sm
              ${color}
            `}
          >
            {badge}
          </span>
        )}

      </div>

      {/* Create / Edit */}

      {!budget || editing ? (
        <div className="mt-6">

          <label
            className="
              block
              text-sm
              font-medium
              text-slate-600
              dark:text-slate-300
              mb-2
            "
          >
            Monthly Budget Limit
          </label>

          <div className="relative">

            <IndianRupee
              size={18}
              className="
                absolute
                left-4
                top-1/2
                -translate-y-1/2
                text-slate-400
              "
            />

            <input
              type="number"
              value={limit}
              placeholder="Enter Monthly Budget"
              onChange={(e) =>
                setLimit(e.target.value)
              }
              className="
                w-full
                border
                border-slate-200
                dark:border-slate-700
                bg-white
                dark:bg-slate-800
                text-slate-800
                dark:text-white
                placeholder-slate-400
                rounded-xl
                p-3
                pl-11
                outline-none
                focus:ring-2
                focus:ring-indigo-500
                transition-all
              "
            />

          </div>

          <button
            onClick={handleSave}
            className="
              mt-4
              w-full
              bg-indigo-600
              hover:bg-indigo-700
              text-white
              py-3
              rounded-xl
              font-semibold
              shadow-lg
              shadow-indigo-500/20
              hover:-translate-y-0.5
              transition-all
              duration-300
            "
          >
            {budget
              ? "Update Budget"
              : "Save Budget"}
          </button>

          {editing && (
            <button
              onClick={() => {
                setEditing(false);
                setLimit(budget.limit);
              }}
              className="
                mt-3
                w-full
                bg-slate-100
                dark:bg-slate-800
                hover:bg-slate-200
                dark:hover:bg-slate-700
                text-slate-700
                dark:text-slate-200
                py-3
                rounded-xl
                font-medium
                transition-all
              "
            >
              Cancel
            </button>
          )}

        </div>
      ) : (
        <>
          {/* Summary Cards */}

          <div className="mt-6 grid grid-cols-3 gap-3">

            {/* Budget */}

            <div
              className="
                bg-slate-100
                dark:bg-slate-800
                rounded-xl
                p-4
                text-center
                border
                border-transparent
                dark:border-slate-700
              "
            >

              <IndianRupee
                size={20}
                className="
                  mx-auto
                  text-green-600
                  dark:text-green-400
                "
              />

              <p className="
                text-xs
                text-slate-500
                dark:text-slate-400
                mt-2
              ">
                Budget
              </p>

              <h3 className="
                font-bold
                text-slate-800
                dark:text-white
                mt-1
              ">
                ₹{budget.limit.toLocaleString("en-IN")}
              </h3>

            </div>

            {/* Spent */}

            <div
              className="
                bg-slate-100
                dark:bg-slate-800
                rounded-xl
                p-4
                text-center
                border
                border-transparent
                dark:border-slate-700
              "
            >

              <IndianRupee
                size={20}
                className="
                  mx-auto
                  text-red-500
                  dark:text-red-400
                "
              />

              <p className="
                text-xs
                text-slate-500
                dark:text-slate-400
                mt-2
              ">
                Spent
              </p>

              <h3 className="
                font-bold
                text-slate-800
                dark:text-white
                mt-1
              ">
                ₹{spent.toLocaleString("en-IN")}
              </h3>

            </div>

            {/* Remaining */}

            <div
              className="
                bg-slate-100
                dark:bg-slate-800
                rounded-xl
                p-4
                text-center
                border
                border-transparent
                dark:border-slate-700
              "
            >

              <IndianRupee
                size={20}
                className="
                  mx-auto
                  text-indigo-600
                  dark:text-indigo-400
                "
              />

              <p className="
                text-xs
                text-slate-500
                dark:text-slate-400
                mt-2
              ">
                Remaining
              </p>

              <h3
                className={`
                  font-bold
                  mt-1
                  ${
                    remaining >= 0
                      ? "text-slate-800 dark:text-white"
                      : "text-red-600 dark:text-red-400"
                  }
                `}
              >
                ₹{remaining.toLocaleString("en-IN")}
              </h3>

            </div>

          </div>

          {/* Progress */}

          <div className="mt-6">

            <div className="
              flex
              justify-between
              text-sm
              mb-2
            ">

              <span className="
                font-medium
                text-slate-700
                dark:text-slate-300
              ">
                {progress.toFixed(1)}% used
              </span>

              <span className="
                text-slate-500
                dark:text-slate-400
              ">
                ₹{remaining.toLocaleString("en-IN")} left
              </span>

            </div>

            <div
              className="
                w-full
                bg-slate-200
                dark:bg-slate-700
                rounded-full
                h-4
                overflow-hidden
              "
            >

              <div
                className={`
                  ${color}
                  h-4
                  rounded-full
                  transition-all
                  duration-700
                `}
                style={{
                  width: `${Math.min(
                    progress,
                    100
                  )}%`,
                }}
              />

            </div>

          </div>

          {/* Actions */}

          <div className="flex gap-3 mt-6">

            <button
              onClick={() =>
                setEditing(true)
              }
              className="
                flex-1
                bg-indigo-600
                hover:bg-indigo-700
                text-white
                py-3
                rounded-xl
                flex
                justify-center
                items-center
                gap-2
                font-semibold
                shadow-lg
                shadow-indigo-500/20
                hover:-translate-y-0.5
                transition-all
                duration-300
              "
            >
              <Pencil size={18} />
              Edit
            </button>

            <button
              onClick={handleDelete}
              className="
                flex-1
                bg-red-600
                hover:bg-red-700
                text-white
                py-3
                rounded-xl
                flex
                justify-center
                items-center
                gap-2
                font-semibold
                shadow-lg
                shadow-red-500/20
                hover:-translate-y-0.5
                transition-all
                duration-300
              "
            >
              <Trash2 size={18} />
              Delete
            </button>

          </div>
        </>
      )}

    </div>
  );
}

export default BudgetCard;