import {
  User,
  Camera,
  LogOut,
} from "lucide-react";
import { useAuth } from "../hooks/useAuth";

function ProfileDropdown({
  user,
  onEditProfile,
  onChangeAvatar,
}) {
  const { logout } = useAuth();

  const initials = (user?.name || "User")
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className="absolute right-0 top-16 w-80 bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden z-50">

      {/* Profile Header */}

      <div className="p-7 text-center border-b border-slate-200 dark:border-slate-800">

        {user?.avatar ? (
          <img
            src={user.avatar}
            alt={user.name}
            className="w-24 h-24 rounded-full object-cover border-4 border-indigo-500 shadow-lg mx-auto"
            onError={(e) => {
              e.target.style.display = "none";
            }}
          />
        ) : (
          <div className="w-24 h-24 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 flex items-center justify-center text-white text-4xl font-bold mx-auto shadow-lg">
            {initials}
          </div>
        )}

        <h2 className="mt-5 text-xl font-bold text-slate-800">
          {user?.name || "User"}
        </h2>

        <p className="text-slate-500 text-sm mt-1">
          {user?.email}
        </p>

      </div>

      {/* Menu */}

      <div className="py-2">

        <button
          onClick={onEditProfile}
          className="w-full flex items-center gap-4 px-6 py-4 hover:bg-slate-100 transition-all duration-200"
        >
          <User size={20} />
          <span className="font-medium">
            Edit Profile
          </span>
        </button>

        <button
          onClick={onChangeAvatar}
          className="w-full flex items-center gap-4 px-6 py-4 hover:bg-slate-100 transition-all duration-200"
        >
          <Camera size={20} />
          <span className="font-medium">
            Change Profile Picture
          </span>
        </button>

      </div>

      {/* Logout */}

      <div className="border-t border-slate-200">

        <button
          onClick={logout}
          className="w-full flex items-center gap-4 px-6 py-4 text-red-600 hover:bg-red-50 transition-all duration-200"
        >
          <LogOut size={20} />
          <span className="font-medium">
            Logout
          </span>
        </button>

      </div>

    </div>
  );
}

export default ProfileDropdown;