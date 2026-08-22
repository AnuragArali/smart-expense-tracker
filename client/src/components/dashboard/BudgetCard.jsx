import { useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  getBudget,
  createBudget,
  updateBudget,
} from "../../services/budgetAPI";

function BudgetCard() {
  const [budget, setBudget] = useState(null);
  const [limit, setLimit] = useState("");

  const fetchBudget = async () => {
    try {
      const res = await getBudget();

      setBudget(res.data);

      if (res.data) {
        setLimit(res.data.limit);
      }
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchBudget();
  }, []);

  const saveBudget = async () => {
    try {
      if (!limit || limit <= 0) {
        return toast.error("Enter a valid budget");
      }

      if (budget) {
        await updateBudget(
          budget._id,
          Number(limit)
        );

        toast.success("Budget Updated");
      } else {
        await createBudget(
          Number(limit)
        );

        toast.success("Budget Created");
      }

      fetchBudget();

    } catch (err) {
      console.error(err);

      toast.error(
        err.response?.data?.message ||
        "Something went wrong"
      );
    }
  };

  const spent = budget?.spent || 0;

  const remaining =
    budget?.remaining ??
    Number(limit || 0);

  const progress =
    budget?.progress || 0;

  let color = "bg-green-500";

  if (progress >= 70)
    color = "bg-yellow-500";

  if (progress >= 90)
    color = "bg-red-500";

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-xl font-bold mb-5">
        Monthly Budget
      </h2>

      <input
        type="number"
        placeholder="Enter Monthly Budget"
        value={limit}
        onChange={(e) =>
          setLimit(e.target.value)
        }
        className="w-full border rounded-xl p-3"
      />

      <button
        onClick={saveBudget}
        className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl py-3"
      >
        {budget ? "Update Budget" : "Save Budget"}
      </button>

      {budget && (
        <>

          <div className="mt-6">

            <div className="flex justify-between text-sm mb-2">
              <span>Spent</span>
              <span>
                ₹{spent.toLocaleString()}
              </span>
            </div>

            <div className="w-full bg-gray-200 rounded-full h-3">

              <div
                className={`${color} h-3 rounded-full`}
                style={{
                  width: `${Math.min(progress,100)}%`,
                }}
              />

            </div>

            <div className="flex justify-between mt-2 text-sm">

              <span>
                {progress.toFixed(0)}%
              </span>

              <span>
                Remaining ₹
                {remaining.toLocaleString()}
              </span>

            </div>

          </div>

        </>
      )}

    </div>
  );
}

export default BudgetCard;