import { useEffect, useRef, useState } from "react";
import { Moon, Sun } from "lucide-react";

import NotificationBell from "./NotificationBell";
import ProfileDropdown from "./ProfileDropdown";
import EditProfileModal from "./EditProfileModal";
import AvatarUploadModal from "./AvatarUploadModal";
import MobileSidebar from "./MobileSidebar";

import { useTheme } from "../hooks/useTheme";
import { useAuth } from "../hooks/useAuth";

function Navbar() {
  const [showProfile, setShowProfile] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const profileRef = useRef(null);

  const { theme, toggleTheme } = useTheme();
  const { user, updateUser } = useAuth();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const hour = new Date().getHours();
  let greeting = "Good Evening";
  if (hour < 12) {
    greeting = "Good Morning";
  } else if (hour < 18) {
    greeting = "Good Afternoon";
  }

  const date = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const initials = (user?.name || "User")
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .toUpperCase() || "U";

  return (
    <>
      <header className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 px-4 md:px-8 py-4 md:py-5 shadow-sm">
        <div className="flex justify-between items-center gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <MobileSidebar />

            <div className="min-w-0">
              <h1 className="text-xl md:text-3xl font-bold text-slate-800 dark:text-white truncate">
                {greeting},{" "}
                <span className="text-indigo-600 dark:text-indigo-400">
                  {user?.name || "User"}
                </span>
              </h1>

              <p className="text-slate-500 dark:text-slate-400 mt-1 text-sm md:text-base truncate">
                {date}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 md:gap-4 ml-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              title={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              aria-label={
                theme === "dark"
                  ? "Switch to light mode"
                  : "Switch to dark mode"
              }
              className="relative w-11 h-11 rounded-full flex items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-yellow-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-all duration-300 hover:scale-105 active:scale-95"
            >
              {theme === "dark" ? <Sun size={21} /> : <Moon size={21} />}
            </button>

            <NotificationBell />

            <div className="relative" ref={profileRef}>
              <button
                type="button"
                onClick={() => setShowProfile((prev) => !prev)}
                aria-label="Open profile menu"
                className="focus:outline-none"
              >
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt="Profile"
                    className="w-10 h-10 md:w-12 md:h-12 rounded-full object-cover border-2 border-indigo-600 shadow-md hover:scale-105 transition"
                  />
                ) : (
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white flex items-center justify-center text-sm md:text-lg font-bold shadow-lg hover:scale-105 transition">
                    {initials}
                  </div>
                )}
              </button>

              {showProfile && (
                <ProfileDropdown
                  user={user}
                  onEditProfile={() => {
                    setShowProfile(false);
                    setShowEditModal(true);
                  }}
                  onChangeAvatar={() => {
                    setShowProfile(false);
                    setShowAvatarModal(true);
                  }}
                />
              )}
            </div>
          </div>
        </div>
      </header>

      <EditProfileModal
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
        user={user}
        onProfileUpdated={(updatedUser) => updateUser(updatedUser)}
      />

      <AvatarUploadModal
        isOpen={showAvatarModal}
        onClose={() => setShowAvatarModal(false)}
        user={user}
        onUploadSuccess={(updatedUser) => updateUser(updatedUser)}
      />
    </>
  );
}

export default Navbar;
