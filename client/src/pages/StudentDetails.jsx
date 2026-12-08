
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  CalendarDays,
  GraduationCap,
  Mail,
  Phone,
  RefreshCw,
  UserRound,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";

const StudentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStudent = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get(`/students/${id}`);
      setStudent(response.data.student);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to load student details."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudent();
  }, [id]);

  const details = [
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
      value: student?.registrationDate
        ? new Date(student.registrationDate).toLocaleDateString()
        : "Not available",
      icon: CalendarDays,
    },
  ];

  return (
    <div className="space-y-7">
      <button
        onClick={() => navigate("/admin/students")}
        className="flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-blue-400"
      >
        <ArrowLeft size={18} />
        Back to Students
      </button>

      <div>
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Student Details
        </h1>

        <p className="mt-2 text-sm text-slate-400">
          View the student's academic and personal information.
        </p>
      </div>

      {loading ? (
        <div className="rounded-2xl border border-white/10 bg-[#0D1528] py-16 text-center text-slate-400">
          Loading student details...
        </div>
      ) : error ? (
        <div className="rounded-2xl border border-red-500/20 bg-red-500/10 p-6 text-center">
          <p className="text-sm text-red-400">{error}</p>

          <button
            onClick={fetchStudent}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-red-500/10 px-4 py-2 text-sm font-semibold text-red-400 hover:bg-red-500/20"
          >
            <RefreshCw size={16} />
            Try again
          </button>
        </div>
      ) : student ? (
        <div className="rounded-2xl border border-white/10 bg-[#0D1528] p-6 sm:p-8">
          <div className="flex flex-col items-center gap-4 border-b border-white/10 pb-8 text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-400">
              <UserRound size={38} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white">
                {student.user?.fullName}
              </h2>

              <p className="mt-2 text-sm text-slate-400">
                {student.user?.email}
              </p>

              <span className="mt-3 inline-block rounded-full bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-400">
                Student Account
              </span>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {details.map((detail) => {
              const Icon = detail.icon;

              return (
                <div
                  key={detail.label}
                  className="rounded-xl border border-white/5 bg-[#080D1A] p-5"
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      size={19}
                      className="text-blue-400"
                    />

                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      {detail.label}
                    </p>
                  </div>

                  <p className="mt-3 break-words font-semibold text-white">
                    {detail.value || "Not available"}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default StudentDetails;
