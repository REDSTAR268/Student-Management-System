
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Plus,
  RefreshCw,
  Search,
  ShieldCheck,
  Users,
  Pencil,
  Trash2,
  Mail,
  CalendarDays,
} from "lucide-react";

import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import AdminForm from "../components/AdminForm";

const AdminManagement = () => {
  const { user } = useAuth();

  const [admins, setAdmins] = useState([]);
  const [search, setSearch] = useState("");

  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch all Admin accounts.
  const fetchAdmins = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/admin/accounts");

      setAdmins(response.data.admins || []);
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Unable to load Admin accounts."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch Admin accounts when the page first loads.
  useEffect(() => {
    fetchAdmins();
  }, [fetchAdmins]);

  // Filter Admins by name or email.
  const filteredAdmins = useMemo(() => {
    const searchValue = search.trim().toLowerCase();

    if (!searchValue) {
      return admins;
    }

    return admins.filter((admin) => {
      return (
        admin.fullName?.toLowerCase().includes(searchValue) ||
        admin.email?.toLowerCase().includes(searchValue)
      );
    });
  }, [admins, search]);

  // Open the Add Admin form.
  const handleAdd = () => {
    setSelectedAdmin(null);
    setShowForm(true);
  };

  // Open the Edit Admin form.
  const handleEdit = (admin) => {
    setSelectedAdmin(admin);
    setShowForm(true);
  };

  // Delete an Admin account.
  const handleDelete = async (admin) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete the Admin account belonging to ${admin.fullName}?`
    );

    if (!confirmed) return;

    try {
      await api.delete(`/admin/accounts/${admin._id}`);
      await fetchAdmins();
    } catch (error) {
      window.alert(
        error.response?.data?.message ||
          "Unable to delete this Admin account."
      );
    }
  };

  // Identify the currently logged-in user.
  const currentUserId = user?._id || user?.id;

  // Format account creation dates.
  const formatDate = (date) => {
    if (!date) return "Not available";

    const parsedDate = new Date(date);

    if (Number.isNaN(parsedDate.getTime())) {
      return "Not available";
    }

    return parsedDate.toLocaleDateString();
  };

  return (
    <div className="space-y-7">

      {/* Page heading */}
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-400">
            Administration / Admin Accounts
          </p>

          <h1 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
            Admin Management
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Create, view, update, and manage Administrator accounts.
          </p>
        </div>

        <button
          onClick={handleAdd}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
        >
          <Plus size={19} />
          Add Admin
        </button>
      </div>

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-2">

        <div className="rounded-2xl border border-white/10 bg-[#0D1528] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">
                Total Admin Accounts
              </p>

              <h2 className="mt-2 text-3xl font-bold text-white">
                {admins.length}
              </h2>
            </div>

            <div className="rounded-xl bg-blue-500/15 p-3 text-blue-400">
              <Users size={25} />
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#0D1528] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">
                Search Results
              </p>

              <h2 className="mt-2 text-3xl font-bold text-white">
                {filteredAdmins.length}
              </h2>
            </div>

            <div className="rounded-xl bg-purple-500/15 p-3 text-purple-400">
              <Search size={25} />
            </div>
          </div>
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
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search Admins by name or email..."
            className="w-full rounded-xl border border-white/10 bg-[#0D1528] py-3 pl-12 pr-4 text-sm text-white outline-none placeholder:text-slate-500 focus:border-blue-500"
          />
        </div>

        <button
          onClick={fetchAdmins}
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
            onClick={fetchAdmins}
            className="ml-3 font-semibold underline"
          >
            Try again
          </button>
        </div>
      )}

      {/* Admin accounts */}
      {loading ? (
        <div className="rounded-2xl border border-white/10 bg-[#0D1528] py-16 text-center text-slate-400">
          Loading Admin accounts...
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D1528]">

          {/* Table heading */}
          <div className="border-b border-white/10 p-5">
            <h2 className="font-semibold text-white">
              Administrator Accounts
            </h2>

            <p className="mt-1 text-xs text-slate-400">
              Manage the accounts with administrative access.
            </p>
          </div>

          {filteredAdmins.length === 0 ? (
            <div className="px-5 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-slate-500">
                <Users size={25} />
              </div>

              <h3 className="mt-4 font-semibold text-white">
                No Admin accounts found
              </h3>

              <p className="mt-2 text-sm text-slate-400">
                {search
                  ? "Try searching with another name or email."
                  : "Create an Admin account to get started."}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[760px] text-left">

                <thead className="border-b border-white/10 bg-white/[0.02]">
                  <tr className="text-xs uppercase tracking-wider text-slate-500">
                    <th className="px-6 py-4 font-semibold">
                      Administrator
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Role
                    </th>

                    <th className="px-6 py-4 font-semibold">
                      Created
                    </th>

                    <th className="px-6 py-4 text-right font-semibold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-white/5">
                  {filteredAdmins.map((admin) => {
                    const isProtected =
                      admin.isSuperAdmin === true ||
                      String(admin._id) === String(currentUserId);

                    return (
                      <tr
                        key={admin._id}
                        className="transition hover:bg-white/[0.02]"
                      >

                        {/* Administrator information */}
                        <td className="px-6 py-5">
                          <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 font-bold text-blue-400">
                              {admin.fullName
                                ?.charAt(0)
                                .toUpperCase() || "A"}
                            </div>

                            <div>
                              <p className="font-semibold text-white">
                                {admin.fullName}
                              </p>

                              <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-400">
                                <Mail size={13} />
                                {admin.email}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* Role */}
                        <td className="px-6 py-5">
                          {admin.isSuperAdmin ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1.5 text-xs font-semibold text-purple-400">
                              <ShieldCheck size={14} />
                              Original Admin
                            </span>
                          ) : (
                            <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-400">
                              Administrator
                            </span>
                          )}
                        </td>

                        {/* Creation date */}
                        <td className="px-6 py-5">
                          <span className="flex items-center gap-2 text-sm text-slate-400">
                            <CalendarDays size={15} />
                            {formatDate(admin.createdAt)}
                          </span>
                        </td>

                        {/* Actions */}
                        <td className="px-6 py-5">
                          <div className="flex items-center justify-end gap-2">

                            {isProtected ? (
                              <span className="text-xs font-medium text-slate-500">
                                Protected Account
                              </span>
                            ) : (
                              <>
                                <button
                                  onClick={() => handleEdit(admin)}
                                  title="Edit Admin"
                                  aria-label={`Edit ${admin.fullName}`}
                                  className="rounded-lg border border-white/10 p-2.5 text-slate-400 transition hover:border-blue-500/30 hover:bg-blue-500/10 hover:text-blue-400"
                                >
                                  <Pencil size={16} />
                                </button>

                                <button
                                  onClick={() => handleDelete(admin)}
                                  title="Delete Admin"
                                  aria-label={`Delete ${admin.fullName}`}
                                  className="rounded-lg border border-white/10 p-2.5 text-slate-400 transition hover:border-red-500/30 hover:bg-red-500/10 hover:text-red-400"
                                >
                                  <Trash2 size={16} />
                                </button>
                              </>
                            )}

                          </div>
                        </td>

                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          {/* Table footer */}
          <div className="border-t border-white/10 px-5 py-4">
            <p className="text-xs text-slate-500">
              Showing {filteredAdmins.length} of {admins.length} Admin accounts
            </p>
          </div>

        </div>
      )}

      {/* Add/Edit Admin Form */}
      {showForm && (
        <AdminForm
          admin={selectedAdmin}
          onClose={() => setShowForm(false)}
          onSaved={fetchAdmins}
        />
      )}

    </div>
  );
};

export default AdminManagement;
