
import {
  GraduationCap,
  ShieldCheck,
  Users,
  Sun,
  Moon,
} from "lucide-react";
import { Outlet } from "react-router-dom";

import AnimatedBackground from "./AnimatedBackground";
import { useTheme } from "../context/ThemeContext";

const AuthLayout = () => {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const isDark = theme === "dark";

  return (
    <main className="auth-screen theme-surface">
      <div className="auth-grid">

        {/* LEFT: Animated space and information */}
        <section className="space-panel">

          <AnimatedBackground />

          <div className="space-glow space-glow-one" />
          <div className="space-glow space-glow-two" />
          <div className="space-vignette" />

          <div className="relative z-10 flex h-full flex-col justify-between p-8 xl:p-12">

            {/* Brand heading */}
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-blue-600 p-3 text-white shadow-lg shadow-blue-600/20">
                <GraduationCap size={28} />
              </div>

              <div>
                <h1 className="text-xl font-bold tracking-wide text-white">
                  Student Management
                </h1>

                <p className="mt-1 text-xs tracking-[0.25em] text-slate-400">
                  MANAGEMENT PORTAL
                </p>
              </div>
            </div>

            {/* Main introduction */}
            <div className="my-12 max-w-xl">

              <span className="mb-6 inline-flex rounded-full border border-blue-400/20 bg-blue-400/10 px-4 py-2 text-xs font-semibold tracking-widest text-blue-300">
                YOUR ACADEMIC JOURNEY
              </span>

              <h2 className="text-4xl font-bold leading-tight text-white xl:text-5xl">
                Manage your
                <span className="mt-2 block text-blue-400">
                  academic future.
                </span>
              </h2>

              <p className="mt-6 max-w-md text-sm leading-7 text-slate-400 xl:text-base">
                A central platform for student information, academic
                records, and university administration. Everything
                you need to manage your academic journey in one place.
              </p>

              {/* Feature information */}
              <div className="mt-10 space-y-6">

                <div className="flex items-center gap-4">
                  <div className="rounded-xl border border-blue-400/20 bg-blue-500/10 p-3 text-blue-400">
                    <ShieldCheck size={23} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-slate-100">
                      Secure Access
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      Protected accounts and role-based authentication.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="rounded-xl border border-blue-400/20 bg-blue-500/10 p-3 text-blue-400">
                    <Users size={23} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-slate-100">
                      Student Management
                    </h3>

                    <p className="mt-1 text-xs text-slate-400">
                      Organised student profiles and academic information.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Copyright */}
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} Student Management System. All rights reserved.
            </p>

          </div>
        </section>

        {/* RIGHT: Login and registration */}
        <section className="auth-form-panel">

          {/* Theme switcher */}
          <div className="flex justify-end px-6 pt-6 sm:px-8">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-500/20 bg-slate-500/10 px-4 py-2.5 text-sm font-medium text-current transition hover:bg-slate-500/20 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
            >
              {isDark ? (
                <>
                  <Sun size={17} />
                  <span>Light Mode</span>
                </>
              ) : (
                <>
                  <Moon size={17} />
                  <span>Dark Mode</span>
                </>
              )}
            </button>
          </div>

          {/* Mobile brand */}
          <div className="auth-mobile-brand">
            <div className="rounded-xl bg-blue-600 p-3 text-white">
              <GraduationCap size={25} />
            </div>

            <div>
              <h1 className="text-lg font-bold text-white">
                Student Management
              </h1>

              <p className="text-[10px] tracking-widest text-slate-500">
                MANAGEMENT PORTAL
              </p>
            </div>
          </div>

          {/* Login / Registration form */}
          <div className="auth-form-content">
            <Outlet />
          </div>

          {/* Copyright */}
          <p className="auth-copyright">
            © {new Date().getFullYear()} Student Management System
          </p>

        </section>

      </div>
    </main>
  );
};

export default AuthLayout;
