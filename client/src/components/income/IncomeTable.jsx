import { Pencil, Trash2 } from "lucide-react";

function IncomeTable({ income, editIncome, deleteIncome }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6">
      <h2 className="text-2xl font-semibold mb-6 text-slate-800 dark:text-white">
        Income History
      </h2>

      {income.length === 0 ? (
        <div className="text-center py-10 text-slate-500 dark:text-slate-400">
          No income records found.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200">
                <th className="text-left py-3">Title</th>
                <th className="text-left py-3">Source</th>
                <th className="text-left py-3">Amount</th>
                <th className="text-left py-3">Date</th>
                <th className="text-center py-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {income.map((item) => (
                <tr
                  key={item._id}
                  className="border-b border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50"
                >
                  <td className="py-4 text-slate-800 dark:text-white">
                    {item.title}
                  </td>

                  <td className="text-slate-600 dark:text-slate-300">
                    {item.source}
                  </td>

                  <td className="font-semibold text-green-600 dark:text-green-400">
                    ₹{Number(item.amount || 0).toLocaleString("en-IN")}
                  </td>

                  <td className="text-slate-600 dark:text-slate-300">
                    {new Date(item.date).toLocaleDateString("en-IN")}
                  </td>

                  <td>
                    <div className="flex justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => editIncome(item)}
                        className="text-blue-600 dark:text-blue-400 hover:text-blue-800"
                        title="Edit Income"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteIncome(item._id)}
                        className="text-red-600 dark:text-red-400 hover:text-red-800"
                        title="Delete Income"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default IncomeTable;
