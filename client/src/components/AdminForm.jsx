
import { useEffect, useState } from "react";
import { X, ShieldCheck } from "lucide-react";

import api from "../services/api";

const emptyForm = {
  fullName: "",
  email: "",
  password: "",
};

const AdminForm = ({ admin, onClose, onSaved }) => {
  const isEditing = Boolean(admin);

  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Load the selected Admin's information when editing.
  useEffect(() => {
    if (admin) {
      setFormData({
        fullName: admin.fullName || "",
        email: admin.email || "",
        password: "",
      });
    } else {
      setFormData(emptyForm);
    }
  }, [admin]);

  // Update form fields.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Create or update an Admin account.
  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const data = { ...formData };

      if (isEditing) {
        // Do not change the password if the field is empty.
        if (!data.password.trim()) {
          delete data.password;
        }

        await api.put(`/admin/accounts/${admin._id}`, data);
      } else {
        await api.post("/admin/accounts", data);
      }

      await onSaved();
      onClose();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to save Admin information."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-white/10 bg-[#080D1A] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
      <div className="my-auto w-full max-w-xl rounded-2xl border border-white/10 bg-[#0D1528] shadow-2xl">

        {/* Modal heading */}
        <div className="flex items-center justify-between border-b border-white/10 p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/15 p-3 text-blue-400">
              <ShieldCheck size={22} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-white">
                {isEditing ? "Edit Admin" : "Add New Admin"}
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                {isEditing
                  ? "Update this Admin's account information."
                  : "Create a new Administrator account."}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            aria-label="Close form"
            className="rounded-lg p-2 text-slate-400 transition hover:bg-white/10 hover:text-white disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6">

          {error && (
            <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <div className="space-y-5">

            {/* Full Name */}
            <label className="block text-sm font-medium text-slate-300">
              Full Name

              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter full name"
                autoComplete="name"
                className={inputClass}
                required
                maxLength={100}
              />
            </label>

            {/* Email */}
            <label className="block text-sm font-medium text-slate-300">
              Email Address

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="admin@example.com"
                autoComplete="email"
                className={inputClass}
                required
              />
            </label>

            {/* Password */}
            <label className="block text-sm font-medium text-slate-300">
              {isEditing ? "New Password (Optional)" : "Password"}

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder={
                  isEditing
                    ? "Leave empty to keep current password"
                    : "At least 8 characters"
                }
                autoComplete={
                  isEditing ? "new-password" : "new-password"
                }
                minLength={8}
                className={inputClass}
                required={!isEditing}
              />

              {isEditing && (
                <span className="mt-2 block text-xs font-normal text-slate-500">
                  Only enter a password if you want to change it.
                </span>
              )}
            </label>

          </div>

          {/* Form actions */}
          <div className="mt-8 flex justify-end gap-3 border-t border-white/10 pt-5">

            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/5 disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading
                ? "Saving..."
                : isEditing
                  ? "Save Changes"
                  : "Create Admin"}
            </button>

          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminForm;
