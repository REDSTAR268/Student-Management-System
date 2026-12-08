
import { useEffect, useState } from "react";
import {
  BookOpen,
  CalendarDays,
  GraduationCap,
  Mail,
  Phone,
  RefreshCw,
  UserRound,
} from "lucide-react";

import api from "../services/api";

const StudentProfile = () => {
  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/students/profile/me");

      setStudent(response.data.student);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not load your student profile."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const formattedDate = student?.registrationDate
    ? new Date(student.registrationDate).toLocaleDateString(
        "en-GB",
        {
          day: "numeric",
          month: "long",
          year: "numeric",
        }
      )
    : "Not available";

  const profileFields = [
    {
      label: "Full Name",
      value: student?.user?.fullName,
      icon: UserRound,
    },
    {
      label: "Email Address",
      value: student?.user?.email,
      icon: Mail,
    },
    {
      label: "Phone Number",
      value: student?.phone,
      icon: Phone,
    },
    {
      label: "Course",
      value: student?.course,
      icon: BookOpen,
    },
    {
      label: "Academic Level",
      value: student?.level,
      icon: GraduationCap,
    },
    {
      label: "Registration Date",
      value: formattedDate,
      icon: CalendarDays,
    },
  ];

  return (
    <div className="mx-auto max-w-5xl space-y-8">
      <section>
        <p className="text-sm font-medium text-blue-400">
          STUDENT ACCOUNT
        </p>

        <h2 className="mt-2 text-2xl font-bold text-white">
          My Student Profile
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          View your personal and academic information.
        </p>
      </section>

      {loading && (
        <div className="rounded-2xl border border-white/10 bg-[#0D1528] p-8 text-center text-slate-400">
          Loading your profile...
        </div>
      )}

      {!loading && error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-sm text-red-300"
        >
          <p>{error}</p>

          <button
            type="button"
            onClick={fetchProfile}
            className="mt-3 inline-flex items-center gap-2 font-semibold text-red-200 hover:text-white"
          >
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      )}

      {!loading && student && (
        <>
          {/* Profile heading */}
          <section className="flex flex-col gap-5 rounded-2xl border border-white/10 bg-[#0D1528] p-6 sm:flex-row sm:items-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-600/15 text-blue-400">
              <GraduationCap size={38} />
            </div>

            <div>
              <h3 className="text-xl font-bold text-white">
                {student.user?.fullName}
              </h3>

              <p className="mt-1 text-sm text-slate-400">
                {student.user?.email}
              </p>

              <span className="mt-3 inline-block rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-300">
                Student Account
              </span>
            </div>
          </section>

          {/* Profile details */}
          <section className="rounded-2xl border border-white/10 bg-[#0D1528] p-6 sm:p-8">
            <div className="mb-7">
              <h3 className="text-lg font-bold text-white">
                Personal Information
              </h3>

              <p className="mt-1 text-sm text-slate-500">
                Your registered student information
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              {profileFields.map((field) => {
                const Icon = field.icon;

                return (
                  <div
                    key={field.label}
                    className="flex gap-4 rounded-xl border border-white/5 bg-[#111B30] p-4"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                      <Icon size={20} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-xs text-slate-500">
                        {field.label}
                      </p>

                      <p className="mt-2 break-words text-sm font-semibold text-slate-200">
                        {field.value || "Not available"}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default StudentProfile;
