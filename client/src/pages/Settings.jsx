
import { useEffect, useState } from "react";

import {
  Moon,
  Sun,
  ShieldCheck,
  UserRound,
  Settings as SettingsIcon,
  Check,
  Pencil,
  X,
  Save,
  Mail,
  Phone,
  GraduationCap,
  BookOpen,
  LoaderCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import api from "../services/api";

// Reusable Profile Input Component
// IMPORTANT: Keep this OUTSIDE the Settings component.
const ProfileInput = ({
  label,
  name,
  value,
  icon: Icon,
  type = "text",
  placeholder,
  onChange,
}) => (
  <div>
    <label
      htmlFor={name}
      className="settings-muted mb-2 block text-sm font-medium"
    >
      {label}
    </label>

    <div className="relative">
      <Icon
        size={18}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
      />

      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required
        maxLength={100}
        className="theme-input w-full rounded-xl border py-3 pl-11 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
      />
    </div>
  </div>
);

// Main Settings Component
const Settings = () => {
  const { user, updateProfile } = useAuth();
  const { theme, setTheme } = useTheme();

  const [editing, setEditing] = useState(false);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [saving, setSaving] = useState(false);

  const [student, setStudent] = useState(null);

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    course: "",
    level: "",
  });

  // Load the user's current information
  useEffect(() => {
    if (!user) return;

    let active = true;

    const loadProfile = async () => {
      setFormData((previous) => ({
        ...previous,
        fullName: user.fullName || "",
        email: user.email || "",
      }));

      if (user.role !== "Student") {
        setStudent(null);
        return;
      }

      try {
        setLoadingProfile(true);

        const response = await api.get(
          "/students/profile/me"
        );

        if (!active) return;

        const studentData = response.data.student;

        setStudent(studentData);

        setFormData((previous) => ({
          ...previous,
          phone: studentData.phone || "",
          course: studentData.course || "",
          level: studentData.level || "",
        }));
      } catch (err) {
        if (active) {
          setError(
            err.response?.data?.message ||
              "Could not load your student profile."
          );
        }
      } finally {
        if (active) {
          setLoadingProfile(false);
        }
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, [user]);

  // Handle input changes
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  // Cancel editing and restore original information
  const handleCancel = () => {
    setFormData({
      fullName: user?.fullName || "",
      email: user?.email || "",
      phone: student?.phone || "",
      course: student?.course || "",
      level: student?.level || "",
    });

    setEditing(false);
    setError("");
    setSuccess("");
  };

  // Save profile information
  const handleSave = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (formData.fullName.trim().length < 2) {
      setError(
        "Full name must contain at least 2 characters."
      );
      return;
    }

    if (!formData.email.trim()) {
      setError("Email address is required.");
      return;
    }

    if (user?.role === "Student") {
      if (
        !formData.phone.trim() ||
        !formData.course.trim() ||
        !formData.level.trim()
      ) {
        setError(
          "Please complete all student information."
        );
        return;
      }
    }

    try {
      setSaving(true);

      const response = await updateProfile({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),

        ...(user?.role === "Student"
          ? {
              phone: formData.phone.trim(),
              course: formData.course.trim(),
              level: formData.level.trim(),
            }
          : {}),
      });

      if (response.student) {
        setStudent(response.student);
      }

      setSuccess(
        "Your profile has been updated successfully."
      );

      setEditing(false);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not update your profile. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="settings-page mx-auto max-w-5xl space-y-7">

      {/* Page Heading */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-wider text-blue-400">
          Account preferences
        </p>

        <h2 className="settings-heading mt-2 text-3xl font-bold">
          Settings
        </h2>

        <p className="settings-muted mt-2">
          Manage your account information and application appearance.
        </p>
      </div>

      {/* Account Information */}
      <section className="theme-card rounded-2xl border p-6">

        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
              <UserRound size={22} />
            </div>

            <div>
              <h3 className="settings-heading font-semibold">
                Account Information
              </h3>

              <p className="settings-muted text-sm">
                Manage your personal profile details.
              </p>
            </div>
          </div>

          {!editing && (
            <button
              type="button"
              onClick={() => {
                setEditing(true);
                setError("");
                setSuccess("");
              }}
              disabled={loadingProfile}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:opacity-50"
            >
              <Pencil size={16} />
              Edit Profile
            </button>
          )}

        </div>

        {loadingProfile ? (
          <div className="flex items-center gap-3 py-8 text-sm text-slate-400">
            <LoaderCircle
              size={20}
              className="animate-spin"
            />
            Loading profile information...
          </div>
        ) : editing ? (

          <form
            onSubmit={handleSave}
            className="space-y-5"
          >

            <div className="grid gap-5 sm:grid-cols-2">

              {/* Full Name */}
              <ProfileInput
                label="Full Name"
                name="fullName"
                value={formData.fullName}
                icon={UserRound}
                placeholder="Enter your full name"
                onChange={handleChange}
              />

              {/* Email */}
              <ProfileInput
                label="Email Address"
                name="email"
                value={formData.email}
                icon={Mail}
                type="email"
                placeholder="Enter your email address"
                onChange={handleChange}
              />

              {/* Student-only fields */}
              {user?.role === "Student" && (
                <>
                  <ProfileInput
                    label="Phone Number"
                    name="phone"
                    value={formData.phone}
                    icon={Phone}
                    type="tel"
                    placeholder="Enter your phone number"
                    onChange={handleChange}
                  />

                  <ProfileInput
                    label="Course"
                    name="course"
                    value={formData.course}
                    icon={BookOpen}
                    placeholder="Enter your course"
                    onChange={handleChange}
                  />

                  <ProfileInput
                    label="Level"
                    name="level"
                    value={formData.level}
                    icon={GraduationCap}
                    placeholder="Enter your level"
                    onChange={handleChange}
                  />
                </>
              )}

            </div>

            {/* Error Message */}
            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400"
              >
                {error}
              </div>
            )}

            {/* Form Buttons */}
            <div className="flex flex-wrap gap-3 border-t border-slate-500/20 pt-5">

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <LoaderCircle
                    size={17}
                    className="animate-spin"
                  />
                ) : (
                  <Save size={17} />
                )}

                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-500/30 px-5 py-3 text-sm font-semibold text-current transition hover:bg-slate-500/10 disabled:opacity-50"
              >
                <X size={17} />
                Cancel
              </button>

            </div>

          </form>

        ) : (

          /* Profile Information Display */
          <div className="grid gap-6 sm:grid-cols-2">

            <div>
              <p className="settings-muted text-xs">
                Full Name
              </p>

              <p className="settings-heading mt-2 font-medium">
                {user?.fullName || "Not available"}
              </p>
            </div>

            <div>
              <p className="settings-muted text-xs">
                Email Address
              </p>

              <p className="settings-heading mt-2 break-all font-medium">
                {user?.email || "Not available"}
              </p>
            </div>

            <div>
              <p className="settings-muted text-xs">
                Account Role
              </p>

              <p className="settings-heading mt-2 font-medium">
                {user?.role || "Not available"}
              </p>
            </div>

            {user?.role === "Student" && (
              <>
                <div>
                  <p className="settings-muted text-xs">
                    Phone Number
                  </p>

                  <p className="settings-heading mt-2 font-medium">
                    {student?.phone || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="settings-muted text-xs">
                    Course
                  </p>

                  <p className="settings-heading mt-2 font-medium">
                    {student?.course || "Not available"}
                  </p>
                </div>

                <div>
                  <p className="settings-muted text-xs">
                    Level
                  </p>

                  <p className="settings-heading mt-2 font-medium">
                    {student?.level || "Not available"}
                  </p>
                </div>
              </>
            )}

          </div>
        )}

        {/* Success Message */}
        {success && (
          <div
            role="status"
            className="mt-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400"
          >
            <span className="inline-flex items-center gap-2">
              <Check size={17} />
              {success}
            </span>
          </div>
        )}

      </section>

      {/* Theme Selection */}
      <section className="theme-card rounded-2xl border p-6">

        <div className="mb-6 flex items-center gap-3">
          <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
            <SettingsIcon size={22} />
          </div>

          <div>
            <h3 className="settings-heading font-semibold">
              Appearance
            </h3>

            <p className="settings-muted text-sm">
              Choose how the application looks.
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">

          {/* Dark Mode */}
          <button
            type="button"
            onClick={() => setTheme("dark")}
            aria-pressed={theme === "dark"}
            className={`theme-option rounded-xl border p-5 text-left transition ${
              theme === "dark"
                ? "theme-option-active"
                : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-slate-800 p-3 text-blue-300">
                <Moon size={22} />
              </div>

              {theme === "dark" && (
                <Check
                  size={21}
                  className="text-blue-400"
                />
              )}
            </div>

            <h4 className="settings-heading mt-4 font-semibold">
              Dark Mode
            </h4>

            <p className="settings-muted mt-1 text-sm">
              Deep navy colours with animated stars.
            </p>

            <div className="theme-preview dark-preview mt-4">
              <span />
              <span />
              <span />
            </div>
          </button>

          {/* Light Mode */}
          <button
            type="button"
            onClick={() => setTheme("light")}
            aria-pressed={theme === "light"}
            className={`theme-option rounded-xl border p-5 text-left transition ${
              theme === "light"
                ? "theme-option-active"
                : ""
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                <Sun size={22} />
              </div>

              {theme === "light" && (
                <Check
                  size={21}
                  className="text-blue-500"
                />
              )}
            </div>

            <h4 className="settings-heading mt-4 font-semibold">
              Light Mode
            </h4>

            <p className="settings-muted mt-1 text-sm">
              Soft blue and snowy white colours.
            </p>

            <div className="theme-preview light-preview mt-4">
              <span />
              <span />
              <span />
            </div>
          </button>

        </div>

        <p className="settings-muted mt-5 text-xs">
          Your theme preference is saved automatically on this browser.
        </p>

      </section>

      {/* Security Information */}
      <section className="theme-card rounded-2xl border p-6">

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-emerald-500/10 p-3 text-emerald-400">
            <ShieldCheck size={22} />
          </div>

          <div>
            <h3 className="settings-heading font-semibold">
              Account Security
            </h3>

            <p className="settings-muted text-sm">
              Your account is protected by authentication.
            </p>
          </div>
        </div>

        <p className="settings-muted mt-5 text-sm leading-6">
          Your profile information is updated through protected
          account endpoints. Only you can update your own profile.
        </p>

      </section>

    </div>
  );
};

export default Settings;
