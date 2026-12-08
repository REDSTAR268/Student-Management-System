
import { useCallback, useEffect, useState } from "react";
import {
  Plus,
  RefreshCw,
  Search,
  Users,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import api from "../services/api";
import StudentTable from "../components/StudentTable";
import StudentForm from "../components/StudentForm";

const ManageStudents = () => {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");

  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [page, setPage] = useState(1);

  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 0,
    totalStudents: 0,
    pageSize: 10,
    hasNextPage: false,
    hasPreviousPage: false,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch students from the backend
  const fetchStudents = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/students", {
        params: {
          page,
          limit: 10,
          search,
        },
      });

      const data = response.data;

      // Handle a page that no longer exists
      if (
        data.pagination.totalPages > 0 &&
        page > data.pagination.totalPages
      ) {
        setPage(data.pagination.totalPages);
        return;
      }

      setStudents(data.students || []);
      setPagination(data.pagination);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to load students."
      );
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  // Automatically fetch when page or search changes
  useEffect(() => {
    fetchStudents();
  }, [fetchStudents]);

  // Open the Add Student form
  const handleAdd = () => {
    setSelectedStudent(null);
    setShowForm(true);
  };

  // Open the Edit Student form
  const handleEdit = (student) => {
    setSelectedStudent(student);
    setShowForm(true);
  };

  // Delete a student
  const handleDelete = async (studentId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/students/${studentId}`);

      await fetchStudents();
    } catch (error) {
      window.alert(
        error.response?.data?.message ||
          "Unable to delete student."
      );
    }
  };

  // Handle search input
  const handleSearch = (event) => {
    setSearch(event.target.value);
    setPage(1);
  };

  // Navigate to the previous page
  const handlePreviousPage = () => {
    if (pagination.hasPreviousPage) {
      setPage((currentPage) => currentPage - 1);
    }
  };

  // Navigate to the next page
  const handleNextPage = () => {
    if (pagination.hasNextPage) {
      setPage((currentPage) => currentPage + 1);
    }
  };

  return (
    <div className="space-y-7">

      {/* Page heading */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-400">
            Administration / Students
          </p>

          <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Manage Students
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            View, add, update, and manage student records.
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
        >
          <Plus size={19} />
          Add Student
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2">

        <div className="rounded-2xl border border-white/10 bg-[#0D1528] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">
                Total Students
              </p>

              <h2 className="mt-2 text-3xl font-bold text-white">
                {pagination.totalStudents}
              </h2>
            </div>

            <div className="rounded-xl bg-blue-500/15 p-3 text-blue-400">
              <Users size={25} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0D1528] p-5">
          <p className="text-sm text-slate-400">
            Search Results
          </p>

          <h2 className="mt-2 text-3xl font-bold text-white">
            {pagination.totalStudents}
          </h2>
        </div>

      </div>

      {/* Search and refresh */}
      <div className="flex flex-col gap-3 sm:flex-row">

        <div className="relative flex-1">
          <Search
            size={19}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            type="search"
            value={search}
            onChange={handleSearch}
            placeholder="Search all students by name, email, or course..."
            className="w-full rounded-xl border border-white/10 bg-[#0D1528] py-3 pl-12 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
          />
        </div>

        <button
          onClick={fetchStudents}
          disabled={loading}
          className="flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-[#0D1528] px-5 py-3 text-sm font-medium text-slate-300 transition hover:bg-white/5 disabled:opacity-50"
        >
          <RefreshCw
            size={17}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>

      </div>

      {/* Error message */}
      {error && (
        <div className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          {error}

          <button
            onClick={fetchStudents}
            className="ml-3 font-semibold underline"
          >
            Try again
          </button>
        </div>
      )}

      {/* Student table */}
      {loading ? (
        <div className="rounded-2xl border border-white/10 bg-[#0D1528] py-16 text-center text-slate-400">
          Loading students...
        </div>
      ) : (
        <>
          <StudentTable
            students={students}
            onView={(id) => navigate(`/admin/students/${id}`)}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          {/* Pagination controls */}
          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-white/10 bg-[#0D1528] p-5 sm:flex-row">

            <p className="text-sm text-slate-400">
              Page{" "}
              <span className="font-semibold text-white">
                {page}
              </span>{" "}
              of{" "}
              <span className="font-semibold text-white">
                {Math.max(1, pagination.totalPages)}
              </span>
              {" "}·{" "}
              {pagination.totalStudents} students
            </p>

            <div className="flex items-center gap-3">

              <button
                onClick={handlePreviousPage}
                disabled={!pagination.hasPreviousPage || loading}
                className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft size={17} />
                Previous
              </button>

              <button
                onClick={handleNextPage}
                disabled={!pagination.hasNextPage || loading}
                className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight size={17} />
              </button>

            </div>
          </div>
        </>
      )}

      {/* Add/Edit Student Form */}
      {showForm && (
        <StudentForm
          student={selectedStudent}
          onClose={() => setShowForm(false)}
          onSaved={fetchStudents}
        />
      )}

    </div>
  );
};

export default ManageStudents;
