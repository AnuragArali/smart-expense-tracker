import {
  TrendingUp,
  TrendingDown,
  BadgeIndianRupee,
  CalendarDays,
} from "lucide-react";

function FinancialInsights({ expenses }) {
  if (expenses.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4 text-slate-800 dark:text-white">
          Financial Insights
        </h2>

        <p className="text-slate-500 dark:text-slate-400">
          Add some expenses to view analytics.
        </p>
      </div>
    );
  }

  const highestExpense = expenses.reduce((max, expense) =>
    Number(expense.amount) > Number(max.amount) ? expense : max
  );

  const lowestExpense = expenses.reduce((min, expense) =>
    Number(expense.amount) < Number(min.amount) ? expense : min
  );

  const totalSpent = expenses.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  );

  const averageExpense = totalSpent / expenses.length;

  const categoryCount = {};

  expenses.forEach((expense) => {
    categoryCount[expense.category] =
      (categoryCount[expense.category] || 0) + 1;
  });

  const mostUsedCategory = Object.keys(categoryCount).reduce((a, b) =>
    categoryCount[a] > categoryCount[b] ? a : b
  );

  const insights = [
    {
      title: "Highest Expense",
      value: `₹${Number(highestExpense.amount).toLocaleString("en-IN")}`,
      subtitle: highestExpense.title,
      icon: TrendingUp,
      color: "text-red-600 dark:text-red-400",
    },
    {
      title: "Lowest Expense",
      value: `₹${Number(lowestExpense.amount).toLocaleString("en-IN")}`,
      subtitle: lowestExpense.title,
      icon: TrendingDown,
      color: "text-green-600 dark:text-green-400",
    },
    {
      title: "Average Expense",
      value: `₹${averageExpense.toFixed(0)}`,
      subtitle: "Per transaction",
      icon: BadgeIndianRupee,
      color: "text-blue-600 dark:text-blue-400",
    },
    {
      title: "Top Category",
      value: mostUsedCategory,
      subtitle: `${categoryCount[mostUsedCategory]} transactions`,
      icon: CalendarDays,
      color: "text-violet-600 dark:text-violet-400",
    },
  ];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-lg p-6">
      <h2 className="text-xl font-semibold mb-6 text-slate-800 dark:text-white">
        Financial Insights
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {insights.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="border border-slate-200 dark:border-slate-800 rounded-xl p-5"
            >
              <div className="flex justify-between items-center">
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {item.title}
                  </p>

                  <h3 className="text-2xl font-bold mt-2 text-slate-800 dark:text-white">
                    {item.value}
                  </h3>

                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                    {item.subtitle}
                  </p>
                </div>

                <Icon size={32} className={item.color} />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default FinancialInsights;
