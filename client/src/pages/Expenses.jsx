import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import API from "../services/api";
import { ReceiptText } from "lucide-react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import SearchBar from "../components/SearchBar";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseTable from "../components/ExpenseTable";

function matchesDateRange(dateValue, range) {
  if (range === "all") return true;

  const expenseDate = new Date(dateValue);
  if (Number.isNaN(expenseDate.getTime())) return false;

  const now = new Date();
  const startOfToday = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  switch (range) {
    case "today":
      return expenseDate >= startOfToday;
    case "week": {
      const weekAgo = new Date(startOfToday);
      weekAgo.setDate(weekAgo.getDate() - 7);
      return expenseDate >= weekAgo;
    }
    case "month": {
      const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
      return expenseDate >= monthStart;
    }
    case "lastMonth": {
      const lastMonthStart = new Date(
        now.getFullYear(),
        now.getMonth() - 1,
        1
      );
      const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1);
      return expenseDate >= lastMonthStart && expenseDate < thisMonthStart;
    }
    default:
      return true;
  }
}

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);

  const [filters, setFilters] = useState({
    search: "",
    category: "All",
    dateRange: "all",
    sort: "latest",
  });

  const fetchExpenses = useCallback(async () => {
    try {
      const res = await API.get("/expenses");
      setExpenses(res.data || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch expenses");
    }
  }, []);

  useEffect(() => {
    let active = true;

    API.get("/expenses")
      .then((res) => {
        if (active) {
          setExpenses(res.data || []);
        }
      })
      .catch((error) => {
        console.error(error);
        if (active) {
          toast.error("Failed to fetch expenses");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const deleteExpense = async (id) => {
    if (!window.confirm("Delete this expense?")) return;

    try {
      await API.delete(`/expenses/${id}`);
      await fetchExpenses();
      toast.success("Expense deleted");
    } catch (error) {
      console.error(error);
      toast.error(error.response?.data?.message || "Delete failed");
    }
  };

  const editExpense = (expense) => {
    setEditingExpense(expense);
  };

  const filteredExpenses = [...expenses]
    .filter((expense) => {
      const searchLower = filters.search.toLowerCase();
      const matchesSearch =
        (expense.title || "").toLowerCase().includes(searchLower) ||
        (expense.note || "").toLowerCase().includes(searchLower);

      const matchesCategory =
        filters.category === "All" || expense.category === filters.category;

      const matchesDate = matchesDateRange(expense.date, filters.dateRange);

      return matchesSearch && matchesCategory && matchesDate;
    })
    .sort((a, b) => {
      switch (filters.sort) {
        case "latest":
          return new Date(b.date) - new Date(a.date);
        case "oldest":
          return new Date(a.date) - new Date(b.date);
        case "high":
          return Number(b.amount) - Number(a.amount);
        case "low":
          return Number(a.amount) - Number(b.amount);
        default:
          return 0;
      }
    });

  const totalExpense = filteredExpenses.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950">
      <Sidebar />

      <div className="flex-1 min-w-0">
        <Navbar />

        <div className="p-4 md:p-6 xl:p-8 space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-lg p-6 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-slate-800 dark:text-white">
                Expense Management
              </h1>

              <p className="text-slate-500 dark:text-slate-400 mt-2">
                Manage, search and track all your expenses.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-indigo-100 dark:bg-indigo-900/40 p-4 rounded-xl">
                <ReceiptText
                  size={30}
                  className="text-indigo-600 dark:text-indigo-400"
                />
              </div>

              <div>
                <p className="text-slate-500 dark:text-slate-400">
                  Total Expenses
                </p>

                <h2 className="text-3xl font-bold text-red-600 dark:text-red-400">
                  ₹{totalExpense.toLocaleString("en-IN")}
                </h2>
              </div>
            </div>
          </div>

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

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <ExpenseForm
              key={editingExpense?._id || "new-expense"}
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
