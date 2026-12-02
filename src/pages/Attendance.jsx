import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Users,
  UserCheck,
  UserX,
  Clock,
  Search,
  Check,
  X,
  Download,
  ClipboardCheck,
} from "lucide-react";

const getToday = () => {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000)
    .toISOString()
    .split("T")[0];
};

const statusStyles = {
  Present: "bg-green-100 text-green-700",
  Absent: "bg-red-100 text-red-700",
  Late: "bg-amber-100 text-amber-700",
  Unmarked: "bg-gray-100 text-gray-500",
};

export default function Attendance() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});
  const [selectedDate, setSelectedDate] = useState(getToday());
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const savedStudents = JSON.parse(
      localStorage.getItem("edumanage_students") || "[]"
    );

    setStudents(Array.isArray(savedStudents) ? savedStudents : []);

    const savedAttendance = JSON.parse(
      localStorage.getItem("edumanage_attendance") || "{}"
    );

    setAttendance(savedAttendance);
  }, []);

  const todayAttendance = attendance[selectedDate] || {};

  const getStatus = (studentId) =>
    todayAttendance[studentId] || "Unmarked";

  const markAttendance = (studentId, status) => {
    setAttendance((previous) => {
      const updated = {
        ...previous,
        [selectedDate]: {
          ...(previous[selectedDate] || {}),
          [studentId]: status,
        },
      };

      localStorage.setItem(
        "edumanage_attendance",
        JSON.stringify(updated)
      );

      return updated;
    });
  };

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesSearch =
        student.name?.toLowerCase().includes(search.toLowerCase()) ||
        student.email?.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || getStatus(student.id) === filter;

      return matchesSearch && matchesFilter;
    });
  }, [students, search, filter, attendance, selectedDate]);

  const presentCount = students.filter(
    (student) => getStatus(student.id) === "Present"
  ).length;

  const absentCount = students.filter(
    (student) => getStatus(student.id) === "Absent"
  ).length;

  const lateCount = students.filter(
    (student) => getStatus(student.id) === "Late"
  ).length;

  const unmarkedCount = students.length -
    presentCount - absentCount - lateCount;

  const markAllPresent = () => {
    const updated = {
      ...attendance,
      [selectedDate]: {
        ...todayAttendance,
        ...Object.fromEntries(
          students.map((student) => [student.id, "Present"])
        ),
      },
    };

    setAttendance(updated);
    localStorage.setItem(
      "edumanage_attendance",
      JSON.stringify(updated)
    );
  };

  const exportAttendance = () => {
    const rows = [
      ["Student ID", "Student Name", "Email", "Course", "Date", "Status"],
      ...students.map((student) => [
        student.id,
        student.name,
        student.email,
        student.course,
        selectedDate,
        getStatus(student.id),
      ]),
    ];

    const csv = rows
      .map((row) =>
        row.map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `attendance-${selectedDate}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const formattedDate = new Date(
    `${selectedDate}T00:00:00`
  ).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const summaryCards = [
    {
      title: "Total Students",
      value: students.length,
      icon: Users,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Present",
      value: presentCount,
      icon: UserCheck,
      color: "bg-green-50 text-green-600",
    },
    {
      title: "Absent",
      value: absentCount,
      icon: UserX,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "Late",
      value: lateCount,
      icon: Clock,
      color: "bg-amber-50 text-amber-600",
    },
  ];

  return (
    <div className="dashboard-content space-y-6">
      {/* Page Heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span>Dashboard</span>
            <span>/</span>
            <span className="text-[#315B4B]">Attendance</span>
          </div>

          <h1 className="mt-2 text-2xl font-bold text-[#28352E]">
            Attendance Management
          </h1>

          <p className="mt-1 text-sm text-gray-500">
            Track and manage student attendance records.
          </p>
        </div>

        <button
          onClick={exportAttendance}
          disabled={students.length === 0}
          className="flex items-center gap-2 rounded-xl bg-[#315B4B] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#244B3D] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Download size={17} />
          Export CSV
        </button>
      </div>

      {/* Date Selection */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E5EAE5] bg-white p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-[#EAF2EC] p-3 text-[#315B4B]">
            <CalendarDays size={22} />
          </div>

          <div>
            <p className="text-sm font-semibold text-[#28352E]">
              Attendance Date
            </p>
            <p className="text-xs text-gray-500">
              {formattedDate}
            </p>
          </div>
        </div>

        <input
          type="date"
          value={selectedDate}
          onChange={(event) => setSelectedDate(event.target.value)}
          className="rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-700 outline-none focus:border-[#477D68]"
        />
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="rounded-2xl border border-[#E5EAE5] bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">
                    {card.title}
                  </p>

                  <h2 className="mt-2 text-3xl font-bold text-[#28352E]">
                    {card.value}
                  </h2>
                </div>

                <div className={`rounded-xl p-3 ${card.color}`}>
                  <Icon size={23} />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Attendance Progress */}
      <div className="rounded-2xl border border-[#E5EAE5] bg-white p-5 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-semibold text-[#28352E]">
              Attendance Overview
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Daily attendance completion
            </p>
          </div>

          <span className="text-sm font-semibold text-[#315B4B]">
            {students.length
              ? Math.round(
                  ((presentCount + absentCount + lateCount) /
                    students.length) *
                    100
                )
              : 0}
            % Completed
          </span>
        </div>

        <div className="flex h-3 overflow-hidden rounded-full bg-gray-100">
          {students.length > 0 && (
            <>
              <div
                className="bg-green-500 transition-all"
                style={{
                  width: `${(presentCount / students.length) * 100}%`,
                }}
              />

              <div
                className="bg-red-400 transition-all"
                style={{
                  width: `${(absentCount / students.length) * 100}%`,
                }}
              />

              <div
                className="bg-amber-400 transition-all"
                style={{
                  width: `${(lateCount / students.length) * 100}%`,
                }}
              />
            </>
          )}
        </div>

        <div className="mt-4 flex flex-wrap gap-5 text-xs text-gray-500">
          <span>● Present</span>
          <span>● Absent</span>
          <span>● Late</span>
          <span>● Unmarked: {unmarkedCount}</span>
        </div>
      </div>

      {/* Student Attendance Table */}
      <div className="overflow-hidden rounded-2xl border border-[#E5EAE5] bg-white shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 p-5">
          <div>
            <h2 className="font-semibold text-[#28352E]">
              Student Attendance
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Mark attendance for each student.
            </p>
          </div>

          <button
            onClick={markAllPresent}
            disabled={students.length === 0}
            className="flex items-center gap-2 rounded-xl border border-[#315B4B] px-4 py-2.5 text-sm font-semibold text-[#315B4B] transition hover:bg-[#EAF2EC] disabled:opacity-50"
          >
            <ClipboardCheck size={17} />
            Mark All Present
          </button>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col gap-3 p-5 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              placeholder="Search students..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-[#477D68]"
            />
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#477D68]"
          >
            <option value="All">All Students</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
            <option value="Late">Late</option>
            <option value="Unmarked">Unmarked</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-[#F7F8F4] text-xs uppercase tracking-wide text-gray-500">
              <tr>
                <th className="px-5 py-4">Student</th>
                <th className="px-5 py-4">Student ID</th>
                <th className="px-5 py-4">Course</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4">Mark Attendance</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredStudents.map((student) => {
                const status = getStatus(student.id);

                return (
                  <tr
                    key={student.id}
                    className="transition hover:bg-[#FAFCFA]"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF2EC] font-semibold text-[#315B4B]">
                          {student.name?.charAt(0)?.toUpperCase() || "S"}
                        </div>

                        <div>
                          <p className="font-semibold text-[#28352E]">
                            {student.name}
                          </p>

                          <p className="text-xs text-gray-500">
                            {student.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      #{student.id}
                    </td>

                    <td className="px-5 py-4 text-sm text-gray-600">
                      {student.course || "Not assigned"}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyles[status]}`}
                      >
                        {status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <button
                          title="Mark Present"
                          onClick={() =>
                            markAttendance(student.id, "Present")
                          }
                          className={`rounded-lg p-2 transition ${
                            status === "Present"
                              ? "bg-green-600 text-white"
                              : "bg-green-50 text-green-700 hover:bg-green-100"
                          }`}
                        >
                          <Check size={17} />
                        </button>

                        <button
                          title="Mark Absent"
                          onClick={() =>
                            markAttendance(student.id, "Absent")
                          }
                          className={`rounded-lg p-2 transition ${
                            status === "Absent"
                              ? "bg-red-600 text-white"
                              : "bg-red-50 text-red-700 hover:bg-red-100"
                          }`}
                        >
                          <X size={17} />
                        </button>

                        <button
                          title="Mark Late"
                          onClick={() =>
                            markAttendance(student.id, "Late")
                          }
                          className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                            status === "Late"
                              ? "bg-amber-500 text-white"
                              : "bg-amber-50 text-amber-700 hover:bg-amber-100"
                          }`}
                        >
                          Late
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredStudents.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-5 py-12 text-center text-sm text-gray-500"
                  >
                    {students.length === 0
                      ? "No students found. Add students first to manage attendance."
                      : "No students match your search or filter."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-4 text-sm text-gray-500">
          Showing {filteredStudents.length} of {students.length} students
        </div>
      </div>
    </div>
  );
}