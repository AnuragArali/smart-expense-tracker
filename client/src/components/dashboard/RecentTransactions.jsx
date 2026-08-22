import { ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

function RecentTransactions({ expenses }) {
  const navigate = useNavigate();

  const recentExpenses = [...expenses]
    .sort(
      (a, b) =>
        new Date(b.createdAt) -
        new Date(a.createdAt)
    )
    .slice(0, 5);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          Recent Transactions
        </h2>

        <button
          onClick={() => navigate("/expenses")}
          className="text-indigo-600 font-semibold hover:text-indigo-800 hover:underline transition"
        >
          View All
        </button>

      </div>

      {recentExpenses.length === 0 ? (

        <div className="text-center py-10 text-slate-500">
          No transactions available.
        </div>

      ) : (

        <div className="space-y-4">

          {recentExpenses.map((expense) => (

            <div
              key={expense._id}
              className="flex justify-between items-center border border-slate-200 rounded-xl p-4 hover:shadow-md transition"
            >

              <div className="flex items-center gap-4">

                <div className="bg-red-100 text-red-600 p-3 rounded-xl">

                  <ArrowUpRight size={22} />

                </div>

                <div>

                  <h3 className="font-semibold text-lg">
                    {expense.title}
                  </h3>

                  <p className="text-sm text-slate-500">
                    {expense.category}
                  </p>

                  <p className="text-xs text-slate-400 mt-1">
                    {new Date(expense.date).toLocaleDateString("en-IN")}
                  </p>

                </div>

              </div>

              <div className="text-right">

                <p className="text-red-600 font-bold text-lg">
                  - ₹{expense.amount.toLocaleString()}
                </p>

              </div>

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default RecentTransactions;