import { Pencil, Trash2 } from "lucide-react";

function IncomeTable({
  income,
  editIncome,
  deleteIncome,
}) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">

      <h2 className="text-2xl font-semibold mb-6">
        Income History
      </h2>

      {income.length === 0 ? (
        <div className="text-center py-10 text-gray-500">
          No income records found.
        </div>
      ) : (
        <div className="overflow-x-auto">

          <table className="w-full">

            <thead>

              <tr className="border-b">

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
                  className="border-b hover:bg-gray-50"
                >

                  <td className="py-4">
                    {item.title}
                  </td>

                  <td>{item.source}</td>

                  <td className="font-semibold text-green-600">
                    ₹{item.amount.toLocaleString()}
                  </td>

                  <td>
                    {new Date(item.date).toLocaleDateString()}
                  </td>

                  <td>

                    <div className="flex justify-center gap-3">

                      <button
                        onClick={() => editIncome(item)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => deleteIncome(item._id)}
                        className="text-red-600 hover:text-red-800"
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