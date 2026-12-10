import { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

import {
  getExpenses,
  getIncome,
  getAIInsights,
} from "../services/api";

import { getBudget } from "../services/budgetAPI";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import FinanceCards from "../components/dashboard/FinanceCards";
import QuickActions from "../components/dashboard/QuickActions";
import ExpenseTrendChart from "../components/dashboard/ExpenseTrendChart";
import CategoryPieChart from "../components/dashboard/CategoryPieChart";
import BudgetCard from "../components/dashboard/BudgetCard";
import AIInsights from "../components/dashboard/AIInsights";
import NotificationCard from "../components/dashboard/NotificationCard";
import FinancialInsights from "../components/dashboard/FinancialInsights";
import RecentTransactions from "../components/dashboard/RecentTransactions";
import DashboardSkeleton from "../components/dashboard/DashboardSkeleton";

import { sendEmailReport } from "../services/reportAPI";

import exportPDF from "../utils/exportPDF";
import exportExcel from "../utils/exportExcel";

function Dashboard() {
  const navigate = useNavigate();

  const [expenses, setExpenses] = useState([]);
  const [income, setIncome] = useState([]);
  const [budget, setBudget] = useState(null);
  const [insights, setInsights] = useState(null);

  const [loading, setLoading] = useState(true);
  const [loadingAI, setLoadingAI] = useState(false);

  const [emailSent, setEmailSent] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);

  const fetchBudget = useCallback(async () => {
    try {
      const res = await getBudget();
      setBudget(res.data);
    } catch (error) {
      console.error("Budget fetch error:", error);
    }
  }, []);

  useEffect(() => {
    let active = true;

    Promise.all([getExpenses(), getIncome(), getBudget()])
      .then(([expensesRes, incomeRes, budgetRes]) => {
        if (!active) return;
        setExpenses(expensesRes.data || []);
        setIncome(incomeRes.data || []);
        setBudget(budgetRes.data);
      })
      .catch((error) => {
        console.error("Dashboard load error:", error);
        if (active) {
          toast.error("Failed to load dashboard data");
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const generateAIInsights = async () => {
    try {
      setLoadingAI(true);
      const res = await getAIInsights();
      setInsights(res.data);
      toast.success("AI Insights Generated");
    } catch (error) {
      console.error("AI Insights error:", error);
      toast.error(
        error.response?.data?.message || "Failed to generate AI insights"
      );
    } finally {
      setLoadingAI(false);
    }
  };

  const handleEmailReport = async () => {
    if (sendingEmail) return;

    try {
      setSendingEmail(true);
      setEmailSent(false);

      toast.loading("Sending report...", { id: "email-report" });

      await sendEmailReport();

      toast.dismiss("email-report");
      setEmailSent(true);
      toast.success("Report sent successfully", { duration: 4000 });

      setTimeout(() => {
        setEmailSent(false);
      }, 5000);
    } catch (error) {
      console.error("Email report error:", error);
      toast.dismiss("email-report");
      toast.error(
        error.response?.data?.message || "Failed to send report",
        { duration: 4000 }
      );
    } finally {
      setSendingEmail(false);
    }
  };

  const totalIncome = income.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  const totalExpense = expenses.reduce(
    (sum, item) => sum + Number(item.amount || 0),
    0
  );

  if (loading) {
    return (
      <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950 overflow-hidden">
        <Sidebar />
        <div className="flex-1 min-w-0">
          <Navbar />
          <div className="p-4 md:p-6 xl:p-8">
            <DashboardSkeleton />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950 overflow-x-hidden">
      <Sidebar />

      <div className="flex-1 min-w-0 relative">
        <Navbar />

        {emailSent && (
          <div className="fixed top-6 right-6 z-[9999] flex items-center gap-4 min-w-[320px] bg-white dark:bg-slate-900 border border-green-200 dark:border-green-800 shadow-2xl rounded-2xl px-5 py-4">
            <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900/40 flex items-center justify-center text-green-600 dark:text-green-400 text-2xl font-bold flex-shrink-0">
              ✓
            </div>

            <div className="flex-1">
              <p className="font-bold text-slate-800 dark:text-white">
                Report Sent Successfully
              </p>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Your financial report has been sent to your email.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setEmailSent(false)}
              className="text-slate-400 hover:text-slate-700 dark:hover:text-white text-2xl transition"
            >
              ×
            </button>
          </div>
        )}

        <div className="p-4 md:p-6 xl:p-8 space-y-6">
          <FinanceCards
            totalIncome={totalIncome}
            totalExpense={totalExpense}
          />

          <QuickActions
            onAddExpense={() => navigate("/expenses")}
            onGenerateAI={generateAIInsights}
            aiReady={!!insights}
            onDownloadReport={() => exportPDF(expenses, income, insights)}
            onDownloadExcel={() => exportExcel(expenses, income)}
            onEmailReport={handleEmailReport}
            sendingEmail={sendingEmail}
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ExpenseTrendChart expenses={expenses} />
            <CategoryPieChart expenses={expenses} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <BudgetCard budget={budget} onBudgetUpdated={fetchBudget} />

            <AIInsights
              insights={insights}
              loading={loadingAI}
              generateInsights={generateAIInsights}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <NotificationCard
              budget={budget}
              totalIncome={totalIncome}
              totalExpense={totalExpense}
            />

            <FinancialInsights expenses={expenses} />
          </div>

          <RecentTransactions expenses={expenses} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
