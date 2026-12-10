import {
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  TrendingDown,
  Wallet,
} from "lucide-react";

function NotificationCard({
  budget,
  totalIncome = 0,
  totalExpense = 0,
}) {
  const notifications = [];

  // ======================================
  // Budget Notifications
  // ======================================

  if (budget) {
    const progress = Number(budget.progress || 0);

    if (progress >= 100) {
      notifications.push({
        type: "danger",
        icon: AlertTriangle,
        title: "Budget Exceeded",
        message:
          "You have exceeded your monthly budget. Consider reducing your expenses.",
      });
    } else if (progress >= 90) {
      notifications.push({
        type: "warning",
        icon: AlertTriangle,
        title: "Budget Almost Exceeded",
        message:
          "You have used more than 90% of your monthly budget.",
      });
    } else if (progress >= 70) {
      notifications.push({
        type: "warning",
        icon: AlertTriangle,
        title: "Budget Warning",
        message:
          "You have used more than 70% of your monthly budget.",
      });
    } else {
      notifications.push({
        type: "success",
        icon: CheckCircle,
        title: "Budget Under Control",
        message:
          "Your spending is currently within a safe range.",
      });
    }
  }

  // ======================================
  // Income vs Expense
  // ======================================

  if (totalIncome > 0 && totalExpense > totalIncome) {
    notifications.push({
      type: "danger",
      icon: TrendingDown,
      title: "Expenses Are Higher",
      message:
        "Your expenses are currently higher than your income.",
    });
  } else if (
    totalIncome > 0 &&
    totalExpense < totalIncome
  ) {
    notifications.push({
      type: "success",
      icon: TrendingUp,
      title: "Positive Cash Flow",
      message:
        "Your income is higher than your expenses.",
    });
  }

  // ======================================
  // Default
  // ======================================

  if (notifications.length === 0) {
    notifications.push({
      type: "info",
      icon: Wallet,
      title: "No Notifications",
      message:
        "Add income and expenses to receive financial insights.",
    });
  }

  // ======================================
  // Colors
  // ======================================

  const styles = {
    danger: {
      bg: "bg-red-50 dark:bg-red-950/30",
      border: "border-red-200 dark:border-red-900",
      icon: "bg-red-100 text-red-600 dark:bg-red-900/50 dark:text-red-400",
    },

    warning: {
      bg: "bg-yellow-50 dark:bg-yellow-950/30",
      border:
        "border-yellow-200 dark:border-yellow-900",
      icon:
        "bg-yellow-100 text-yellow-600 dark:bg-yellow-900/50 dark:text-yellow-400",
    },

    success: {
      bg: "bg-green-50 dark:bg-green-950/30",
      border:
        "border-green-200 dark:border-green-900",
      icon:
        "bg-green-100 text-green-600 dark:bg-green-900/50 dark:text-green-400",
    },

    info: {
      bg: "bg-blue-50 dark:bg-blue-950/30",
      border:
        "border-blue-200 dark:border-blue-900",
      icon:
        "bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-400",
    },
  };

  return (
    <div
      className="
        bg-white
        dark:bg-slate-900
        rounded-2xl
        shadow-lg
        border
        border-slate-200
        dark:border-slate-800
        p-6
      "
    >
      {/* Header */}

      <div className="flex items-center justify-between mb-5">

        <div>
          <h2
            className="
              text-2xl
              font-bold
              text-slate-800
              dark:text-white
            "
          >
            Notifications
          </h2>

          <p
            className="
              text-sm
              text-slate-500
              dark:text-slate-400
              mt-1
            "
          >
            Important updates about your finances
          </p>
        </div>

        <span
          className="
            px-3
            py-1
            rounded-full
            bg-indigo-100
            dark:bg-indigo-900/40
            text-indigo-600
            dark:text-indigo-400
            text-sm
            font-semibold
          "
        >
          {notifications.length}
        </span>

      </div>

      {/* Notifications */}

      <div className="space-y-3">

        {notifications.map(
          (notification, index) => {
            const Icon = notification.icon;
            const style =
              styles[notification.type];

            return (
              <div
                key={index}
                className={`
                  ${style.bg}
                  ${style.border}

                  border

                  rounded-xl

                  p-4

                  flex
                  gap-4
                  items-start

                  transition-all
                  duration-300

                  hover:-translate-y-1
                  hover:shadow-md
                `}
              >

                <div
                  className={`
                    ${style.icon}

                    w-10
                    h-10
                    rounded-full

                    flex
                    items-center
                    justify-center

                    flex-shrink-0
                  `}
                >
                  <Icon size={20} />
                </div>

                <div>

                  <h3
                    className="
                      font-semibold
                      text-slate-800
                      dark:text-white
                    "
                  >
                    {notification.title}
                  </h3>

                  <p
                    className="
                      text-sm
                      text-slate-600
                      dark:text-slate-400
                      mt-1
                    "
                  >
                    {notification.message}
                  </p>

                </div>

              </div>
            );
          }
        )}

      </div>
    </div>
  );
}

export default NotificationCard;