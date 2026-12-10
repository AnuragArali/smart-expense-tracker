import {
  Menu,
  X,
  LayoutDashboard,
  ReceiptText,
  IndianRupee,
  BarChart3,
  Sparkles,
  LogOut,
} from "lucide-react";

import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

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

function MobileSidebar() {
  const [open, setOpen] = useState(false);
  const { logout } = useAuth();

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        className="lg:hidden p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-700 transition"
      >
        <Menu size={22} />
      </button>

      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-slate-900 text-white z-50 transform transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6 border-b border-slate-700">
          <h1 className="text-2xl font-bold">💰 ExpenseAI</h1>

          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close navigation menu"
          >
            <X size={28} />
          </button>
        </div>

        <nav className="p-5 space-y-2">
          {menu.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end={item.path === "/dashboard"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                  isActive ? "bg-indigo-600" : "hover:bg-slate-800"
                }`
              }
            >
              {item.icon}
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        <div className="absolute bottom-5 w-full px-5">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              logout();
            }}
            className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-xl flex items-center justify-center gap-3 transition"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

export default MobileSidebar;
