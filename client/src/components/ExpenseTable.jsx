import { FaEdit, FaTrash, FaCalendarAlt } from "react-icons/fa";

function ExpenseTable({ expenses, deleteExpense, editExpense }) {
  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
          Recent Expenses
        </h2>

        <span className="bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-semibold">
          {expenses.length} Expense{expenses.length !== 1 ? "s" : ""}
        </span>
      </div>

      {expenses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <h2 className="text-5xl mb-4">📭</h2>

          <p className="text-lg text-slate-500 dark:text-slate-400">
            No expenses found.
          </p>

          <p className="text-sm text-slate-400 mt-2">
            Add your first expense to get started.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
                <th className="text-left px-4 py-3">Title</th>
                <th className="text-left px-4 py-3">Amount</th>
                <th className="text-left px-4 py-3">Category</th>
                <th className="text-left px-4 py-3">Date</th>
                <th className="text-center px-4 py-3">Actions</th>
              </tr>
            </thead>

            <tbody>
              {expenses.map((expense) => (
                <tr
                  key={expense._id}
                  className="border-b border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition duration-200"
                >
                  <td className="px-4 py-4">
                    <p className="font-semibold text-slate-800 dark:text-white">
                      {expense.title}
                    </p>

                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      {expense.note || "No note"}
                    </p>
                  </td>

                  <td className="px-4 py-4 font-bold text-red-600 dark:text-red-400">
                    ₹{Number(expense.amount || 0).toLocaleString("en-IN")}
                  </td>

                  <td className="px-4 py-4">
                    <span className="bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full text-sm font-medium">
                      {expense.category}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                      <FaCalendarAlt className="text-slate-400" />
                      {new Date(expense.date).toLocaleDateString("en-IN")}
                    </div>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => editExpense(expense)}
                        className="bg-yellow-100 dark:bg-yellow-900/40 text-yellow-700 dark:text-yellow-300 p-2 rounded-lg hover:bg-yellow-500 hover:text-white transition"
                        title="Edit Expense"
                      >
                        <FaEdit />
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteExpense(expense._id)}
                        className="bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-300 p-2 rounded-lg hover:bg-red-600 hover:text-white transition"
                        title="Delete Expense"
                      >
                        <FaTrash />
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

export default ExpenseTable;
