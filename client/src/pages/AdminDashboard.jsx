
import { useEffect, useState } from "react";
import {
  BookOpen,
  GraduationCap,
  Users,
  RefreshCw,
} from "lucide-react";

import api from "../services/api";

const AdminDashboard = () => {
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchStatistics = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/admin/dashboard");

      setStatistics(response.data.statistics);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Could not load dashboard statistics."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStatistics();
  }, []);

  const summaryCards = [
    {
      title: "Total Students",
      value: statistics?.totalStudents ?? 0,
      icon: Users,
      description: "Registered student accounts",
    },
    {
      title: "Total Admins",
      value: statistics?.totalAdmins ?? 0,
      icon: GraduationCap,
      description: "Administrator accounts",
    },
    {
      title: "Courses",
      value: statistics?.studentsByCourse?.length ?? 0,
      icon: BookOpen,
      description: "Courses with registered students",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome */}
      <section>
        <p className="text-sm font-medium text-blue-400">
          OVERVIEW
        </p>

        <h2 className="mt-2 text-2xl font-bold text-white">
          Welcome to your dashboard
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Monitor student records and academic statistics.
        </p>
      </section>

      {/* Loading */}
      {loading && (
        <div className="rounded-2xl border border-white/10 bg-[#0D1528] p-8 text-center text-slate-400">
          Loading dashboard statistics...
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div
          role="alert"
          className="rounded-xl border border-red-500/20 bg-red-500/10 p-5 text-sm text-red-300"
        >
          <p>{error}</p>

          <button
            type="button"
            onClick={fetchStatistics}
            className="mt-3 inline-flex items-center gap-2 font-semibold text-red-200 hover:text-white"
          >
            <RefreshCw size={15} />
            Try again
          </button>
        </div>
      )}

      {/* Summary cards */}
      {!loading && (
        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {summaryCards.map((card) => {
            const Icon = card.icon;

            return (
              <div
                key={card.title}
                className="rounded-2xl border border-white/10 bg-[#0D1528] p-6 transition hover:border-blue-500/30"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-400">
                      {card.title}
                    </p>

                    <h3 className="mt-3 text-3xl font-bold text-white">
                      {card.value}
                    </h3>
                  </div>

                  <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                    <Icon size={25} />
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-500">
                  {card.description}
                </p>
              </div>
            );
          })}
        </section>
      )}

      {/* Students by course */}
      {!loading && statistics && (
        <section className="grid gap-6 xl:grid-cols-2">

          <div className="rounded-2xl border border-white/10 bg-[#0D1528] p-6">
            <h3 className="text-lg font-bold text-white">
              Students by Course
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Student distribution across courses
            </p>

            <div className="mt-6 space-y-5">
              {statistics.studentsByCourse.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No course information available.
                </p>
              ) : (
                statistics.studentsByCourse.map((item) => {
                  const percentage =
                    statistics.totalStudents > 0
                      ? (item.total / statistics.totalStudents) * 100
                      : 0;

                  return (
                    <div key={item._id}>
                      <div className="mb-2 flex justify-between gap-3 text-sm">
                        <span className="text-slate-300">
                          {item._id}
                        </span>

                        <span className="font-semibold text-white">
                          {item.total}
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full bg-blue-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Students by level */}
          <div className="rounded-2xl border border-white/10 bg-[#0D1528] p-6">
            <h3 className="text-lg font-bold text-white">
              Students by Academic Level
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Student distribution by level
            </p>

            <div className="mt-6 space-y-5">
              {statistics.studentsByLevel.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No academic level information available.
                </p>
              ) : (
                statistics.studentsByLevel.map((item) => {
                  const percentage =
                    statistics.totalStudents > 0
                      ? (item.total / statistics.totalStudents) * 100
                      : 0;

                  return (
                    <div key={item._id}>
                      <div className="mb-2 flex justify-between gap-3 text-sm">
                        <span className="text-slate-300">
                          {item._id}
                        </span>

                        <span className="font-semibold text-white">
                          {item.total}
                        </span>
                      </div>

                      <div className="h-2 overflow-hidden rounded-full bg-white/5">
                        <div
                          className="h-full rounded-full bg-indigo-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

        </section>
      )}
    </div>
  );
};

export default AdminDashboard;
