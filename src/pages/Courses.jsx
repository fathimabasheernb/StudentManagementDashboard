import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";

import CourseDeleteModal from "../components/CourseDeleteModal";

import {
  BookOpen,
  Plus,
  Search,
  Users,
  GraduationCap,
  Pencil,
  Trash2,
  X,
  Clock,
  CalendarDays,
} from "lucide-react";

// INITIAL COURSE DATA
const initialCourses = [
  {
    id: 1,
    name: "Computer Science",
    code: "CS101",
    instructor: "Dr. Sarah Johnson",
    duration: "6 Months",
    students: 45,
    category: "Technology",
    status: "Active",
    description:
      "Learn programming, algorithms, data structures and software development fundamentals.",
    startDate: "2026-01-10",
    endDate: "2026-07-10",
    fee: 15000,
    capacity: 60,
  },
  {
    id: 2,
    name: "Business Administration",
    code: "BA202",
    instructor: "Prof. Michael Brown",
    duration: "1 Year",
    students: 38,
    category: "Business",
    status: "Active",
    description:
      "Explore business management, leadership, finance and organizational strategies.",
    startDate: "2026-01-15",
    endDate: "2027-01-15",
    fee: 25000,
    capacity: 50,
  },
  {
    id: 3,
    name: "Data Science",
    code: "DS303",
    instructor: "Dr. Emily Wilson",
    duration: "8 Months",
    students: 32,
    category: "Technology",
    status: "Active",
    description:
      "Develop skills in data analysis, statistics, Python and machine learning.",
    startDate: "2026-02-01",
    endDate: "2026-10-01",
    fee: 20000,
    capacity: 45,
  },
  {
    id: 4,
    name: "Graphic Design",
    code: "GD404",
    instructor: "James Anderson",
    duration: "6 Months",
    students: 27,
    category: "Design",
    status: "Active",
    description:
      "Learn visual communication, typography, branding and digital design.",
    startDate: "2026-03-01",
    endDate: "2026-09-01",
    fee: 12000,
    capacity: 40,
  },
  {
    id: 5,
    name: "Digital Marketing",
    code: "DM505",
    instructor: "Olivia Martin",
    duration: "4 Months",
    students: 21,
    category: "Business",
    status: "Inactive",
    description:
      "Understand social media marketing, SEO, advertising and digital strategies.",
    startDate: "2026-04-01",
    endDate: "2026-08-01",
    fee: 10000,
    capacity: 35,
  },
];

// EMPTY COURSE FORM
const emptyCourse = {
  name: "",
  code: "",
  instructor: "",
  duration: "",
  students: 0,
  category: "Technology",
  status: "Active",
  description: "",
  startDate: "",
  endDate: "",
  fee: "",
  capacity: 50,
};

export default function Courses() {
  const [searchParams, setSearchParams] = useSearchParams();

  // COURSE STATE
  const [courses, setCourses] = useState(() => {
    try {
      const saved = localStorage.getItem("edumanage_courses");

      return saved
        ? JSON.parse(saved).map((course) => ({
            ...emptyCourse,
            ...course,
          }))
        : initialCourses;
    } catch (error) {
      console.error("Unable to load courses:", error);
      return initialCourses;
    }
  });

  // OTHER STATES
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState(null);
  const [deletingCourse, setDeletingCourse] = useState(null);

  const [form, setForm] = useState(emptyCourse);

  // SAVE COURSES TO LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem(
      "edumanage_courses",
      JSON.stringify(courses)
    );
  }, [courses]);

  // SEARCH AND CATEGORY FILTER
  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        (course.name || "").toLowerCase().includes(searchValue) ||
        (course.code || "").toLowerCase().includes(searchValue) ||
        (course.instructor || "").toLowerCase().includes(searchValue);

      const matchesCategory =
        categoryFilter === "All" ||
        course.category === categoryFilter;

      return matchesSearch && matchesCategory;
    });
  }, [courses, search, categoryFilter]);

  // TOTAL ENROLLED STUDENTS
  const totalStudents = courses.reduce(
    (total, course) =>
      total + Number(course.students || 0),
    0
  );

  // OPEN ADD COURSE MODAL
  const openAddModal = () => {
    setEditingCourse(null);
    setForm({ ...emptyCourse });
    setShowModal(true);
  };

  // OPEN EDIT COURSE MODAL
  const openEditModal = (course) => {
    setEditingCourse(course);

    setForm({
      ...emptyCourse,
      ...course,
    });

    setShowModal(true);
  };

  // OPEN EDIT MODAL FROM COURSE DETAILS PAGE
  useEffect(() => {
    const editId = searchParams.get("edit");

    if (!editId) return;

    const selectedCourse = courses.find(
      (course) => String(course.id) === String(editId)
    );

    if (selectedCourse) {
      openEditModal(selectedCourse);
    }

    // Remove edit query parameter after opening the modal
    setSearchParams({}, { replace: true });
  }, [courses, searchParams, setSearchParams]);

  // CLOSE COURSE FORM
  const closeFormModal = () => {
    setShowModal(false);
    setEditingCourse(null);
    setForm({ ...emptyCourse });
  };

  // HANDLE FORM SUBMISSION
  const handleSubmit = (e) => {
    e.preventDefault();

    // REQUIRED FIELD VALIDATION
    if (
      !form.name.trim() ||
      !form.code.trim() ||
      !form.instructor.trim()
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    // VALIDATE COURSE DATES
    if (
      form.startDate &&
      form.endDate &&
      new Date(form.endDate) < new Date(form.startDate)
    ) {
      alert("End date cannot be earlier than the start date.");
      return;
    }

    // VALIDATE STUDENT CAPACITY
    if (
      !Number.isInteger(Number(form.capacity)) ||
      Number(form.capacity) < 1
    ) {
      alert("Student capacity must be at least 1.");
      return;
    }

    // VALIDATE ENROLLMENT
    if (
      !Number.isInteger(Number(form.students)) ||
      Number(form.students) < 0
    ) {
      alert("Student enrollment must be a valid non-negative number.");
      return;
    }

    if (Number(form.students) > Number(form.capacity)) {
      alert("Enrolled students cannot exceed the course capacity.");
      return;
    }

    // VALIDATE COURSE FEE
    if (
      !Number.isFinite(Number(form.fee)) ||
      Number(form.fee) < 0
    ) {
      alert("Course fee cannot be negative.");
      return;
    }

    const courseData = {
      ...form,
      name: form.name.trim(),
      code: form.code.trim(),
      instructor: form.instructor.trim(),
      students: Number(form.students),
      capacity: Number(form.capacity),
      fee: Number(form.fee),
    };

    // UPDATE EXISTING COURSE
    if (editingCourse) {
      setCourses((previous) =>
        previous.map((course) =>
          course.id === editingCourse.id
            ? {
                ...courseData,
                id: editingCourse.id,
              }
            : course
        )
      );
    } else {
      // ADD NEW COURSE
      setCourses((previous) => [
        ...previous,
        {
          ...courseData,
          id: Date.now(),
        },
      ]);
    }

    closeFormModal();
  };

  // DELETE COURSE
  const handleDelete = (course) => {
    setDeletingCourse(course);
  };

  // CONFIRM DELETE
  const confirmDelete = () => {
    if (!deletingCourse) return;

    const courseId = deletingCourse.id;

    setCourses((previous) =>
      previous.filter((course) => course.id !== courseId)
    );

    setDeletingCourse(null);
  };

  // FORMAT CURRENCY
  const formatCurrency = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 0,
    });
  };

  return (
    <div className="space-y-7">

      {/* PAGE HEADING */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-1 text-sm text-[#789184]">
            Overview / Management
          </p>

          <h2 className="text-2xl font-bold text-[#28352E]">
            Course Management
          </h2>

          <p className="mt-1 text-sm text-gray-400">
            Organize courses and manage student enrollment.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#315B4B] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#244B3D]"
        >
          <Plus size={18} />
          Add New Course
        </button>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Courses"
          value={courses.length}
          icon={BookOpen}
          description="Available courses"
        />

        <StatCard
          title="Active Courses"
          value={courses.filter((c) => c.status === "Active").length}
          icon={GraduationCap}
          description="Currently running"
        />

        <StatCard
          title="Enrolled Students"
          value={totalStudents}
          icon={Users}
          description="Across all courses"
        />

        <StatCard
          title="Categories"
          value={new Set(courses.map((c) => c.category)).size}
          icon={CalendarDays}
          description="Course categories"
        />
      </div>

      {/* COURSE LIST */}
      <section className="rounded-2xl border border-[#E8EEE9] bg-white p-5 shadow-sm sm:p-6">

        {/* SEARCH AND FILTER */}
        <div className="mb-6 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h3 className="text-lg font-bold text-[#28352E]">
              All Courses
            </h3>

            <p className="mt-1 text-sm text-gray-400">
              View and manage your courses.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            {/* SEARCH */}
            <div className="flex items-center gap-2 rounded-xl border border-[#E8EEE9] bg-[#F7F8F4] px-3 py-2.5">
              <Search size={17} className="text-[#789184]" />

              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search courses..."
                className="w-full bg-transparent text-sm outline-none sm:w-44"
              />
            </div>

            {/* CATEGORY FILTER */}
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-xl border border-[#E8EEE9] bg-[#F7F8F4] px-3 py-2.5 text-sm text-[#315B4B] outline-none"
            >
              <option value="All">All Categories</option>
              <option value="Technology">Technology</option>
              <option value="Business">Business</option>
              <option value="Design">Design</option>
              <option value="Science">Science</option>
            </select>
          </div>
        </div>

        {/* COURSE TABLE */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">

            <thead>
              <tr className="border-y border-[#E8EEE9] bg-[#F7F8F4] text-xs uppercase tracking-wider text-[#789184]">
                <th className="px-4 py-4 font-semibold">
                  Course
                </th>

                <th className="px-4 py-4 font-semibold">
                  Instructor
                </th>

                <th className="px-4 py-4 font-semibold">
                  Duration
                </th>

                <th className="px-4 py-4 font-semibold">
                  Course Fee
                </th>

                <th className="px-4 py-4 font-semibold">
                  Enrollment
                </th>

                <th className="px-4 py-4 font-semibold">
                  Status
                </th>

                <th className="px-4 py-4 text-center font-semibold">
                  Actions
                </th>
              </tr>
            </thead>

            <tbody>
              {filteredCourses.map((course) => {
                const enrolled = Number(course.students || 0);
                const capacity = Number(course.capacity || 50);

                const enrollmentPercentage =
                  capacity > 0
                    ? Math.min((enrolled / capacity) * 100, 100)
                    : 0;

                return (
                  <tr
                    key={course.id}
                    className="border-b border-[#EEF2EE] transition hover:bg-[#FAFCFA]"
                  >

                    {/* COURSE DETAILS */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2EC] text-[#315B4B]">
                          <BookOpen size={20} />
                        </div>

                        <div>
                          <Link
                            to={`/courses/${course.id}`}
                            className="font-semibold text-[#28352E] transition hover:text-[#477D68] hover:underline"
                          >
                            {course.name}
                          </Link>

                          <p className="mt-1 text-xs text-gray-400">
                            {course.code} · {course.category}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* INSTRUCTOR */}
                    <td className="px-4 py-4 text-sm text-[#526158]">
                      {course.instructor}
                    </td>

                    {/* DURATION */}
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-2 text-sm text-[#526158]">
                        <Clock
                          size={15}
                          className="text-[#789184]"
                        />

                        {course.duration || "Not specified"}
                      </div>
                    </td>

                    {/* COURSE FEE */}
                    <td className="px-4 py-4">
                      <span className="text-sm font-semibold text-[#315B4B]">
                        {formatCurrency(course.fee)}
                      </span>
                    </td>

                    {/* ENROLLMENT PROGRESS */}
                    <td className="px-4 py-4">
                      <div className="w-36">
                        <div className="mb-2 flex items-center justify-between">
                          <span className="text-sm font-semibold text-[#526158]">
                            {enrolled} / {capacity}
                          </span>

                          <span className="text-xs text-[#789184]">
                            {Math.round(enrollmentPercentage)}%
                          </span>
                        </div>

                        <div className="h-2 overflow-hidden rounded-full bg-[#EAF2EC]">
                          <div
                            className="h-full rounded-full bg-[#477D68] transition-all"
                            style={{
                              width: `${enrollmentPercentage}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>

                    {/* STATUS */}
                    <td className="px-4 py-4">
                      <span
                        className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                          course.status === "Active"
                            ? "bg-[#EAF2EC] text-[#315B4B]"
                            : "bg-gray-100 text-gray-500"
                        }`}
                      >
                        {course.status}
                      </span>
                    </td>

                    {/* ACTIONS */}
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-center gap-2">

                        <button
                          onClick={() => openEditModal(course)}
                          title="Edit course"
                          className="rounded-lg p-2 text-[#477D68] transition hover:bg-[#EAF2EC]"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(course)}
                          title="Delete course"
                          className="rounded-lg p-2 text-red-400 transition hover:bg-red-50 hover:text-red-600"
                        >
                          <Trash2 size={17} />
                        </button>

                      </div>
                    </td>

                  </tr>
                );
              })}

              {/* EMPTY STATE */}
              {filteredCourses.length === 0 && (
                <tr>
                  <td
                    colSpan="7"
                    className="py-12 text-center text-sm text-gray-400"
                  >
                    No courses found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* TABLE FOOTER */}
        <div className="mt-5 text-sm text-gray-400">
          Showing {filteredCourses.length} of {courses.length} courses
        </div>
      </section>

      {/* ADD / EDIT COURSE MODAL */}
      {showModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/40 p-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              closeFormModal();
            }
          }}
        >
          <div className="my-6 w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl sm:p-8">

            {/* MODAL HEADER */}
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#28352E]">
                  {editingCourse ? "Edit Course" : "Add New Course"}
                </h3>

                <p className="mt-1 text-sm text-gray-400">
                  Enter the course information below.
                </p>
              </div>

              <button
                onClick={closeFormModal}
                className="rounded-lg p-2 text-gray-400 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            {/* COURSE FORM */}
            <form
              onSubmit={handleSubmit}
              className="max-h-[70vh] space-y-4 overflow-y-auto pr-1"
            >

              {/* COURSE NAME */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#526158]">
                  Course Name *
                </label>

                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="Enter course name"
                  className="w-full rounded-xl border border-[#E1E9E2] px-4 py-3 text-sm outline-none focus:border-[#477D68]"
                />
              </div>

              {/* COURSE CODE AND INSTRUCTOR */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#526158]">
                    Course Code *
                  </label>

                  <input
                    required
                    value={form.code}
                    onChange={(e) =>
                      setForm({ ...form, code: e.target.value })
                    }
                    placeholder="e.g. CS101"
                    className="w-full rounded-xl border border-[#E1E9E2] px-4 py-3 text-sm outline-none focus:border-[#477D68]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#526158]">
                    Instructor *
                  </label>

                  <input
                    required
                    value={form.instructor}
                    onChange={(e) =>
                      setForm({ ...form, instructor: e.target.value })
                    }
                    placeholder="Instructor name"
                    className="w-full rounded-xl border border-[#E1E9E2] px-4 py-3 text-sm outline-none focus:border-[#477D68]"
                  />
                </div>

              </div>

              {/* DURATION AND STUDENTS */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#526158]">
                    Duration
                  </label>

                  <input
                    value={form.duration}
                    onChange={(e) =>
                      setForm({ ...form, duration: e.target.value })
                    }
                    placeholder="e.g. 6 Months"
                    className="w-full rounded-xl border border-[#E1E9E2] px-4 py-3 text-sm outline-none focus:border-[#477D68]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#526158]">
                    Number of Students
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={form.students}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        students: Number(e.target.value),
                      })
                    }
                    className="w-full rounded-xl border border-[#E1E9E2] px-4 py-3 text-sm outline-none focus:border-[#477D68]"
                  />
                </div>

              </div>

              {/* COURSE CATEGORY AND STATUS */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#526158]">
                    Category
                  </label>

                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#E1E9E2] bg-white px-4 py-3 text-sm outline-none focus:border-[#477D68]"
                  >
                    <option>Technology</option>
                    <option>Business</option>
                    <option>Design</option>
                    <option>Science</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#526158]">
                    Status
                  </label>

                  <select
                    value={form.status}
                    onChange={(e) =>
                      setForm({ ...form, status: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#E1E9E2] bg-white px-4 py-3 text-sm outline-none focus:border-[#477D68]"
                  >
                    <option>Active</option>
                    <option>Inactive</option>
                  </select>
                </div>

              </div>

              {/* COURSE DESCRIPTION */}
              <div>
                <label className="mb-2 block text-sm font-medium text-[#526158]">
                  Course Description
                </label>

                <textarea
                  rows="3"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Describe what students will learn..."
                  className="w-full resize-none rounded-xl border border-[#E1E9E2] px-4 py-3 text-sm outline-none focus:border-[#477D68]"
                />
              </div>

              {/* COURSE DATES */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#526158]">
                    Start Date
                  </label>

                  <input
                    type="date"
                    value={form.startDate}
                    onChange={(e) =>
                      setForm({ ...form, startDate: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#E1E9E2] px-4 py-3 text-sm outline-none focus:border-[#477D68]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#526158]">
                    End Date
                  </label>

                  <input
                    type="date"
                    min={form.startDate || undefined}
                    value={form.endDate}
                    onChange={(e) =>
                      setForm({ ...form, endDate: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#E1E9E2] px-4 py-3 text-sm outline-none focus:border-[#477D68]"
                  />
                </div>

              </div>

              {/* COURSE FEE AND CAPACITY */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#526158]">
                    Course Fee (₹)
                  </label>

                  <input
                    type="number"
                    min="0"
                    value={form.fee}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        fee: e.target.value,
                      })
                    }
                    placeholder="Enter course fee"
                    className="w-full rounded-xl border border-[#E1E9E2] px-4 py-3 text-sm outline-none focus:border-[#477D68]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-[#526158]">
                    Maximum Student Capacity
                  </label>

                  <input
                    type="number"
                    min="1"
                    value={form.capacity}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        capacity: Number(e.target.value),
                      })
                    }
                    placeholder="Enter maximum students"
                    className="w-full rounded-xl border border-[#E1E9E2] px-4 py-3 text-sm outline-none focus:border-[#477D68]"
                  />
                </div>

              </div>

              {/* FORM BUTTONS */}
              <div className="flex flex-col-reverse gap-3 border-t border-[#EEF2EE] pt-5 sm:flex-row sm:justify-end">

                <button
                  type="button"
                  onClick={closeFormModal}
                  className="rounded-xl border border-[#E1E9E2] px-5 py-3 text-sm font-semibold text-[#526158] transition hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-[#315B4B] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#244B3D]"
                >
                  {editingCourse ? "Save Changes" : "Add Course"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

      {/* DELETE CONFIRMATION MODAL */}
      {deletingCourse && (
        <CourseDeleteModal
          course={deletingCourse}
          onClose={() => setDeletingCourse(null)}
          onConfirm={confirmDelete}
        />
      )}

    </div>
  );
}

// STATISTICS CARD COMPONENT
function StatCard({ title, value, icon: Icon, description }) {
  return (
    <div className="rounded-2xl border border-[#E8EEE9] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">

      <div className="mb-4 flex items-center justify-between">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2EC] text-[#315B4B]">
          <Icon size={21} />
        </div>

        <span className="text-xs font-medium text-[#789184]">
          Overview
        </span>
      </div>

      <h3 className="text-2xl font-bold text-[#28352E]">
        {value}
      </h3>

      <p className="mt-1 text-sm font-semibold text-[#526158]">
        {title}
      </p>

      <p className="mt-1 text-xs text-gray-400">
        {description}
      </p>

    </div>
  );
}