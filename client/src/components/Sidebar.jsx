
import {
  GraduationCap,
  LayoutDashboard,
  LogOut,
  Settings,
  Users,
  UserRound,
  ShieldCheck,
} from "lucide-react";

import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = ({ onLogoutRequest, onNavigate }) => {
  const { user, isSuperAdmin } = useAuth();

  const isAdmin = user?.role === "Admin";

  const homePath = isAdmin
    ? "/admin/dashboard"
    : "/student/profile";

  const adminLinks = [
    {
      label: "Dashboard",
      path: "/admin/dashboard",
      icon: LayoutDashboard,
    },
    {
      label: "Manage Students",
      path: "/admin/students",
      icon: Users,
    },

    // Only the Original Admin can see this link.
    ...(isSuperAdmin
      ? [
          {
            label: "Admin Management",
            path: "/admin/accounts",
            icon: ShieldCheck,
          },
        ]
      : []),
  ];

  const studentLinks = [
    {
      label: "My Profile",
      path: "/student/profile",
      icon: UserRound,
    },
  ];

  const links = isAdmin ? adminLinks : studentLinks;

  const settingsPath = isAdmin
    ? "/admin/settings"
    : "/student/settings";

  return (
    <aside className="flex h-full w-64 flex-col border-r border-white/10 bg-[#0D1528]">

      {/* Clickable Brand / Home */}
      <NavLink
        to={homePath}
        onClick={onNavigate}
        aria-label="Go to home page"
        className="flex h-20 shrink-0 items-center gap-3 border-b border-white/10 px-6 transition hover:bg-white/5"
      >
        <div className="rounded-xl bg-blue-600 p-2.5 text-white">
          <GraduationCap size={25} />
        </div>

        <div>
          <h2 className="text-sm font-bold text-white">
            Student Management
          </h2>

          <p className="mt-1 text-[10px] tracking-widest text-slate-500">
            MANAGEMENT PORTAL
          </p>
        </div>
      </NavLink>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto px-4 py-7">
        <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-500">
          Main Menu
        </p>

        <nav className="space-y-2">
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={onNavigate}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-950/40"
                      : "text-slate-400 hover:bg-white/5 hover:text-white"
                  }`
                }
              >
                <Icon size={19} />
                {link.label}
              </NavLink>
            );
          })}
        </nav>

        <p className="mb-4 mt-10 px-3 text-[10px] font-bold uppercase tracking-widest text-slate-500">
          Account
        </p>

        <nav className="space-y-2">
          <NavLink
            to={settingsPath}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "text-slate-400 hover:bg-white/5 hover:text-white"
              }`
            }
          >
            <Settings size={19} />
            Settings
          </NavLink>
        </nav>
      </div>

      {/* Logout */}
      <div className="shrink-0 border-t border-white/10 p-4">
        <button
          type="button"
          onClick={onLogoutRequest}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-400 transition hover:bg-red-500/10"
        >
          <LogOut size={19} />
          Sign Out
        </button>
      </div>

    </aside>
  );
};

export default Sidebar;