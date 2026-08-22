import {
  Menu,
  X,
  LayoutDashboard,
  ReceiptText,
  IndianRupee,
  Wallet,
  Sparkles,
  Settings,
  LogOut,
} from "lucide-react";

import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function MobileSidebar() {
  const [open, setOpen] = useState(false);

  const { logout } = useAuth();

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
      name: "Budget",
      path: "/budget",
      icon: <Wallet size={20} />,
    },
    {
      name: "AI Advisor",
      path: "/dashboard",
      icon: <Sparkles size={20} />,
    },
    {
      name: "Settings",
      path: "/settings",
      icon: <Settings size={20} />,
    },
  ];

  return (
    <>
      {/* Top Bar */}

      <div className="lg:hidden flex items-center justify-between bg-slate-900 text-white p-4">

        <h1 className="text-xl font-bold">
          💰 ExpenseAI
        </h1>

        <button onClick={() => setOpen(true)}>
          <Menu size={28} />
        </button>

      </div>

      {/* Overlay */}

      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Drawer */}

      <aside
        className={`fixed top-0 left-0 h-full w-72 bg-slate-900 text-white z-50 transform transition-transform duration-300 ${
          open
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-6 border-b border-slate-700">

          <h1 className="text-2xl font-bold">
            ExpenseAI
          </h1>

          <button onClick={() => setOpen(false)}>
            <X size={28} />
          </button>

        </div>

        <nav className="p-5 space-y-3">

          {menu.map((item) => (

            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                  isActive
                    ? "bg-indigo-600"
                    : "hover:bg-slate-800"
                }`
              }
            >
              {item.icon}

              {item.name}

            </NavLink>

          ))}

        </nav>

        <div className="absolute bottom-5 w-full px-5">

          <button
            onClick={logout}
            className="w-full bg-red-600 hover:bg-red-700 py-3 rounded-xl flex items-center justify-center gap-3"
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