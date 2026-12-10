import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";

import {
  TrendingUp,
  TrendingDown,
  Wallet,
  PiggyBank,
  Receipt,
  Activity,
  Award,
  IndianRupee,
  RefreshCw,
} from "lucide-react";

import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";

import { getAnalytics } from "../services/api";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
} from "recharts";

// ======================================
// Chart Colors
// ======================================

const COLORS = [
  "#6366F1",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#3B82F6",
  "#8B5CF6",
  "#EC4899",
  "#14B8A6",
];

// ======================================
// Helpers
// ======================================

const formatCurrency = (value) => {
  return `₹${Number(value || 0).toLocaleString("en-IN")}`;
};

const formatMonth = (value) => {
  if (!value) return "";

  const [year, month] = value.split("-");

  return new Date(
    Number(year),
    Number(month) - 1,
    1
  ).toLocaleString("default", {
    month: "short",
  });
};

// ======================================
// Analytics
// ======================================

function Analytics() {
  const currentYear = new Date().getFullYear();

  const [analytics, setAnalytics] = useState(null);

  const [month, setMonth] = useState("");

  const [year, setYear] = useState(currentYear);

  const [category, setCategory] = useState("");

  const [loading, setLoading] = useState(true);

  const fetchAnalytics = useCallback(async () => {
    try {
      setLoading(true);

      const params = {
        year,
      };

      if (month) {
        params.month = month;
      }

      if (category.trim()) {
        params.category = category.trim();
      }

      const res = await getAnalytics(params);

      setAnalytics(res.data);
    } catch (error) {
      console.error("Analytics Error:", error);

      toast.error(
        error.response?.data?.message ||
          "Failed to load analytics"
      );
    } finally {
      setLoading(false);
    }
  }, [month, year, category]);

  useEffect(() => {
    let active = true;

    const params = { year };
    if (month) params.month = month;
    if (category.trim()) params.category = category.trim();

    getAnalytics(params)
      .then((res) => {
        if (active) {
          setAnalytics(res.data);
        }
      })
      .catch((error) => {
        console.error("Analytics Error:", error);
        if (active) {
          toast.error(
            error.response?.data?.message ||
              "Failed to load analytics"
          );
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
  }, [month, year, category]);

  // ======================================
  // Reset Filters
  // ======================================

  const resetFilters = () => {
    setMonth("");
    setYear(currentYear);
    setCategory("");
  };

  // ======================================
  // Loading
  // ======================================

  if (loading && !analytics) {
    return (
      <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950">

        <Sidebar />

        <div className="flex-1">

          <Navbar />

          <div className="p-8">

            <div className="flex items-center gap-3">

              <RefreshCw
                size={24}
                className="animate-spin text-indigo-600"
              />

              <h1 className="text-2xl font-bold text-slate-800 dark:text-white">
                Loading Analytics...
              </h1>

            </div>

          </div>

        </div>

      </div>
    );
  }

  if (!analytics) {
    return (
      <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950">
        <Sidebar />
        <div className="flex-1 min-w-0">
          <Navbar />
          <div className="p-8 text-center">
            <p className="text-slate-600 dark:text-slate-300 mb-4">
              Unable to load analytics right now.
            </p>
            <button
              type="button"
              onClick={fetchAnalytics}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ======================================
  // Safe Data
  // ======================================

  const categories = analytics.categories || [];

  const topCategories =
    analytics.topCategories || [];

  const monthlyExpenses =
    analytics.monthlyExpenses || [];

  const incomeVsExpense =
    analytics.incomeVsExpense || [];

  const savingsRate =
    Number(analytics.savingsRate || 0);

  const expenseRatio =
    Number(analytics.expenseRatio || 0);

  // ======================================
  // Financial Health
  // ======================================

  const healthColors = {
    Excellent:
      "text-green-600 bg-green-100 dark:bg-green-900/30 dark:text-green-400",

    Good:
      "text-blue-600 bg-blue-100 dark:bg-blue-900/30 dark:text-blue-400",

    Fair:
      "text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30 dark:text-yellow-400",

    Poor:
      "text-orange-600 bg-orange-100 dark:bg-orange-900/30 dark:text-orange-400",

    Critical:
      "text-red-600 bg-red-100 dark:bg-red-900/30 dark:text-red-400",

    "No Income Data":
      "text-slate-600 bg-slate-100 dark:bg-slate-800 dark:text-slate-300",
  };

  const healthClass =
    healthColors[analytics.financialHealth] ||
    healthColors["No Income Data"];

  // ======================================
  // Dashboard
  // ======================================

  return (
    <div className="flex min-h-screen bg-slate-100 dark:bg-slate-950">

      {/* Sidebar */}

      <Sidebar />

      {/* Main */}

      <div className="flex-1 min-w-0">

        <Navbar />

        <main className="p-4 md:p-6 xl:p-8 space-y-6">

          {/* ==================================
              HEADER
          ================================== */}

          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">

            <div>

              <h1 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-white">
                Analytics Dashboard
              </h1>

              <p className="text-slate-500 dark:text-slate-400 mt-2">
                Understand your spending, savings and
                overall financial health.
              </p>

            </div>

            <button
              onClick={fetchAnalytics}
              disabled={loading}
              className="
                flex
                items-center
                justify-center
                gap-2
                px-5
                py-3
                rounded-xl
                bg-indigo-600
                hover:bg-indigo-700
                disabled:bg-indigo-400
                text-white
                font-semibold
                shadow-lg
                transition-all
              "
            >

              <RefreshCw
                size={18}
                className={
                  loading
                    ? "animate-spin"
                    : ""
                }
              />

              Refresh

            </button>

          </div>

          {/* ==================================
              FILTERS
          ================================== */}

          <div
            className="
              bg-white
              dark:bg-slate-900
              border
              border-slate-200
              dark:border-slate-800
              rounded-2xl
              p-5
              shadow-lg
            "
          >

            <div className="flex flex-wrap gap-4 items-end">

              {/* Month */}

              <div>

                <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
                  Month
                </label>

                <select
                  value={month}
                  onChange={(e) =>
                    setMonth(e.target.value)
                  }
                  className="
                    border
                    border-slate-200
                    dark:border-slate-700
                    bg-white
                    dark:bg-slate-800
                    text-slate-800
                    dark:text-white
                    rounded-xl
                    px-4
                    py-3
                    outline-none
                  "
                >

                  <option value="">
                    All Months
                  </option>

                  {Array.from(
                    { length: 12 },
                    (_, index) => (
                      <option
                        key={index + 1}
                        value={index + 1}
                      >
                        {new Date(
                          2000,
                          index,
                          1
                        ).toLocaleString(
                          "default",
                          {
                            month: "long",
                          }
                        )}
                      </option>
                    )
                  )}

                </select>

              </div>

              {/* Year */}

              <div>

                <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
                  Year
                </label>

                <input
                  type="number"
                  value={year}
                  onChange={(e) =>
                    setYear(e.target.value)
                  }
                  className="
                    border
                    border-slate-200
                    dark:border-slate-700
                    bg-white
                    dark:bg-slate-800
                    text-slate-800
                    dark:text-white
                    rounded-xl
                    px-4
                    py-3
                    w-32
                    outline-none
                  "
                />

              </div>

              {/* Category */}

              <div>

                <label className="block text-sm font-semibold text-slate-600 dark:text-slate-300 mb-2">
                  Category
                </label>

                <input
                  type="text"
                  value={category}
                  onChange={(e) =>
                    setCategory(e.target.value)
                  }
                  placeholder="e.g. Food"
                  className="
                    border
                    border-slate-200
                    dark:border-slate-700
                    bg-white
                    dark:bg-slate-800
                    text-slate-800
                    dark:text-white
                    rounded-xl
                    px-4
                    py-3
                    outline-none
                  "
                />

              </div>

              {/* Reset */}

              <button
                onClick={resetFilters}
                className="
                  px-5
                  py-3
                  rounded-xl
                  border
                  border-slate-200
                  dark:border-slate-700
                  text-slate-600
                  dark:text-slate-300
                  hover:bg-slate-100
                  dark:hover:bg-slate-800
                  font-semibold
                  transition
                "
              >
                Reset
              </button>

            </div>

          </div>

          {/* ==================================
              SUMMARY CARDS
          ================================== */}

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

            <SummaryCard
              title="Total Income"
              value={formatCurrency(
                analytics.totalIncome
              )}
              subtitle="Total money received"
              icon={TrendingUp}
              iconClass="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
            />

            <SummaryCard
              title="Total Expense"
              value={formatCurrency(
                analytics.totalExpense
              )}
              subtitle="Total money spent"
              icon={TrendingDown}
              iconClass="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
            />

            <SummaryCard
              title="Total Savings"
              value={formatCurrency(
                analytics.balance
              )}
              subtitle={`${savingsRate}% savings rate`}
              icon={PiggyBank}
              iconClass="bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400"
            />

            <SummaryCard
              title="Transactions"
              value={
                analytics.totalTransactions
              }
              subtitle={`${analytics.expenseCount} expenses • ${analytics.incomeCount} income`}
              icon={Receipt}
              iconClass="bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
            />

          </div>

          {/* ==================================
              ADVANCED STATISTICS
          ================================== */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-5">

            {/* Average Expense */}

            <StatCard
              title="Average Expense"
              value={formatCurrency(
                analytics.averageExpense
              )}
              subtitle="Per transaction"
              icon={Activity}
              iconClass="bg-orange-100 text-orange-600 dark:bg-orange-900/30 dark:text-orange-400"
            />

            {/* Largest Expense */}

            <StatCard
              title="Largest Expense"
              value={formatCurrency(
                analytics.largestExpense?.amount
              )}
              subtitle={
                analytics.largestExpense?.category ||
                "No data"
              }
              icon={IndianRupee}
              iconClass="bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400"
            />

            {/* Highest Spending Month */}

            <StatCard
              title="Highest Spending"
              value={
                analytics.highestSpendingMonth?.month
                  ? formatMonth(
                      analytics.highestSpendingMonth.month
                    )
                  : "No Data"
              }
              subtitle={formatCurrency(
                analytics.highestSpendingMonth?.amount
              )}
              icon={TrendingUp}
              iconClass="bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400"
            />

            {/* Lowest Spending Month */}

            <StatCard
              title="Lowest Spending"
              value={
                analytics.lowestSpendingMonth?.month
                  ? formatMonth(
                      analytics.lowestSpendingMonth.month
                    )
                  : "No Data"
              }
              subtitle={formatCurrency(
                analytics.lowestSpendingMonth?.amount
              )}
              icon={TrendingDown}
              iconClass="bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400"
            />

            {/* Expense Ratio */}

            <StatCard
              title="Expense Ratio"
              value={`${expenseRatio}%`}
              subtitle="Of total income"
              icon={Activity}
              iconClass="bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400"
            />

          </div>

          {/* ==================================
              FINANCIAL HEALTH
          ================================== */}

          <div
            className="
              bg-white
              dark:bg-slate-900
              border
              border-slate-200
              dark:border-slate-800
              rounded-2xl
              p-6
              shadow-lg
            "
          >

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

              <div className="flex items-center gap-4">

                <div
                  className="
                    w-14
                    h-14
                    rounded-2xl
                    bg-indigo-100
                    dark:bg-indigo-900/30
                    text-indigo-600
                    dark:text-indigo-400
                    flex
                    items-center
                    justify-center
                  "
                >
                  <Award size={28} />
                </div>

                <div>

                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    Financial Health
                  </p>

                  <span
                    className={`
                      inline-flex
                      mt-1
                      px-4
                      py-1.5
                      rounded-full
                      text-sm
                      font-bold
                      ${healthClass}
                    `}
                  >
                    {analytics.financialHealth}
                  </span>

                </div>

              </div>

              <div className="flex flex-wrap gap-6">

                <div>

                  <p className="text-xs text-slate-400">
                    Savings Rate
                  </p>

                  <p className="text-xl font-bold text-slate-800 dark:text-white">
                    {savingsRate}%
                  </p>

                </div>

                <div>

                  <p className="text-xs text-slate-400">
                    Expense Ratio
                  </p>

                  <p className="text-xl font-bold text-slate-800 dark:text-white">
                    {expenseRatio}%
                  </p>

                </div>

                <div>

                  <p className="text-xs text-slate-400">
                    Balance
                  </p>

                  <p className="text-xl font-bold text-slate-800 dark:text-white">
                    {formatCurrency(
                      analytics.balance
                    )}
                  </p>

                </div>

              </div>

            </div>

          </div>

          {/* ==================================
              INCOME VS EXPENSE
          ================================== */}

          <div
            className="
              bg-white
              dark:bg-slate-900
              border
              border-slate-200
              dark:border-slate-800
              rounded-2xl
              p-6
              shadow-lg
            "
          >

            <div className="mb-5">

              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                Income vs Expense
              </h2>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Compare your income and spending over time
              </p>

            </div>

            {incomeVsExpense.length === 0 ? (
              <EmptyState
                message="No income or expense data available."
              />
            ) : (
              <ResponsiveContainer
                width="100%"
                height={380}
              >

                <BarChart
                  data={incomeVsExpense}
                >

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e2e8f0"
                  />

                  <XAxis
                    dataKey="month"
                    tickFormatter={formatMonth}
                  />

                  <YAxis />

                  <Tooltip
                    formatter={(value) =>
                      formatCurrency(value)
                    }
                    labelFormatter={(label) =>
                      formatMonth(label)
                    }
                  />

                  <Legend />

                  <Bar
                    dataKey="income"
                    name="Income"
                    fill="#10B981"
                    radius={[6, 6, 0, 0]}
                  />

                  <Bar
                    dataKey="expense"
                    name="Expense"
                    fill="#EF4444"
                    radius={[6, 6, 0, 0]}
                  />

                </BarChart>

              </ResponsiveContainer>
            )}

          </div>

          {/* ==================================
              12 MONTH EXPENSE + INCOME TREND
          ================================== */}

          <div
            className="
              bg-white
              dark:bg-slate-900
              border
              border-slate-200
              dark:border-slate-800
              rounded-2xl
              p-6
              shadow-lg
            "
          >

            <div className="mb-5">

              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                Monthly Financial Trend
              </h2>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Track income, expenses and savings across the year
              </p>

            </div>

            {incomeVsExpense.length === 0 ? (
              <EmptyState
                message="No monthly data available."
              />
            ) : (
              <ResponsiveContainer
                width="100%"
                height={380}
              >

                <LineChart
                  data={incomeVsExpense.map(
                    (item) => ({
                      ...item,
                      savings:
                        item.income -
                        item.expense,
                    })
                  )}
                >

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e2e8f0"
                  />

                  <XAxis
                    dataKey="month"
                    tickFormatter={formatMonth}
                  />

                  <YAxis />

                  <Tooltip
                    formatter={(value) =>
                      formatCurrency(value)
                    }
                    labelFormatter={(label) =>
                      formatMonth(label)
                    }
                  />

                  <Legend />

                  <Line
                    type="monotone"
                    dataKey="income"
                    name="Income"
                    stroke="#10B981"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />

                  <Line
                    type="monotone"
                    dataKey="expense"
                    name="Expense"
                    stroke="#EF4444"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />

                  <Line
                    type="monotone"
                    dataKey="savings"
                    name="Savings"
                    stroke="#6366F1"
                    strokeWidth={3}
                    dot={{ r: 4 }}
                  />

                </LineChart>

              </ResponsiveContainer>
            )}

          </div>

          {/* ==================================
              EXPENSE TREND
          ================================== */}

          <div
            className="
              bg-white
              dark:bg-slate-900
              border
              border-slate-200
              dark:border-slate-800
              rounded-2xl
              p-6
              shadow-lg
            "
          >

            <div className="mb-5">

              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                Monthly Expense Trend
              </h2>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Track how your expenses change over time
              </p>

            </div>

            {monthlyExpenses.length === 0 ? (
              <EmptyState
                message="No expense data available."
              />
            ) : (
              <ResponsiveContainer
                width="100%"
                height={350}
              >

                <LineChart
                  data={monthlyExpenses}
                >

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e2e8f0"
                  />

                  <XAxis
                    dataKey="month"
                    tickFormatter={formatMonth}
                  />

                  <YAxis />

                  <Tooltip
                    formatter={(value) =>
                      formatCurrency(value)
                    }
                    labelFormatter={(label) =>
                      formatMonth(label)
                    }
                  />

                  <Line
                    type="monotone"
                    dataKey="amount"
                    name="Expenses"
                    stroke="#6366F1"
                    strokeWidth={3}
                    dot={{ r: 5 }}
                    activeDot={{ r: 7 }}
                  />

                </LineChart>

              </ResponsiveContainer>
            )}

          </div>

          {/* ==================================
              CATEGORY + TOP CATEGORIES
          ================================== */}

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

            {/* Category Pie */}

            <div
              className="
                bg-white
                dark:bg-slate-900
                border
                border-slate-200
                dark:border-slate-800
                rounded-2xl
                p-6
                shadow-lg
              "
            >

              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                Expense Categories
              </h2>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                Where your money is going
              </p>

              {categories.length === 0 ? (
                <EmptyState
                  message="No category data available."
                />
              ) : (
                <ResponsiveContainer
                  width="100%"
                  height={360}
                >

                  <PieChart>

                    <Pie
                      data={categories}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="45%"
                      innerRadius={65}
                      outerRadius={115}
                      paddingAngle={3}
                      label={({ name, percent }) =>
                        `${name} ${(
                          percent * 100
                        ).toFixed(0)}%`
                      }
                    >

                      {categories.map(
                        (_, index) => (
                          <Cell
                            key={index}
                            fill={
                              COLORS[
                                index %
                                  COLORS.length
                              ]
                            }
                          />
                        )
                      )}

                    </Pie>

                    <Tooltip
                      formatter={(value) =>
                        formatCurrency(value)
                      }
                    />

                    <Legend />

                  </PieChart>

                </ResponsiveContainer>
              )}

            </div>

            {/* Top Categories */}

            <div
              className="
                bg-white
                dark:bg-slate-900
                border
                border-slate-200
                dark:border-slate-800
                rounded-2xl
                p-6
                shadow-lg
              "
            >

              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                Top Spending Categories
              </h2>

              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 mb-6">
                Your biggest spending areas
              </p>

              {topCategories.length === 0 ? (
                <EmptyState
                  message="No expenses available."
                />
              ) : (
                <div className="space-y-5">

                  {topCategories.map(
                    (item, index) => {

                      const percentage =
                        analytics.totalExpense >
                        0
                          ? (item.value /
                              analytics.totalExpense) *
                            100
                          : 0;

                      return (
                        <div
                          key={item.name}
                        >

                          <div className="flex justify-between items-center mb-2">

                            <div className="flex items-center gap-3">

                              <div
                                className="
                                  w-8
                                  h-8
                                  rounded-lg
                                  bg-slate-100
                                  dark:bg-slate-800
                                  flex
                                  items-center
                                  justify-center
                                  font-bold
                                  text-slate-600
                                  dark:text-slate-300
                                "
                              >
                                {index + 1}
                              </div>

                              <span className="font-semibold text-slate-700 dark:text-slate-200">
                                {item.name}
                              </span>

                            </div>

                            <span className="font-bold text-slate-800 dark:text-white">
                              {formatCurrency(
                                item.value
                              )}
                            </span>

                          </div>

                          <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">

                            <div
                              className="h-full rounded-full transition-all duration-700"
                              style={{
                                width: `${Math.min(
                                  percentage,
                                  100
                                )}%`,
                                backgroundColor:
                                  COLORS[
                                    index %
                                      COLORS.length
                                  ],
                              }}
                            />

                          </div>

                          <p className="text-xs text-slate-400 mt-1">
                            {percentage.toFixed(1)}%
                            {" "}of total expenses
                          </p>

                        </div>
                      );
                    }
                  )}

                </div>
              )}

            </div>

          </div>

          {/* ==================================
              FINANCIAL SUMMARY
          ================================== */}

          <div
            className="
              bg-gradient-to-r
              from-indigo-600
              to-purple-600
              rounded-2xl
              p-6
              md:p-8
              text-white
              shadow-xl
            "
          >

            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">

              <div>

                <div className="flex items-center gap-3">

                  <Wallet size={28} />

                  <h2 className="text-2xl font-bold">
                    Financial Summary
                  </h2>

                </div>

                <p className="mt-2 text-indigo-100">
                  You currently have{" "}
                  <strong>
                    {formatCurrency(
                      analytics.balance
                    )}
                  </strong>{" "}
                  remaining after expenses.
                </p>

              </div>

              <div className="text-left md:text-right">

                <p className="text-indigo-200 text-sm">
                  Savings Rate
                </p>

                <p className="text-4xl font-bold mt-1">
                  {savingsRate}%
                </p>

              </div>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}

// ======================================
// Summary Card
// ======================================

function SummaryCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconClass,
}) {
  return (
    <div
      className="
        bg-white
        dark:bg-slate-900
        border
        border-slate-200
        dark:border-slate-800
        rounded-2xl
        p-6
        shadow-lg
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
      "
    >

      <div className="flex items-start justify-between">

        <div>

          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>

          <h2 className="text-2xl md:text-3xl font-bold text-slate-800 dark:text-white mt-2">
            {value}
          </h2>

          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
            {subtitle}
          </p>

        </div>

        <div
          className={`
            w-11
            h-11
            rounded-xl
            flex
            items-center
            justify-center
            ${iconClass}
          `}
        >
          <Icon size={22} />
        </div>

      </div>

    </div>
  );
}

// ======================================
// Stat Card
// ======================================

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  iconClass,
}) {
  return (
    <div
      className="
        bg-white
        dark:bg-slate-900
        border
        border-slate-200
        dark:border-slate-800
        rounded-2xl
        p-5
        shadow-lg
        transition-all
        duration-300
        hover:-translate-y-1
        hover:shadow-xl
      "
    >

      <div className="flex items-center gap-3">

        <div
          className={`
            w-11
            h-11
            rounded-xl
            flex
            items-center
            justify-center
            flex-shrink-0
            ${iconClass}
          `}
        >
          <Icon size={21} />
        </div>

        <div className="min-w-0">

          <p className="text-sm text-slate-500 dark:text-slate-400">
            {title}
          </p>

          <h3 className="text-xl font-bold text-slate-800 dark:text-white truncate">
            {value}
          </h3>

          <p className="text-xs text-slate-400 truncate">
            {subtitle}
          </p>

        </div>

      </div>

    </div>
  );
}

// ======================================
// Empty State
// ======================================

function EmptyState({ message }) {
  return (
    <div
      className="
        h-[280px]
        flex
        items-center
        justify-center
        text-center
        text-slate-400
        dark:text-slate-500
      "
    >

      <div>

        <Receipt
          size={40}
          className="mx-auto mb-3 opacity-40"
        />

        <p>{message}</p>

      </div>

    </div>
  );
}

export default Analytics;