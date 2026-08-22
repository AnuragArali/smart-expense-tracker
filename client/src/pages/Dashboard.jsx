import { useEffect, useState } from "react";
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
  // ======================================
  // State
  // ======================================

  const [expenses, setExpenses] = useState([]);
  const [income, setIncome] = useState([]);
  const [budget, setBudget] = useState(null);
  const [insights, setInsights] = useState(null);

  const [loading, setLoading] = useState(true);
  const [loadingAI, setLoadingAI] = useState(false);

  // Email notification
  const [emailSent, setEmailSent] = useState(false);

  // Email loading state
  const [sendingEmail, setSendingEmail] = useState(false);

  // ======================================
  // Fetch Expenses
  // ======================================

  const fetchExpenses = async () => {
    try {
      const res = await getExpenses();

      setExpenses(res.data);
    } catch (error) {
      console.error("Expense fetch error:", error);

      toast.error("Failed to fetch expenses");
    }
  };

  // ======================================
  // Fetch Income
  // ======================================

  const fetchIncome = async () => {
    try {
      const res = await getIncome();

      setIncome(res.data);
    } catch (error) {
      console.error("Income fetch error:", error);

      toast.error("Failed to fetch income");
    }
  };

  // ======================================
  // Fetch Budget
  // ======================================

  const fetchBudget = async () => {
    try {
      const res = await getBudget();

      setBudget(res.data);
    } catch (error) {
      console.error("Budget fetch error:", error);
    }
  };

  // ======================================
  // Initial Dashboard Load
  // ======================================

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        setLoading(true);

        await Promise.all([
          fetchExpenses(),
          fetchIncome(),
          fetchBudget(),
        ]);
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  // ======================================
  // Refresh Budget
  // ======================================

  useEffect(() => {
    if (!loading) {
      fetchBudget();
    }
  }, [expenses]);

  // ======================================
  // Generate AI Insights
  // ======================================

  const generateAIInsights = async () => {
    try {
      setLoadingAI(true);

      const res = await getAIInsights();

      setInsights(res.data);

      toast.success("AI Insights Generated");
    } catch (error) {
      console.error("AI Insights error:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to generate AI insights"
      );
    } finally {
      setLoadingAI(false);
    }
  };

  // ======================================
  // Email Report
  // ======================================

  const handleEmailReport = async () => {
    // Prevent multiple clicks
    if (sendingEmail) {
      return;
    }

    console.log("📧 EMAIL BUTTON CLICKED");

    try {
      setSendingEmail(true);
      setEmailSent(false);

      // Loading notification
      toast.loading("Sending report...", {
        id: "email-report",
      });

      console.log("📧 Calling sendEmailReport...");

      // Call backend
      const response = await sendEmailReport();

      console.log(
        "📧 Email API response:",
        response
      );

      // Close loading toast
      toast.dismiss("email-report");

      // Show dashboard notification
      setEmailSent(true);

      // Also show toast
      toast.success(
        "Report sent successfully 📧",
        {
          duration: 4000,
        }
      );

      // Automatically hide dashboard notification
      setTimeout(() => {
        setEmailSent(false);
      }, 5000);

    } catch (error) {
      console.error(
        "❌ Email report error:",
        error
      );

      toast.dismiss("email-report");

      toast.error(
        error.response?.data?.message ||
          "Failed to send report",
        {
          duration: 4000,
        }
      );
    } finally {
      setSendingEmail(false);
    }
  };

  // ======================================
  // Finance Summary
  // ======================================

  const totalIncome = income.reduce(
    (sum, item) =>
      sum + Number(item.amount || 0),
    0
  );

  const totalExpense = expenses.reduce(
    (sum, item) =>
      sum + Number(item.amount || 0),
    0
  );

  // ======================================
  // Loading Screen
  // ======================================

  if (loading) {
    return (
      <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950 overflow-hidden">

        <Sidebar />

        <div className="flex-1">

          <Navbar />

          <div className="p-4 md:p-6 xl:p-8">
            <DashboardSkeleton />
          </div>

        </div>

      </div>
    );
  }

  // ======================================
  // Dashboard
  // ======================================

  return (
    <div
      className="
        flex
        min-h-screen
        bg-slate-100
        dark:bg-slate-950
        overflow-hidden
      "
    >

      {/* Sidebar */}

      <Sidebar />

      {/* Main Content */}

      <div className="flex-1 relative">

        {/* Navbar */}

        <Navbar />

        {/* =================================
            EMAIL SUCCESS NOTIFICATION
        ================================= */}

        {emailSent && (
          <div
            className="
              fixed
              top-6
              right-6
              z-[9999]

              flex
              items-center
              gap-4

              min-w-[350px]

              bg-white
              dark:bg-slate-900

              border
              border-green-200
              dark:border-green-800

              shadow-2xl

              rounded-2xl

              px-5
              py-4

              animate-[slideIn_0.3s_ease-out]
            "
          >

            {/* Success Icon */}

            <div
              className="
                w-12
                h-12
                rounded-full

                bg-green-100
                dark:bg-green-900/40

                flex
                items-center
                justify-center

                text-green-600
                dark:text-green-400

                text-2xl
                font-bold

                flex-shrink-0
              "
            >
              ✓
            </div>

            {/* Message */}

            <div className="flex-1">

              <p
                className="
                  font-bold
                  text-slate-800
                  dark:text-white
                "
              >
                Report Sent Successfully
              </p>

              <p
                className="
                  text-sm
                  text-slate-500
                  dark:text-slate-400
                  mt-1
                "
              >
                Your financial report has been
                sent to your email.
              </p>

            </div>

            {/* Close Button */}

            <button
              type="button"
              onClick={() => setEmailSent(false)}
              className="
                text-slate-400
                hover:text-slate-700
                dark:hover:text-white

                text-2xl

                transition
              "
            >
              ×
            </button>

          </div>
        )}

        {/* =================================
            DASHBOARD CONTENT
        ================================= */}

        <div
          className="
            p-4
            md:p-6
            xl:p-8
            space-y-6
          "
        >

          {/* Finance Cards */}

          <FinanceCards
            totalIncome={totalIncome}
            totalExpense={totalExpense}
          />

          {/* Quick Actions */}

          <QuickActions
            onAddExpense={() =>
              window.scrollTo({
                top: document.body.scrollHeight,
                behavior: "smooth",
              })
            }

            onGenerateAI={generateAIInsights}

            aiReady={!!insights}

            onDownloadReport={() =>
              exportPDF(
                expenses,
                income,
                insights
              )
            }

            onDownloadExcel={() =>
              exportExcel(
                expenses,
                income
              )
            }

            onEmailReport={handleEmailReport}

            sendingEmail={sendingEmail}
          />

          {/* Charts */}

          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-2
              gap-6
            "
          >

            <ExpenseTrendChart
              expenses={expenses}
            />

            <CategoryPieChart
              expenses={expenses}
            />

          </div>

          {/* Budget + AI */}

          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-2
              gap-6
            "
          >

            <BudgetCard
              budget={budget}
              refresh={expenses.length}
              onBudgetUpdated={fetchBudget}
            />

            <AIInsights
              insights={insights}
              loading={loadingAI}
              generateInsights={
                generateAIInsights
              }
            />

          </div>

          {/* Notifications + Financial Insights */}

          <div
            className="
              grid
              grid-cols-1
              lg:grid-cols-2
              gap-6
            "
          >

            <NotificationCard
              budget={budget}
            />

            <FinancialInsights
              expenses={expenses}
            />

          </div>

          {/* Recent Transactions */}

          <RecentTransactions
            expenses={expenses}
          />

        </div>

      </div>

    </div>
  );
}

export default Dashboard;