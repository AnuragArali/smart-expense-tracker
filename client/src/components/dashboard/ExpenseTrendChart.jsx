import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

function ExpenseTrendChart({ expenses = [] }) {
  const data = expenses
    .reduce((acc, expense) => {
      const date = new Date(expense.date).toLocaleDateString(
        "en-IN",
        {
          day: "2-digit",
          month: "short",
        }
      );

      const existing = acc.find(
        (item) => item.date === date
      );

      if (existing) {
        existing.amount += Number(expense.amount);
      } else {
        acc.push({
          date,
          amount: Number(expense.amount),
        });
      }

      return acc;
    }, [])
    .sort(
      (a, b) =>
        new Date(a.date) - new Date(b.date)
    )
    .slice(-7);

  return (
    <div
      className="
        bg-white
        dark:bg-slate-900
        border
        border-slate-200
        dark:border-slate-800
        rounded-2xl
        shadow-lg
        p-6
        transition-all
        duration-300
      "
    >
      <div className="mb-6">
        <h2 className="
          text-xl
          md:text-2xl
          font-bold
          text-slate-800
          dark:text-white
        ">
          Expense Trend
        </h2>

        <p className="
          text-sm
          text-slate-500
          dark:text-slate-400
          mt-1
        ">
          Your spending over the recent days
        </p>
      </div>

      {data.length === 0 ? (
        <div className="
          h-[300px]
          flex
          items-center
          justify-center
          text-slate-500
          dark:text-slate-400
        ">
          No expense data available.
        </div>
      ) : (
        <div className="w-full h-[300px]">
          <ResponsiveContainer
            width="100%"
            height="100%"
          >
            <LineChart data={data}>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke="currentColor"
                className="text-slate-200 dark:text-slate-700"
              />

              <XAxis
                dataKey="date"
                tick={{
                  fill: "currentColor",
                  fontSize: 12,
                }}
                className="text-slate-500 dark:text-slate-400"
              />

              <YAxis
                tick={{
                  fill: "currentColor",
                  fontSize: 12,
                }}
                className="text-slate-500 dark:text-slate-400"
              />

              <Tooltip
                contentStyle={{
                  backgroundColor:
                    "var(--tooltip-bg)",
                  border:
                    "1px solid var(--tooltip-border)",
                  borderRadius: "12px",
                  color:
                    "var(--tooltip-text)",
                }}
                formatter={(value) => [
                  `₹${Number(value).toLocaleString("en-IN")}`,
                  "Expense",
                ]}
              />

              <Line
                type="monotone"
                dataKey="amount"
                stroke="#4f46e5"
                strokeWidth={3}
                dot={{
                  r: 4,
                }}
                activeDot={{
                  r: 7,
                }}
              />

            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

export default ExpenseTrendChart;