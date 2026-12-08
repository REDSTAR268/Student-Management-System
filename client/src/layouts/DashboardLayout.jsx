
import { useEffect, useState } from "react";
import {
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { LogOut, X } from "lucide-react";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import AnimatedBackground from "../components/AnimatedBackground";
import { useAuth } from "../context/AuthContext";

const DashboardLayout = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();

  const pageTitles = {
    "/admin/dashboard": "Admin Dashboard",
    "/admin/students": "Manage Students",
    "/student/profile": "My Profile",
    "/admin/settings": "Settings",
    "/student/settings": "Settings",
  };

  const title = pageTitles[location.pathname] || "Dashboard";

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShowLogoutConfirm(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const confirmLogout = () => {
    setShowLogoutConfirm(false);
    logout();
    navigate("/login", { replace: true });
  };

  const requestLogout = () => {
    setMenuOpen(false);
    setShowLogoutConfirm(true);
  };

  const closeMobileMenu = () => {
    setMenuOpen(false);
  };

  return (
    <div className="dashboard-screen theme-surface flex h-screen w-full overflow-hidden">

      <AnimatedBackground />

      {/* Desktop Sidebar */}
      <div className="relative z-10 hidden h-full shrink-0 lg:block">
        <Sidebar onLogoutRequest={requestLogout} />
      </div>

      {/* Mobile Sidebar */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={closeMobileMenu}
            className="absolute inset-0 bg-black/70"
          />

          <div className="relative z-10 h-full w-64">
            <Sidebar
              onLogoutRequest={requestLogout}
              onNavigate={closeMobileMenu}
            />

            <button
              type="button"
              onClick={closeMobileMenu}
              className="absolute right-3 top-5 rounded-lg px-2 py-1 text-xl text-white"
              aria-label="Close sidebar"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="relative z-10 flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">

        <div className="shrink-0">
          <Topbar
            title={title}
            onMenuClick={() => setMenuOpen(true)}
          />
        </div>

        <main className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto p-5 sm:p-8">
          <Outlet />
        </main>
      </div>

      {/* Logout Confirmation */}
      {showLogoutConfirm && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setShowLogoutConfirm(false);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="logout-title"
            className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0D1528] p-6 shadow-2xl"
          >
            <div className="mb-5 flex items-center justify-between">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
                <LogOut size={23} />
              </div>

              <button
                type="button"
                onClick={() => setShowLogoutConfirm(false)}
                aria-label="Close confirmation"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-white/5 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <h2 id="logout-title" className="text-xl font-bold text-white">
              Are you sure?
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Are you sure you want to sign out of your account?
              You will need to log in again to access your dashboard.
            </p>

            <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setShowLogoutConfirm(false)}
                className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/5 hover:text-white"
              >
                Stay
              </button>

              <button
                type="button"
                onClick={confirmLogout}
                className="flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-500"
              >
                <LogOut size={17} />
                Log Out
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default DashboardLayout;
