
import { useEffect, useRef, useState } from "react";
import {
  Bell,
  ChevronDown,
  Menu,
  UserRound,
  Mail,
  ShieldCheck,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";

const Topbar = ({ title, onMenuClick }) => {
  const { user } = useAuth();
  const { isDark } = useTheme();

  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const notificationRef = useRef(null);
  const profileRef = useRef(null);

  const isDropdownOpen = notificationsOpen || profileOpen;

  const initials = user?.fullName
    ?.split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  // Close dropdowns when clicking outside or pressing Escape.
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setNotificationsOpen(false);
      }

      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setNotificationsOpen(false);
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Main Topbar theme.
  const headerStyle = isDark
    ? "border-white/10 bg-[#0D1528]"
    : "border-slate-200 bg-white";

  const titleStyle = isDark
    ? "text-white"
    : "text-slate-900";

  const menuButtonStyle = isDark
    ? "text-slate-400 hover:bg-white/5 hover:text-white"
    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900";

  const notificationButtonStyle = notificationsOpen
    ? isDark
      ? "bg-[#111D34] text-white"
      : "bg-blue-100 text-blue-800"
    : isDark
      ? "text-slate-400 hover:bg-white/5 hover:text-white"
      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900";

  const profileButtonStyle = profileOpen
    ? isDark
      ? "bg-[#111D34]"
      : "bg-blue-100"
    : isDark
      ? "hover:bg-white/5"
      : "hover:bg-slate-100";

  const profileNameStyle = isDark
    ? "text-white"
    : "text-slate-900";

  const dividerStyle = isDark
    ? "bg-white/10"
    : "bg-slate-200";

  // Dropdown card follows the selected theme.
  const dropdownStyle = isDark
    ? "bg-[#111D34] border-white/10 text-white"
    : "bg-white border-slate-200 text-slate-900";

  const dropdownHeadingStyle = isDark
    ? "text-white"
    : "text-slate-900";

  const dropdownMutedStyle = isDark
    ? "text-slate-400"
    : "text-slate-500";

  const dropdownBorderStyle = isDark
    ? "border-white/10"
    : "border-slate-200";

  const dropdownCloseStyle = isDark
    ? "text-blue-400 hover:bg-white/5"
    : "text-blue-600 hover:bg-blue-50";

  return (
    <>
      {/* Dark overlay behind an open dropdown */}
      {isDropdownOpen && (
        <button
          type="button"
          aria-label="Close dropdown"
          className="fixed inset-0 z-[40] cursor-default bg-slate-950/70 backdrop-blur-[2px]"
          onClick={() => {
            setNotificationsOpen(false);
            setProfileOpen(false);
          }}
        />
      )}

      <header
        className={`relative flex h-20 items-center justify-between border-b px-5 sm:px-8 ${headerStyle}`}
      >
        {/* LEFT SIDE: Page Title */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open navigation menu"
            className={`rounded-lg p-2 transition lg:hidden ${menuButtonStyle}`}
          >
            <Menu size={22} />
          </button>

          <div>
            <h1 className={`text-lg font-bold sm:text-xl ${titleStyle}`}>
              {title}
            </h1>

            <p className="mt-1 hidden text-xs text-slate-500 sm:block">
              Student Management System
            </p>
          </div>
        </div>

        {/* RIGHT SIDE: Notifications and Profile */}
        <div className="flex items-center gap-3 sm:gap-5">

          {/* NOTIFICATIONS */}
          <div className="relative" ref={notificationRef}>
            <button
              type="button"
              aria-label="Notifications"
              aria-expanded={notificationsOpen}
              onClick={() => {
                setNotificationsOpen((previous) => !previous);
                setProfileOpen(false);
              }}
              className={`relative rounded-full p-2 transition ${notificationButtonStyle}`}
            >
              <Bell size={20} />
            </button>

            {notificationsOpen && (
              <div
                role="dialog"
                aria-label="Notifications panel"
                className={`absolute right-0 top-full z-[60] mt-3 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border shadow-2xl ${dropdownStyle}`}
              >
                {/* Header */}
                <div
                  className={`flex items-center justify-between border-b px-5 py-4 ${dropdownBorderStyle}`}
                >
                  <div>
                    <h2 className={`text-sm font-bold ${dropdownHeadingStyle}`}>
                      Notifications
                    </h2>

                    <p className={`mt-1 text-xs ${dropdownMutedStyle}`}>
                      Your latest updates
                    </p>
                  </div>

                  <Bell size={18} className="text-blue-500" />
                </div>

                {/* Empty State */}
                <div className="flex flex-col items-center px-5 py-8 text-center">
                  <div className="mb-3 rounded-full bg-blue-500/10 p-4">
                    <Bell size={24} className="text-blue-500" />
                  </div>

                  <h3 className={`text-sm font-semibold ${dropdownHeadingStyle}`}>
                    You're all caught up!
                  </h3>

                  <p className={`mt-2 max-w-56 text-xs leading-5 ${dropdownMutedStyle}`}>
                    There are no new notifications at the moment.
                    New updates will appear here when available.
                  </p>
                </div>

                {/* Footer */}
                <div className={`border-t px-5 py-3 ${dropdownBorderStyle}`}>
                  <button
                    type="button"
                    onClick={() => setNotificationsOpen(false)}
                    className={`w-full rounded-lg py-2 text-xs font-semibold transition ${dropdownCloseStyle}`}
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* DIVIDER */}
          <div className={`h-8 w-px ${dividerStyle}`} />

          {/* PROFILE */}
          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => {
                setProfileOpen((previous) => !previous);
                setNotificationsOpen(false);
              }}
              aria-label="Open profile information"
              aria-expanded={profileOpen}
              className={`flex items-center gap-3 rounded-xl p-1.5 transition ${profileButtonStyle}`}
            >
              {/* Avatar */}
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-sm font-bold text-white">
                {initials || "U"}
              </div>

              {/* Name and Role */}
              <div className="hidden text-left sm:block">
                <p className={`max-w-36 truncate text-sm font-semibold ${profileNameStyle}`}>
                  {user?.fullName || "User"}
                </p>

                <p className={`text-xs ${dropdownMutedStyle}`}>
                  {user?.role || "Account"}
                </p>
              </div>

              <ChevronDown
                size={16}
                className={`hidden transition-transform sm:block ${
                  profileOpen
                    ? "rotate-180 text-blue-500"
                    : "text-slate-500"
                }`}
              />
            </button>

            {/* PROFILE PANEL */}
            {profileOpen && (
              <div
                role="dialog"
                aria-label="Profile information"
                className={`absolute right-0 top-full z-[60] mt-3 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border shadow-2xl ${dropdownStyle}`}
              >
                {/* Profile Header */}
                <div
                  className={`flex items-center gap-4 border-b px-5 py-5 ${dropdownBorderStyle}`}
                >
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white">
                    {initials || "U"}
                  </div>

                  <div className="min-w-0">
                    <h2 className={`truncate text-sm font-bold ${dropdownHeadingStyle}`}>
                      {user?.fullName || "User"}
                    </h2>

                    <p className={`mt-1 text-xs ${dropdownMutedStyle}`}>
                      {user?.role || "Account"}
                    </p>
                  </div>
                </div>

                {/* Profile Details */}
                <div className="space-y-4 px-5 py-5">

                  {/* Full Name */}
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-blue-500/10 p-2.5 text-blue-500">
                      <UserRound size={18} />
                    </div>

                    <div className="min-w-0">
                      <p className={`text-xs ${dropdownMutedStyle}`}>
                        Full Name
                      </p>

                      <p className={`mt-1 truncate text-sm font-semibold ${dropdownHeadingStyle}`}>
                        {user?.fullName || "Not available"}
                      </p>
                    </div>
                  </div>

                  {/* Email */}
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-blue-500/10 p-2.5 text-blue-500">
                      <Mail size={18} />
                    </div>

                    <div className="min-w-0">
                      <p className={`text-xs ${dropdownMutedStyle}`}>
                        Email Address
                      </p>

                      <p className={`mt-1 break-all text-sm font-semibold ${dropdownHeadingStyle}`}>
                        {user?.email || "Not available"}
                      </p>
                    </div>
                  </div>

                  {/* Role */}
                  <div className="flex items-center gap-3">
                    <div className="rounded-lg bg-blue-500/10 p-2.5 text-blue-500">
                      <ShieldCheck size={18} />
                    </div>

                    <div>
                      <p className={`text-xs ${dropdownMutedStyle}`}>
                        Account Role
                      </p>

                      <p className={`mt-1 text-sm font-semibold ${dropdownHeadingStyle}`}>
                        {user?.role || "Not available"}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className={`border-t px-5 py-3 ${dropdownBorderStyle}`}>
                  <button
                    type="button"
                    onClick={() => setProfileOpen(false)}
                    className={`w-full rounded-lg py-2 text-xs font-semibold transition ${dropdownCloseStyle}`}
                  >
                    Close
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
};

export default Topbar;
