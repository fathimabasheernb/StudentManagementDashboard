import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import useStudents from "../hooks/useStudents";
import DeleteModal from "../components/DeleteModal";

import {
  Users,
  UserPlus,
  GraduationCap,
  Search,
  Plus,
  Pencil,
  Trash2,
  X,
  BookOpen,
  Filter,
  Download,
  UserRound,
  Mail,
  Phone,
  Calendar,
  MapPin,
  ShieldCheck,
  Contact,
} from "lucide-react";

const today = new Date().toISOString().split("T")[0];

const initialStudents = [
  {
    id: 1,
    name: "Olivia Martin",
    email: "olivia.martin@gmail.com",
    phone: "+1 234 567 890",
    age: 21,
    gender: "Female",
    course: "Computer Science",
    dateOfBirth: "",
    address: "",
    emergencyContact: "",
    enrollmentDate: today,
    status: "Active",
  },
  {
    id: 2,
    name: "James Anderson",
    email: "james.anderson@gmail.com",
    phone: "+1 987 654 321",
    age: 23,
    gender: "Male",
    course: "Information Technology",
    dateOfBirth: "",
    address: "",
    emergencyContact: "",
    enrollmentDate: today,
    status: "Active",
  },
  {
    id: 3,
    name: "Sophia Williams",
    email: "sophia.w@gmail.com",
    phone: "+1 456 789 123",
    age: 20,
    gender: "Female",
    course: "Business Administration",
    dateOfBirth: "",
    address: "",
    emergencyContact: "",
    enrollmentDate: today,
    status: "Active",
  },
  {
    id: 4,
    name: "Noah Thompson",
    email: "noah.thompson@gmail.com",
    phone: "+1 321 654 987",
    age: 22,
    gender: "Male",
    course: "Computer Science",
    dateOfBirth: "",
    address: "",
    emergencyContact: "",
    enrollmentDate: today,
    status: "Active",
  },
  {
    id: 5,
    name: "Isabella Brown",
    email: "isabella.brown@gmail.com",
    phone: "+1 555 222 333",
    age: 19,
    gender: "Female",
    course: "Data Science",
    dateOfBirth: "",
    address: "",
    emergencyContact: "",
    enrollmentDate: today,
    status: "Active",
  },
  {
    id: 6,
    name: "William Davis",
    email: "william.davis@gmail.com",
    phone: "+1 777 888 999",
    age: 24,
    gender: "Male",
    course: "Information Technology",
    dateOfBirth: "",
    address: "",
    emergencyContact: "",
    enrollmentDate: today,
    status: "Active",
  },
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  age: "",
  gender: "Male",
  course: "Computer Science",
  dateOfBirth: "",
  address: "",
  emergencyContact: "",
  enrollmentDate: new Date().toISOString().split("T")[0],
  status: "Active",
};

const avatarColors = [
  ["#EAF2EC", "#477D68"],
  ["#EAF3F7", "#5687A0"],
  ["#F8EDF1", "#B47B91"],
  ["#F9F0E5", "#B98A50"],
  ["#EDEAF7", "#8275B4"],
];

function normalizeStudent(student) {
  return {
    ...emptyForm,
    ...student,
    dateOfBirth: student.dateOfBirth || "",
    address: student.address || "",
    emergencyContact: student.emergencyContact || "",
    enrollmentDate: student.enrollmentDate || today,
    status: student.status || "Active",
  };
}

function getInitials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function StudentModal({ student, onClose, onSave }) {
  const [form, setForm] = useState(
    student ? normalizeStudent(student) : emptyForm
  );

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });

    setError("");
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#E5ECE5] bg-[#FAFCF9] px-4 py-3 text-sm text-[#28352E] outline-none transition focus:border-[#477D68] focus:ring-2 focus:ring-[#477D68]/10";

  const labelClass = "text-xs font-bold text-[#526257]";

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!form.age || Number(form.age) < 16 || Number(form.age) > 100) {
      setError("Please enter a valid age between 16 and 100.");
      return;
    }

    if (
      form.emergencyContact.trim() &&
      !/^[+0-9()\s-]{7,20}$/.test(form.emergencyContact)
    ) {
      setError("Please enter a valid emergency contact number.");
      return;
    }

    if (!form.enrollmentDate) {
      setError("Please select an enrollment date.");
      return;
    }

    if (
      form.dateOfBirth &&
      new Date(form.dateOfBirth) > new Date()
    ) {
      setError("Date of birth cannot be in the future.");
      return;
    }

    onSave({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      age: Number(form.age),
      address: form.address.trim(),
      emergencyContact: form.emergencyContact.trim(),
    });
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#193A30]/50 p-4 backdrop-blur-sm"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[90vh] w-full max-w-[680px] overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl md:p-8">
        {/* MODAL HEADER */}
        <div className="mb-7 flex items-start justify-between">
          <div>
            <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF2EC] text-[#477D68]">
              <UserPlus size={23} />
            </div>

            <h2 className="text-xl font-extrabold text-[#28352E]">
              {student ? "Edit Student" : "Add New Student"}
            </h2>

            <p className="mt-1 text-xs text-[#858F88]">
              {student
                ? "Update the student's personal and academic information."
                : "Enter the details to register a new student."}
            </p>
          </div>

          <button
            onClick={onClose}
            className="rounded-xl p-2 text-[#858F88] transition hover:bg-[#F0F5F0]"
          >
            <X size={21} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {/* PERSONAL DETAILS */}
          <div className="mb-5">
            <h3 className="text-sm font-extrabold text-[#315B4B]">
              Personal Information
            </h3>

            <p className="mt-1 text-xs text-[#929D94]">
              Basic student and contact information.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className={labelClass}>Full Name *</label>
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Enter full name"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Email Address *</label>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="student@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Phone Number *</label>
              <input
                name="phone"
                value={form.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Age *</label>
              <input
                name="age"
                type="number"
                min="16"
                max="100"
                value={form.age}
                onChange={handleChange}
                placeholder="Enter age"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Gender</label>
              <select
                name="gender"
                value={form.gender}
                onChange={handleChange}
                className={inputClass}
              >
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Date of Birth</label>
              <input
                name="dateOfBirth"
                type="date"
                max={today}
                value={form.dateOfBirth}
                onChange={handleChange}
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Emergency Contact</label>
              <input
                name="emergencyContact"
                value={form.emergencyContact}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Address</label>
              <textarea
                name="address"
                value={form.address}
                onChange={handleChange}
                placeholder="Enter student's full address"
                rows="3"
                className={inputClass}
              />
            </div>
          </div>

          {/* ACADEMIC DETAILS */}
          <div className="mb-5 mt-8">
            <h3 className="text-sm font-extrabold text-[#315B4B]">
              Academic Information
            </h3>

            <p className="mt-1 text-xs text-[#929D94]">
              Course enrollment and academic status.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className={labelClass}>Course</label>
              <select
                name="course"
                value={form.course}
                onChange={handleChange}
                className={inputClass}
              >
                <option>Computer Science</option>
                <option>Information Technology</option>
                <option>Business Administration</option>
                <option>Data Science</option>
                <option>Software Development</option>
              </select>
            </div>

            <div>
              <label className={labelClass}>Enrollment Date *</label>
              <input
                name="enrollmentDate"
                type="date"
                value={form.enrollmentDate}
                onChange={handleChange}
                max={today}
                className={inputClass}
              />
            </div>

            <div className="sm:col-span-2">
              <label className={labelClass}>Academic Status</label>
              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Graduated">Graduated</option>
              </select>
            </div>
          </div>

          {/* ERROR */}
          {error && (
            <p className="mt-5 rounded-xl bg-red-50 p-3 text-xs font-medium text-red-600">
              {error}
            </p>
          )}

          {/* ACTIONS */}
          <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-[#E5ECE5] px-5 py-3 text-sm font-semibold text-[#68766C] transition hover:bg-[#F7F8F4]"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl bg-[#315B4B] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#315B4B]/15 transition hover:bg-[#244B3D]"
            >
              {student ? "Save Changes" : "Add Student"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// ==========================================
// STUDENTS PAGE
// ==========================================

export default function Students() {
  const [searchParams, setSearchParams] = useSearchParams();

  // STUDENT STATE
  const [students, setStudents] = useState(() => {
    try {
      const saved = localStorage.getItem("edumanage_students");
      const data = saved ? JSON.parse(saved) : initialStudents;

      return data.map(normalizeStudent);
    } catch {
      return initialStudents;
    }
  });

  // STUDENT PROFILE IMAGES
  // IMPORTANT: This hook must come AFTER the students state.
  const {
    avatars,
    loading: avatarsLoading,
    error: avatarsError,
  } = useStudents(students);

  const [search, setSearch] = useState("");
  const [genderFilter, setGenderFilter] = useState("All");
  const [courseFilter, setCourseFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [deletingStudent, setDeletingStudent] = useState(null);

  // SAVE STUDENTS
  useEffect(() => {
    localStorage.setItem("edumanage_students", JSON.stringify(students));
  }, [students]);

  // URL BASED ADD / EDIT
  useEffect(() => {
    const addMode = searchParams.get("add");
    const editId = searchParams.get("edit");

    if (addMode === "true") {
      setEditingStudent(null);
      setModalOpen(true);
    } else if (editId) {
      const selectedStudent = students.find(
        (student) => String(student.id) === String(editId)
      );

      if (selectedStudent) {
        setEditingStudent(selectedStudent);
        setModalOpen(true);
      }
    }
  }, [searchParams, students]);

  const openAddModal = () => {
    setEditingStudent(null);
    setModalOpen(true);
    setSearchParams({});
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditingStudent(null);
    setSearchParams({});
  };

  // ADD / UPDATE STUDENT
  const handleSave = (form) => {
    if (editingStudent) {
      setStudents((prev) =>
        prev.map((student) =>
          student.id === editingStudent.id
            ? { ...form, id: editingStudent.id }
            : student
        )
      );
    } else {
      setStudents((prev) => [
        { ...form, id: Date.now() },
        ...prev,
      ]);
    }

    closeModal();
  };

  const handleEdit = (student) => {
    setEditingStudent(student);
    setModalOpen(true);
    setSearchParams({ edit: String(student.id) });
  };

  // DELETE STUDENT
const handleDelete = (student) => {
  setDeletingStudent(student);
};

// CONFIRM DELETE
const confirmDelete = () => {
  if (!deletingStudent) return;

  const studentId = deletingStudent.id;

  setStudents((prev) =>
    prev.filter((student) => student.id !== studentId)
  );

  // Remove the student's cached profile image
  try {
    const savedAvatars = JSON.parse(
      localStorage.getItem("edumanage_student_avatars") || "{}"
    );

    delete savedAvatars[studentId];

    localStorage.setItem(
      "edumanage_student_avatars",
      JSON.stringify(savedAvatars)
    );
  } catch (error) {
    console.error("Unable to update student profile images:", error);
  }

  setDeletingStudent(null);
};

  // SEARCH AND FILTER
  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const searchMatch =
        student.name.toLowerCase().includes(search.toLowerCase()) ||
        student.email.toLowerCase().includes(search.toLowerCase());

      const genderMatch =
        genderFilter === "All" || student.gender === genderFilter;

      const courseMatch =
        courseFilter === "All" || student.course === courseFilter;

      const statusMatch =
        statusFilter === "All" || student.status === statusFilter;

      return searchMatch && genderMatch && courseMatch && statusMatch;
    });
  }, [students, search, genderFilter, courseFilter, statusFilter]);

  // STATISTICS
  const maleCount = students.filter(
    (student) => student.gender === "Male"
  ).length;

  const femaleCount = students.filter(
    (student) => student.gender === "Female"
  ).length;

  const courses = [
    ...new Set(students.map((student) => student.course)),
  ];

  const activeCount = students.filter(
    (student) => student.status === "Active"
  ).length;

  // EXPORT CSV
  const exportCSV = () => {
    const headers = [
      "Student ID",
      "Name",
      "Email",
      "Phone",
      "Age",
      "Gender",
      "Date of Birth",
      "Address",
      "Emergency Contact",
      "Course",
      "Enrollment Date",
      "Status",
    ];

    const rows = filteredStudents.map((student) => [
      student.id,
      student.name,
      student.email,
      student.phone,
      student.age,
      student.gender,
      student.dateOfBirth,
      student.address,
      student.emergencyContact,
      student.course,
      student.enrollmentDate,
      student.status,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob(["\uFEFF" + csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "edumanage-students.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-7">
      {/* PAGE HEADING */}
      <section className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#71917B]">
            STUDENT DIRECTORY
          </p>

          <h1 className="text-2xl font-extrabold tracking-tight text-[#28352E] md:text-3xl">
            Student Management
          </h1>

          <p className="mt-2 text-sm text-[#858F88]">
            Manage, organize and monitor all your students in one place.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#315B4B] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#315B4B]/15 transition hover:-translate-y-1 hover:bg-[#244B3D]"
        >
          <Plus size={19} />
          Add New Student
        </button>
      </section>

      {/* STATISTICS */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          {
            title: "Total Students",
            value: students.length,
            icon: Users,
            color: "#477D68",
            bg: "#EAF2EC",
            note: "Registered students",
          },
          {
            title: "Male Students",
            value: maleCount,
            icon: UserRound,
            color: "#5687A0",
            bg: "#EAF3F7",
            note: "Male registrations",
          },
          {
            title: "Female Students",
            value: femaleCount,
            icon: Users,
            color: "#B47B91",
            bg: "#F8EDF1",
            note: "Female registrations",
          },
          {
            title: "Active Students",
            value: activeCount,
            icon: GraduationCap,
            color: "#B18B50",
            bg: "#F9F1E5",
            note: "Currently enrolled",
          },
        ].map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="dashboard-card rounded-2xl border border-[#E8EEE8] bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-[#858F88]">
                    {item.title}
                  </p>

                  <h3 className="mt-3 text-3xl font-extrabold text-[#28352E]">
                    {item.value}
                  </h3>
                </div>

                <div
                  className="flex h-12 w-12 items-center justify-center rounded-2xl"
                  style={{
                    backgroundColor: item.bg,
                    color: item.color,
                  }}
                >
                  <Icon size={23} />
                </div>
              </div>

              <p className="mt-4 text-[11px] text-[#A0AAA2]">
                {item.note}
              </p>
            </div>
          );
        })}
      </section>

      {/* STUDENT TABLE */}
      <section className="overflow-hidden rounded-2xl border border-[#E8EEE8] bg-white shadow-sm">
        {/* TABLE HEADER */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#EDF1ED] p-5 md:flex-row md:items-center md:p-6">
          <div>
            <h2 className="text-lg font-extrabold text-[#28352E]">
              All Students
            </h2>

            <p className="mt-1 text-xs text-[#858F88]">
              Showing {filteredStudents.length} of {students.length} students
            </p>

            {avatarsLoading && (
              <p className="mt-1 text-[10px] text-[#71917B]">
                Loading student profile photos...
              </p>
            )}

            {avatarsError && (
              <p className="mt-1 text-[10px] text-[#B76B6B]">
                Profile photos could not be loaded. Initials are displayed instead.
              </p>
            )}
          </div>

          <button
            onClick={exportCSV}
            className="flex items-center justify-center gap-2 rounded-xl border border-[#E5ECE5] px-4 py-2.5 text-xs font-bold text-[#477D68] transition hover:bg-[#EAF2EC]"
          >
            <Download size={16} />
            Export CSV
          </button>
        </div>

        {/* SEARCH AND FILTER */}
        <div className="flex flex-col gap-3 border-b border-[#EDF1ED] bg-[#FCFDFC] p-5 md:flex-row md:items-center">
          <div className="flex flex-1 items-center gap-3 rounded-xl border border-[#E8EEE8] bg-white px-4 py-3">
            <Search size={18} className="text-[#91A095]" />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by student name or email..."
              className="w-full bg-transparent text-xs text-[#28352E] outline-none placeholder:text-[#A0AAA2]"
            />
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="flex items-center gap-2 rounded-xl border border-[#E8EEE8] bg-white px-3">
              <Filter size={15} className="text-[#71917B]" />

              <select
                value={genderFilter}
                onChange={(e) => setGenderFilter(e.target.value)}
                className="bg-transparent py-3 text-xs font-medium text-[#526257] outline-none"
              >
                <option value="All">All Genders</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex items-center rounded-xl border border-[#E8EEE8] bg-white px-3">
              <select
                value={courseFilter}
                onChange={(e) => setCourseFilter(e.target.value)}
                className="bg-transparent py-3 text-xs font-medium text-[#526257] outline-none"
              >
                <option value="All">All Courses</option>

                {courses.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center rounded-xl border border-[#E8EEE8] bg-white px-3">
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent py-3 text-xs font-medium text-[#526257] outline-none"
              >
                <option value="All">All Statuses</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Graduated">Graduated</option>
              </select>
            </div>
          </div>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[950px] text-left">
            <thead className="bg-[#F7F8F4]">
              <tr className="text-[10px] font-bold uppercase tracking-wider text-[#858F88]">
                <th className="px-6 py-4">Student</th>
                <th className="px-4 py-4">Phone</th>
                <th className="px-4 py-4">Age</th>
                <th className="px-4 py-4">Gender</th>
                <th className="px-4 py-4">Course</th>
                <th className="px-4 py-4">Status</th>
                <th className="px-4 py-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student, index) => {
                const colors = avatarColors[index % avatarColors.length];

                return (
                  <tr
                    key={student.id}
                    className="border-b border-[#F0F3EF] transition hover:bg-[#F8FAF7]"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        {/* STUDENT AVATAR */}
                        <div
                          className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full text-xs font-bold"
                          style={{
                            backgroundColor: colors[0],
                            color: colors[1],
                          }}
                        >
                          {/* Fallback initials */}
                          <span className="absolute inset-0 flex items-center justify-center">
                            {getInitials(student.name)}
                          </span>

                          {/* API PROFILE IMAGE */}
                          {avatars[student.id] && (
                            <img
                              src={avatars[student.id]}
                              alt={`${student.name} profile`}
                              className="relative z-10 h-full w-full rounded-full object-cover"
                              loading="lazy"
                              onError={(event) => {
                                event.currentTarget.style.display = "none";
                              }}
                            />
                          )}
                        </div>

                        <div>
                          <Link
                            to={`/students/${student.id}`}
                            className="text-xs font-bold text-[#28352E] transition hover:text-[#477D68] hover:underline"
                          >
                            {student.name}
                          </Link>

                          <p className="mt-1 text-[10px] text-[#929D94]">
                            {student.email}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-4 py-4 text-xs text-[#68766C]">
                      {student.phone}
                    </td>

                    <td className="px-4 py-4 text-xs font-semibold text-[#68766C]">
                      {student.age}
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${
                          student.gender === "Female"
                            ? "bg-[#F8EDF1] text-[#B47B91]"
                            : student.gender === "Male"
                            ? "bg-[#EAF3F7] text-[#5687A0]"
                            : "bg-[#EAF2EC] text-[#477D68]"
                        }`}
                      >
                        {student.gender}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2">
                        <BookOpen size={14} className="text-[#86A38D]" />

                        <span className="text-xs text-[#68766C]">
                          {student.course}
                        </span>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-[10px] font-bold ${
                          student.status === "Active"
                            ? "bg-[#EAF2EC] text-[#477D68]"
                            : student.status === "Graduated"
                            ? "bg-[#EAF3F7] text-[#5687A0]"
                            : "bg-[#F9F1E5] text-[#B18B50]"
                        }`}
                      >
                        {student.status}
                      </span>
                    </td>

                    <td className="px-4 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEdit(student)}
                          title="Edit Student"
                          className="rounded-lg p-2 text-[#477D68] transition hover:bg-[#EAF2EC]"
                        >
                          <Pencil size={16} />
                        </button>

                        <button
                          onClick={() => handleDelete(student)}
                          title="Delete Student"
                          className="rounded-lg p-2 text-[#CE7777] transition hover:bg-[#FFF0F0]"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan="7" className="px-6 py-16 text-center">
                    <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF2EC] text-[#477D68]">
                      <Users size={27} />
                    </div>

                    <p className="text-sm font-bold text-[#28352E]">
                      No students found
                    </p>

                    <p className="mt-1 text-xs text-[#929D94]">
                      Try changing your search or filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* TABLE FOOTER */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#EDF1ED] px-6 py-4 sm:flex-row">
          <p className="text-xs text-[#929D94]">
            Displaying {filteredStudents.length} student records
          </p>

          <span className="rounded-lg bg-[#EAF2EC] px-3 py-2 text-xs font-bold text-[#477D68]">
            {students.length} Total Records
          </span>
        </div>
      </section>

      {/* ADD / EDIT MODAL */}
      {modalOpen && (
        <StudentModal
          key={editingStudent?.id || "new-student"}
          student={editingStudent}
          onClose={closeModal}
          onSave={handleSave}
        />
      )}

      {/* DELETE CONFIRMATION MODAL */}
{deletingStudent && (
  <DeleteModal
    student={deletingStudent}
    onClose={() => setDeletingStudent(null)}
    onConfirm={confirmDelete}
  />
)}
    </div>
  );
}