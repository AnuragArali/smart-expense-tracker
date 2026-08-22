import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  Legend,
} from "recharts";

const COLORS = [
  "#2563EB",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
  "#EC4899",
  "#06B6D4",
  "#64748B",
];

function CategoryPieChart({ expenses = [] }) {
  const totals = {};

  expenses.forEach((expense) => {
    totals[expense.category] =
      (totals[expense.category] || 0) +
      Number(expense.amount);
  });

  const data = Object.keys(totals).map((category) => ({
    name: category,
    value: totals[category],
  }));

  const totalAmount = data.reduce(
    (sum, item) => sum + item.value,
    0
  );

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
        h-[430px]
        transition-all
        duration-300
      "
    >
      {/* Header */}

      <div className="flex justify-between items-center mb-5">

        <div>
          <h2
            className="
              text-xl
              md:text-2xl
              font-bold
              text-slate-800
              dark:text-white
            "
          >
            Category Breakdown
          </h2>

          <p className="
            text-slate-500
            dark:text-slate-400
            text-sm
            mt-1
          ">
            Spending by category
          </p>
        </div>

        <span
          className="
            bg-indigo-100
            dark:bg-indigo-500/10
            text-indigo-700
            dark:text-indigo-400
            px-3
            py-1
            rounded-full
            text-sm
            font-semibold
          "
        >
          {data.length} Categories
        </span>

      </div>

      {/* Chart */}

      {data.length === 0 ? (

        <div
          className="
            flex
            items-center
            justify-center
            h-[280px]
            text-slate-500
            dark:text-slate-400
          "
        >
          No expense data available.
        </div>

      ) : (

        <ResponsiveContainer
          width="100%"
          height="85%"
        >

          <PieChart>

            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={65}
              outerRadius={110}
              paddingAngle={3}
              animationDuration={1000}
              label={({ percent }) =>
                `${(percent * 100).toFixed(0)}%`
              }
              labelLine={false}
            >

              {data.map((entry, index) => (

                <Cell
                  key={entry.name}
                  fill={
                    COLORS[
                      index % COLORS.length
                    ]
                  }
                />

              ))}

            </Pie>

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
              itemStyle={{
                color:
                  "var(--tooltip-text)",
              }}
              formatter={(value) => [
                `₹${Number(value).toLocaleString(
                  "en-IN"
                )}`,
                "Amount",
              ]}
            />

            <Legend
              verticalAlign="bottom"
              height={36}
              wrapperStyle={{
                color:
                  "var(--chart-text)",
              }}
            />

          </PieChart>

        </ResponsiveContainer>

      )}

      {/* Total */}

      {totalAmount > 0 && (

        <div className="mt-3 text-center">

          <p className="
            text-slate-500
            dark:text-slate-400
            text-sm
          ">
            Total Expenses
          </p>

          <h3 className="
            text-2xl
            font-bold
            text-slate-800
            dark:text-white
          ">
            ₹{totalAmount.toLocaleString("en-IN")}
          </h3>

        </div>

      )}

    </div>
  );
}

export default CategoryPieChart;