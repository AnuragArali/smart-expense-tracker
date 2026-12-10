import {
  TrendingUp,
  TrendingDown,
  Wallet,
} from "lucide-react";

function FinanceCards({
  totalIncome,
  totalExpense,
}) {
  const balance = totalIncome - totalExpense;

  const cards = [
    {
      title: "Total Income",
      amount: totalIncome,
      icon: TrendingUp,
      iconBg:
        "bg-green-100 dark:bg-green-500/10",
      iconColor:
        "text-green-600 dark:text-green-400",
      amountColor:
        "text-green-600 dark:text-green-400",
    },
    {
      title: "Total Expenses",
      amount: totalExpense,
      icon: TrendingDown,
      iconBg:
        "bg-red-100 dark:bg-red-500/10",
      iconColor:
        "text-red-600 dark:text-red-400",
      amountColor:
        "text-red-600 dark:text-red-400",
    },
    {
      title: "Balance",
      amount: balance,
      icon: Wallet,
      iconBg:
        "bg-indigo-100 dark:bg-indigo-500/10",
      iconColor:
        "text-indigo-600 dark:text-indigo-400",
      amountColor:
        balance >= 0
          ? "text-indigo-600 dark:text-indigo-400"
          : "text-red-600 dark:text-red-400",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

      {cards.map((card) => {
        const Icon = card.icon;

        return (
          <div
            key={card.title}
            className="
              bg-white
              dark:bg-slate-900
              border
              border-transparent
              dark:border-slate-800
              rounded-2xl
              p-6
              shadow-lg
              hover:shadow-xl
              hover:-translate-y-1
              transition-all
              duration-300
            "
          >

            <div className="flex items-center justify-between">

              <div>

                <p className="
                  text-slate-500
                  dark:text-slate-400
                  text-sm
                  font-medium
                ">
                  {card.title}
                </p>

                <h2
                  className={`
                    text-3xl
                    font-bold
                    mt-2
                    ${card.amountColor}
                  `}
                >
                  ₹{Number(card.amount || 0).toLocaleString("en-IN")}
                </h2>

              </div>

              <div
                className={`
                  p-4
                  rounded-xl
                  ${card.iconBg}
                `}
              >
                <Icon
                  size={26}
                  className={card.iconColor}
                />
              </div>

            </div>

          </div>
        );
      })}

    </div>
  );
}

export default FinanceCards;