
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [selectedRole, setSelectedRole] = useState("Student");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
  };

  const handleRoleChange = (role) => {
    setSelectedRole(role);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (!formData.email.trim() || !formData.password) {
      setError("Please enter your email and password.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await login({
        email: formData.email.trim(),
        password: formData.password,
        role: selectedRole,
      });

      if (response.user.role === "Admin") {
        navigate("/admin/dashboard", { replace: true });
      } else {
        navigate("/student/profile", { replace: true });
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Login failed. Please check your details and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-md">
      <div className="mb-8">
        <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">
          Welcome Back
        </p>

        <h1 className="text-3xl font-bold tracking-tight text-white">
          Sign in to your account
        </h1>

        <p className="mt-3 text-sm leading-6 text-slate-400">
          Select your account type and enter your login details.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Account Type Selection */}
        <div>
          <label className="mb-3 block text-sm font-semibold text-slate-200">
            Select Account Type
          </label>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleRoleChange("Admin")}
              aria-pressed={selectedRole === "Admin"}
              className={`flex flex-col items-center justify-center gap-2 rounded-xl border px-4 py-5 transition ${
                selectedRole === "Admin"
                  ? "border-blue-500 bg-blue-500/15 text-blue-300 ring-2 ring-blue-500/20"
                  : "border-slate-700 bg-[#111B30] text-slate-400 hover:border-slate-500 hover:text-white"
              }`}
            >
              <ShieldCheck size={25} />
              <span className="text-sm font-semibold">
                Admin
              </span>
              <span className="text-xs opacity-75">
                Administrator
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleRoleChange("Student")}
              aria-pressed={selectedRole === "Student"}
              className={`flex flex-col items-center justify-center gap-2 rounded-xl border px-4 py-5 transition ${
                selectedRole === "Student"
                  ? "border-blue-500 bg-blue-500/15 text-blue-300 ring-2 ring-blue-500/20"
                  : "border-slate-700 bg-[#111B30] text-slate-400 hover:border-slate-500 hover:text-white"
              }`}
            >
              <GraduationCap size={25} />
              <span className="text-sm font-semibold">
                Student
              </span>
              <span className="text-xs opacity-75">
                Student Account
              </span>
            </button>
          </div>
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-slate-300"
          >
            Email Address
          </label>

          <div className="relative">
            <Mail
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email address"
              required
              className="w-full rounded-xl border border-slate-700 bg-[#111B30] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-sm font-medium text-slate-300"
          >
            Password
          </label>

          <div className="relative">
            <LockKeyhole
              size={18}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
            />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              className="w-full rounded-xl border border-slate-700 bg-[#111B30] py-3.5 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />

            <button
              type="button"
              onClick={() => setShowPassword((previous) => !previous)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 transition hover:text-white"
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm leading-6 text-red-400"
          >
            {error}
          </div>
        )}

        {/* Login Button */}
        <button
          type="submit"
          disabled={submitting}
          className="flex w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "Signing in..." : `Sign in as ${selectedRole}`}
        </button>
      </form>

      {/* Registration Link */}
      <div className="mt-7 border-t border-slate-700/70 pt-6 text-center">
        <p className="text-sm text-slate-400">
          Don't have an account yet?
        </p>

        <Link
          to="/register"
          className="mt-2 inline-flex items-center justify-center font-semibold text-blue-400 transition hover:text-blue-300"
        >
          Create one
        </Link>
      </div>
    </div>
  );
};

export default Login;
