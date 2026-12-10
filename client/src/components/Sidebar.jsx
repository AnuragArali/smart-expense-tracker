import {
  LayoutDashboard,
  ReceiptText,
  IndianRupee,
  BarChart3,
  Sparkles,
} from "lucide-react";

import { NavLink } from "react-router-dom";

function Sidebar() {
  const menu = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    {
      name: "Expenses",
      path: "/expenses",
      icon: <ReceiptText size={20} />,
    },
    {
      name: "Income",
      path: "/income",
      icon: <IndianRupee size={20} />,
    },
    {
      name: "Analytics",
      path: "/analytics",
      icon: <BarChart3 size={20} />,
    },
    {
      name: "AI Assistant",
      path: "/ai-assistant",
      icon: <Sparkles size={20} />,
    },
  ];

  return (
    <aside
      className="
        w-72
        min-h-screen
        bg-slate-900
        dark:bg-black
        text-white
        hidden
        lg:flex
        flex-col
        shadow-2xl
        flex-shrink-0
        transition-all
        duration-300
      "
    >
      {/* Logo */}

      <div>
        <div className="p-8 border-b border-slate-800">

          <h1 className="text-3xl font-bold tracking-wide">
            💰 ExpenseAI
          </h1>

          <p className="text-slate-400 mt-2 text-sm">
            Smart Finance Manager
          </p>

        </div>

        {/* Navigation */}

        <nav className="mt-5 px-5 space-y-2">

          {menu.map((item) => (

            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/dashboard"}
              className={({ isActive }) =>
                `
                group
                flex
                items-center
                gap-4
                px-5
                py-4
                rounded-xl
                transition-all
                duration-300
                ${
                  isActive
                    ? "bg-indigo-600 shadow-lg shadow-indigo-600/20 translate-x-1"
                    : "hover:bg-slate-800 hover:translate-x-1"
                }
                `
              }
            >

              <span className="group-hover:scale-110 transition-transform duration-200">
                {item.icon}
              </span>

              <span className="text-base font-semibold">
                {item.name}
              </span>

            </NavLink>

          ))}

        </nav>

      </div>

      {/* Footer */}

      <div className="mt-auto border-t border-slate-800 p-6">

        <div className="text-center">

          <p className="text-slate-400 text-sm">
            Smart Expense Tracker
          </p>

          <p className="text-slate-500 text-xs mt-2">
            Version 1.0
          </p>

        </div>

      </div>

    </aside>
  );
}

export default Sidebar;