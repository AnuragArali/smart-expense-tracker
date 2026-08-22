import {
  FaEdit,
  FaTrash,
  FaCalendarAlt,
} from "react-icons/fa";

function ExpenseTable({
  expenses,
  deleteExpense,
  editExpense,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          Recent Expenses
        </h2>

        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
          {expenses.length} Expense{expenses.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Empty State */}
      {expenses.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16">
          <h2 className="text-5xl mb-4">📭</h2>

          <p className="text-lg text-gray-500">
            No expenses found.
          </p>

          <p className="text-sm text-gray-400 mt-2">
            Add your first expense to get started.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">

            <thead>
              <tr className="bg-gray-100 text-gray-700">

                <th className="text-left px-4 py-3">
                  Title
                </th>

                <th className="text-left px-4 py-3">
                  Amount
                </th>

                <th className="text-left px-4 py-3">
                  Category
                </th>

                <th className="text-left px-4 py-3">
                  Date
                </th>

                <th className="text-center px-4 py-3">
                  Actions
                </th>

              </tr>
            </thead>

            <tbody>

              {expenses.map((expense) => (
                <tr
                  key={expense._id}
                  className="border-b hover:bg-gray-50 transition duration-200"
                >

                  {/* Title */}
                  <td className="px-4 py-4">
                    <p className="font-semibold text-gray-800">
                      {expense.title}
                    </p>

                    <p className="text-sm text-gray-500">
                      {expense.note || "No note"}
                    </p>
                  </td>

                  {/* Amount */}
                  <td className="px-4 py-4 font-bold text-green-600">
                    ₹{expense.amount}
                  </td>

                  {/* Category */}
                  <td className="px-4 py-4">
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                      {expense.category}
                    </span>
                  </td>

                  {/* Date */}
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-2 text-gray-600">
                      <FaCalendarAlt className="text-gray-400" />

                      {new Date(expense.date).toLocaleDateString()}
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-4">
                    <div className="flex justify-center gap-3">

                      {/* Edit */}
                      <button
                        onClick={() => editExpense(expense)}
                        className="bg-yellow-100 text-yellow-700 p-2 rounded-lg hover:bg-yellow-500 hover:text-white transition"
                        title="Edit Expense"
                      >
                        <FaEdit />
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => deleteExpense(expense._id)}
                        className="bg-red-100 text-red-600 p-2 rounded-lg hover:bg-red-600 hover:text-white transition"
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