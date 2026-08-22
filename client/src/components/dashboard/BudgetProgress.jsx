import { useEffect, useState } from "react";
import { getCurrentBudget } from "../../services/api";

function BudgetProgress({ expenses }) {
  const [budget, setBudget] = useState(0);

  useEffect(() => {
    const fetchBudget = async () => {
      try {
        const res = await getCurrentBudget();

        if (res.data) {
          setBudget(res.data.amount);
        }
      } catch (error) {
        console.error(error);
      }
    };

    fetchBudget();
  }, []);

  const totalExpense = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  const percentage =
    budget > 0
      ? Math.min((totalExpense / budget) * 100, 100)
      : 0;

  const remaining = Math.max(
    budget - totalExpense,
    0
  );

  let progressColor = "bg-green-500";

  if (percentage >= 80) {
    progressColor = "bg-red-500";
  } else if (percentage >= 60) {
    progressColor = "bg-yellow-500";
  }

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <div className="flex justify-between items-center mb-4">

        <h2 className="text-2xl font-bold">
          Monthly Budget
        </h2>

        <span className="font-semibold text-indigo-600">
          {percentage.toFixed(0)}%
        </span>

      </div>

      <div className="flex justify-between mb-3 text-slate-600">

        <span>
          ₹{totalExpense.toLocaleString()}
        </span>

        <span>
          ₹{budget.toLocaleString()}
        </span>

      </div>

      <div className="w-full bg-slate-200 rounded-full h-4">

        <div
          className={`${progressColor} h-4 rounded-full transition-all duration-700`}
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

      <div className="flex justify-between mt-4 text-sm">

        <span className="text-slate-500">
          Remaining
        </span>

        <span className="font-semibold">
          ₹{remaining.toLocaleString()}
        </span>

      </div>

    </div>
  );
}

export default BudgetProgress;