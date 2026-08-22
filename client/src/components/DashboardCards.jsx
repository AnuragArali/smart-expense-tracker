import {
  Wallet,
  Receipt,
  TrendingUp,
  PiggyBank,
} from "lucide-react";

function DashboardCards({ expenses }) {
  const totalSpent = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const totalTransactions = expenses.length;

  const averageExpense =
    totalTransactions > 0
      ? totalSpent / totalTransactions
      : 0;

  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();

  const monthlyExpenses = expenses.filter((expense) => {
    const date = new Date(expense.date);

    return (
      date.getMonth() === currentMonth &&
      date.getFullYear() === currentYear
    );
  });

  const monthlySpent = monthlyExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  const cards = [
    {
      title: "Total Spending",
      value: `₹${totalSpent.toLocaleString()}`,
      icon: Wallet,
      color: "bg-blue-600",
    },
    {
      title: "This Month",
      value: `₹${monthlySpent.toLocaleString()}`,
      icon: TrendingUp,
      color: "bg-emerald-600",
    },
    {
      title: "Transactions",
      value: totalTransactions,
      icon: Receipt,
      color: "bg-orange-500",
    },
    {
      title: "Average Expense",
      value: `₹${averageExpense.toFixed(0)}`,
      icon: PiggyBank,
      color: "bg-violet-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="bg-white rounded-2xl shadow-lg p-6 border border-slate-200 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex items-center justify-between">

              <div>

                <p className="text-sm text-slate-500">
                  {card.title}
                </p>

                <h2 className="text-3xl font-bold mt-3 text-slate-800">
                  {card.value}
                </h2>

              </div>

              <div
                className={`w-14 h-14 rounded-xl ${card.color} flex items-center justify-center text-white`}
              >
                <Icon size={28} />
              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}

export default DashboardCards;