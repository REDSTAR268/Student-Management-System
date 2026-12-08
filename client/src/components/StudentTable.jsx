
import {
  Eye,
  Pencil,
  Trash2,
  Users,
} from "lucide-react";

const StudentTable = ({
  students,
  onView,
  onEdit,
  onDelete,
}) => {
  if (students.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-[#0D1528] px-6 py-16 text-center">
        <Users size={42} className="text-slate-600" />

        <h3 className="mt-4 text-lg font-semibold text-white">
          No students found
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          Try another search or add a new student.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#0D1528]">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[750px] text-left">
          <thead className="border-b border-white/10 bg-white/[0.03]">
            <tr className="text-xs uppercase tracking-wider text-slate-400">
              <th className="px-6 py-4">Student</th>
              <th className="px-6 py-4">Course</th>
              <th className="px-6 py-4">Level</th>
              <th className="px-6 py-4">Phone</th>
              <th className="px-6 py-4 text-right">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/5">
            {students.map((student) => (
              <tr
                key={student._id}
                className="transition hover:bg-white/[0.03]"
              >
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/15 font-semibold text-blue-400">
                      {student.user?.fullName
                        ?.charAt(0)
                        .toUpperCase() || "S"}
                    </div>

                    <div>
                      <p className="font-medium text-white">
                        {student.user?.fullName || "Unknown"}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {student.user?.email || "No email"}
                      </p>
                    </div>
                  </div>
                </td>

                <td className="px-6 py-4 text-sm text-slate-300">
                  {student.course}
                </td>

                <td className="px-6 py-4">
                  <span className="rounded-lg bg-blue-500/10 px-3 py-1.5 text-xs font-medium text-blue-400">
                    {student.level}
                  </span>
                </td>

                <td className="px-6 py-4 text-sm text-slate-300">
                  {student.phone}
                </td>

                <td className="px-6 py-4">
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => onView(student._id)}
                      title="View student"
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-blue-500/10 hover:text-blue-400"
                    >
                      <Eye size={17} />
                    </button>

                    <button
                      onClick={() => onEdit(student)}
                      title="Edit student"
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-amber-500/10 hover:text-amber-400"
                    >
                      <Pencil size={17} />
                    </button>

                    <button
                      onClick={() => onDelete(student._id)}
                      title="Delete student"
                      className="rounded-lg p-2 text-slate-400 transition hover:bg-red-500/10 hover:text-red-400"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentTable;
