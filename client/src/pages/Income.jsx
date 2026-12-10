import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { IndianRupee } from "lucide-react";

import {
  getIncome,
  deleteIncome as deleteIncomeAPI,
} from "../services/api";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import IncomeForm from "../components/income/IncomeForm";
import IncomeTable from "../components/income/IncomeTable";

function Income() {
  const [income, setIncome] = useState([]);
  const [editingIncome, setEditingIncome] = useState(null);

  const fetchIncome = useCallback(async () => {
    try {
      const res = await getIncome();
      setIncome(res.data || []);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch income");
    }
  }, []);

  useEffect(() => {
    let active = true;

    getIncome()
      .then((res) => {
        if (active) {
          setIncome(res.data || []);
        }
      })
      .catch((error) => {
        console.error(error);
        if (active) {
          toast.error("Failed to fetch income");
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const deleteIncome = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this income?"
    );

    if (!confirmDelete) return;

    try {
      await deleteIncomeAPI(id);
      toast.success("Income deleted successfully");
      await fetchIncome();
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete income");
    }
  };

  const editIncome = (item) => {
    setEditingIncome(item);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const totalIncome = income.reduce(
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
                Income Management
              </h1>

              <p className="text-slate-500 dark:text-slate-400 mt-2">
                Manage and track all your income sources.
              </p>
            </div>

            <div className="flex items-center gap-4">
              <div className="bg-green-100 dark:bg-green-900/40 p-4 rounded-xl">
                <IndianRupee
                  size={30}
                  className="text-green-600 dark:text-green-400"
                />
              </div>

              <div>
                <p className="text-slate-500 dark:text-slate-400">
                  Total Income
                </p>

                <h2 className="text-3xl font-bold text-green-600 dark:text-green-400">
                  ₹{totalIncome.toLocaleString("en-IN")}
                </h2>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <IncomeForm
              key={editingIncome?._id || "new-income"}
              fetchIncome={fetchIncome}
              editingIncome={editingIncome}
              setEditingIncome={setEditingIncome}
            />

            <div className="xl:col-span-2">
              <IncomeTable
                income={income}
                editIncome={editIncome}
                deleteIncome={deleteIncome}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Income;
