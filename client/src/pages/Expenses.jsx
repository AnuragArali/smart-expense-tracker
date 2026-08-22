import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../services/api";
import { ReceiptText } from "lucide-react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import SearchBar from "../components/SearchBar";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseTable from "../components/ExpenseTable";

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);

  const [filters, setFilters] = useState({
    search: "",
    category: "All",
    dateRange: "all",
    sort: "latest",
  });

  // =============================
  // Fetch Expenses
  // =============================

  const fetchExpenses = async () => {
    try {
      const res = await API.get("/expenses");
      setExpenses(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch expenses");
    }
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // =============================
  // Delete Expense
  // =============================

  const deleteExpense = async (id) => {
  if (!window.confirm("Delete this expense?")) return;

  try {
    await API.delete(`/expenses/${id}`);

    await fetchExpenses();

    toast.success("Expense deleted");
  } catch (error) {
    console.error(error);

    toast.error(
      error.response?.data?.message ||
      "Delete failed"
    );
  }
};

  // =============================
  // Edit Expense
  // =============================

  const editExpense = (expense) => {
    setEditingExpense(expense);
  };

  // =============================
  // Filters
  // =============================

  const filteredExpenses = [...expenses]
    .filter((expense) => {
      const matchesSearch = expense.title
        .toLowerCase()
        .includes(filters.search.toLowerCase());

      const matchesCategory =
        filters.category === "All" ||
        expense.category === filters.category;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (filters.sort) {
        case "latest":
          return new Date(b.date) - new Date(a.date);

        case "oldest":
          return new Date(a.date) - new Date(b.date);

        case "high":
          return b.amount - a.amount;

        case "low":
          return a.amount - b.amount;

        default:
          return 0;
      }
    });

  const totalExpense = filteredExpenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );
    return (
    <div className="flex min-h-screen bg-slate-100">

      <Sidebar />

      <div className="flex-1">

        <Navbar onDownloadReport={() => {}} />

        <div className="p-4 md:p-6 xl:p-8 space-y-6">

          {/* Header */}

          <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col md:flex-row justify-between items-center gap-4">

            <div>

              <h1 className="text-3xl font-bold text-slate-800">
                Expense Management
              </h1>

              <p className="text-slate-500 mt-2">
                Manage, search and track all your expenses.
              </p>

            </div>

            <div className="flex items-center gap-4">

              <div className="bg-indigo-100 p-4 rounded-xl">

                <ReceiptText
                  size={30}
                  className="text-indigo-600"
                />

              </div>

              <div>

                <p className="text-slate-500">
                  Total Expenses
                </p>

                <h2 className="text-3xl font-bold text-red-600">
                  ₹{totalExpense.toLocaleString()}
                </h2>

              </div>

            </div>

          </div>

          {/* Search */}

          <SearchBar
            filters={filters}
            setFilters={setFilters}
            categories={[
              "Food",
              "Travel",
              "Shopping",
              "Bills",
              "Entertainment",
              "Health",
              "Education",
              "Other",
            ]}
          />

          {/* Form + Table */}

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

            <ExpenseForm
              fetchExpenses={fetchExpenses}
              editingExpense={editingExpense}
              setEditingExpense={setEditingExpense}
            />

            <div className="xl:col-span-2">

              <ExpenseTable
                expenses={filteredExpenses}
                deleteExpense={deleteExpense}
                editExpense={editExpense}
              />

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Expenses;
