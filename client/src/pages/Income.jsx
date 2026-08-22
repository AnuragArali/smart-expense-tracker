import { useEffect, useState } from "react";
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

  // Fetch Income
  const fetchIncome = async () => {
    try {
      const res = await getIncome();
      setIncome(res.data);
    } catch (error) {
      console.error(error);
      toast.error("Failed to fetch income");
    }
  };

  useEffect(() => {
    fetchIncome();
  }, []);

  // Delete Income
  const deleteIncome = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this income?"
    );

    if (!confirmDelete) return;

    try {
      await deleteIncomeAPI(id);

      toast.success("Income deleted successfully");

      fetchIncome();
    } catch (error) {
      console.error(error);
      toast.error("Failed to delete income");
    }
  };

  // Edit Income
  const editIncome = (item) => {
    setEditingIncome(item);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Total Income
  const totalIncome = income.reduce(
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
                Income Management
              </h1>

              <p className="text-slate-500 mt-2">
                Manage and track all your income sources.
              </p>

            </div>

            <div className="flex items-center gap-4">

              <div className="bg-green-100 p-4 rounded-xl">

                <IndianRupee
                  size={30}
                  className="text-green-600"
                />

              </div>

              <div>

                <p className="text-slate-500">
                  Total Income
                </p>

                <h2 className="text-3xl font-bold text-green-600">
                  ₹{totalIncome.toLocaleString()}
                </h2>

              </div>

            </div>

          </div>

          {/* Form + Table */}

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

            <IncomeForm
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