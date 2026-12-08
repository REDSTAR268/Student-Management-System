
import { useEffect, useState } from "react";
import { X, UserPlus } from "lucide-react";

import api from "../services/api";

const emptyForm = {
  fullName: "",
  email: "",
  password: "",
  phone: "",
  course: "",
  level: "",
  registrationDate: new Date().toISOString().slice(0, 10),
};

const StudentForm = ({ student, onClose, onSaved }) => {
  const isEditing = Boolean(student);

  const [formData, setFormData] = useState(emptyForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (student) {
      setFormData({
        fullName: student.user?.fullName || "",
        email: student.user?.email || "",
        password: "",
        phone: student.phone || "",
        course: student.course || "",
        level: student.level || "",
        registrationDate: student.registrationDate
          ? new Date(student.registrationDate)
              .toISOString()
              .slice(0, 10)
          : "",
      });
    } else {
      setFormData(emptyForm);
    }
  }, [student]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const data = { ...formData };

      if (isEditing) {
        delete data.password;

        await api.put(`/students/${student._id}`, data);
      } else {
        await api.post("/students", data);
      }

      onSaved();
      onClose();
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to save student information."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-white/10 bg-[#080D1A] px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-blue-500";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm">
      <div className="my-auto w-full max-w-2xl rounded-2xl border border-white/10 bg-[#0D1528] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 p-6">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-blue-500/15 p-3 text-blue-400">
              <UserPlus size={22} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-white">
                {isEditing ? "Edit Student" : "Add New Student"}
              </h2>

              <p className="mt-1 text-xs text-slate-400">
                Enter the student's information below.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6">
          {error && (
            <div className="mb-5 rounded-xl border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="text-sm font-medium text-slate-300">
              Full Name
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Enter full name"
                className={inputClass}
                required
              />
            </label>

            <label className="text-sm font-medium text-slate-300">
              Email Address
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="student@example.com"
                className={inputClass}
                required
              />
            </label>

            {!isEditing && (
              <label className="text-sm font-medium text-slate-300 sm:col-span-2">
                Temporary Password
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="At least 8 characters"
                  minLength={8}
                  className={inputClass}
                  required
                />
              </label>
            )}

            <label className="text-sm font-medium text-slate-300">
              Phone Number
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter phone number"
                className={inputClass}
                required
              />
            </label>

            <label className="text-sm font-medium text-slate-300">
              Course
              <input
                type="text"
                name="course"
                value={formData.course}
                onChange={handleChange}
                placeholder="e.g. Computer Science"
                className={inputClass}
                required
              />
            </label>

            <label className="text-sm font-medium text-slate-300">
              Academic Level
              <select
                name="level"
                value={formData.level}
                onChange={handleChange}
                className={inputClass}
                required
              >
                <option value="">Select level</option>
                <option value="100">100 Level</option>
                <option value="200">200 Level</option>
                <option value="300">300 Level</option>
                <option value="400">400 Level</option>
                <option value="500">500 Level</option>
                <option value="Postgraduate">Postgraduate</option>
              </select>
            </label>

            <label className="text-sm font-medium text-slate-300">
              Registration Date
              <input
                type="date"
                name="registrationDate"
                value={formData.registrationDate}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </label>
          </div>

          <div className="mt-8 flex justify-end gap-3 border-t border-white/10 pt-5">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-white/10 px-5 py-3 text-sm font-semibold text-slate-300 transition hover:bg-white/5"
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
                  : "Add Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default StudentForm;
