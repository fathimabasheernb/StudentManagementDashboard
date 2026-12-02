import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  BookOpen,
  GraduationCap,
  Users,
  CalendarDays,
  Clock,
  IndianRupee,
  UserRound,
  Pencil,
  CheckCircle2,
  AlertCircle,
  BookMarked,
  ClipboardList,
  TrendingUp,
  CalendarCheck,
} from "lucide-react";

const STORAGE_KEY = "edumanage_courses";

function formatDate(date) {
  if (!date) return "Not specified";

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return date;
  }

  return parsedDate.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatCurrency(amount) {
  if (amount === "" || amount === null || amount === undefined) {
    return "Not specified";
  }

  return Number(amount).toLocaleString("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  });
}

function DetailCard({ icon: Icon, label, value }) {
  return (
    <div className="rounded-2xl border border-[#E8EEE8] bg-white p-5">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2EC] text-[#477D68]">
        <Icon size={21} />
      </div>

      <p className="text-xs font-medium text-[#8A968D]">
        {label}
      </p>

      <h3 className="mt-2 text-lg font-bold text-[#28352E]">
        {value || "Not specified"}
      </h3>
    </div>
  );
}

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const savedCourses = localStorage.getItem(STORAGE_KEY);
      const courses = savedCourses ? JSON.parse(savedCourses) : [];

      const selectedCourse = courses.find(
        (item) => String(item.id) === String(id)
      );

      setCourse(selectedCourse || null);
    } catch (error) {
      console.error("Unable to load course details:", error);
      setCourse(null);
    } finally {
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#EAF2EC] border-t-[#477D68]" />
          <p className="mt-4 text-sm font-medium text-[#829087]">
            Loading course details...
          </p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="flex min-h-[65vh] items-center justify-center">
        <div className="max-w-md rounded-3xl border border-[#E8EEE8] bg-white p-10 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FFF0F0] text-[#C96F6F]">
            <AlertCircle size={30} />
          </div>

          <h2 className="mt-5 text-xl font-extrabold text-[#28352E]">
            Course Not Found
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#8A968D]">
            The course you're looking for doesn't exist or may have
            been removed.
          </p>

          <Link
            to="/courses"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#315B4B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#244B3D]"
          >
            <ArrowLeft size={17} />
            Back to Courses
          </Link>
        </div>
      </div>
    );
  }

  const enrollment = Number(course.students) || 0;
  const capacity = Number(course.capacity) || 0;

  const enrollmentPercentage =
    capacity > 0
      ? Math.min((enrollment / capacity) * 100, 100)
      : 0;

  const availableSeats = Math.max(capacity - enrollment, 0);

  const isActive = course.status === "Active";

  const handleEdit = () => {
    navigate(`/courses?edit=${course.id}`);
  };

  return (
    <div className="space-y-7 pb-10">

      {/* PAGE HEADER */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <Link
            to="/courses"
            className="mb-4 inline-flex items-center gap-2 text-sm font-semibold text-[#829087] transition hover:text-[#315B4B]"
          >
            <ArrowLeft size={17} />
            Back to Courses
          </Link>

          <h1 className="text-2xl font-extrabold tracking-tight text-[#28352E] sm:text-3xl">
            Course Details
          </h1>

          <p className="mt-2 text-sm text-[#8A968D]">
            View complete information about this course.
          </p>
        </div>

        <button
          onClick={handleEdit}
          className="flex items-center justify-center gap-2 rounded-xl bg-[#315B4B] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#244B3D]"
        >
          <Pencil size={17} />
          Edit Course
        </button>
      </div>

      {/* COURSE OVERVIEW */}
      <div className="overflow-hidden rounded-3xl border border-[#E8EEE8] bg-white shadow-sm">

        <div className="bg-gradient-to-r from-[#244B3D] via-[#315B4B] to-[#477D68] p-7 text-white sm:p-9">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-start gap-5">

              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                <BookOpen size={32} />
              </div>

              <div>
                <div className="mb-3 flex flex-wrap items-center gap-2">

                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                    {course.code || "No Course Code"}
                  </span>

                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">
                    {course.category || "Uncategorized"}
                  </span>

                </div>

                <h2 className="text-2xl font-extrabold sm:text-3xl">
                  {course.name}
                </h2>

                <p className="mt-2 text-sm text-white/75">
                  Course Information & Overview
                </p>
              </div>

            </div>

            <span
              className={`inline-flex w-fit items-center gap-2 rounded-full px-4 py-2 text-xs font-bold ${
                isActive
                  ? "bg-[#DDF4E4] text-[#286443]"
                  : "bg-white/15 text-white"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  isActive ? "bg-[#3B9B61]" : "bg-white/70"
                }`}
              />
              {course.status || "Unknown"}
            </span>

          </div>
        </div>

        {/* COURSE DESCRIPTION */}
        <div className="p-7 sm:p-9">

          <div className="mb-4 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2EC] text-[#477D68]">
              <BookMarked size={20} />
            </div>

            <h3 className="text-lg font-bold text-[#28352E]">
              About This Course
            </h3>
          </div>

          <p className="max-w-4xl text-sm leading-7 text-[#758279]">
            {course.description ||
              "No course description has been added yet. Edit this course to provide more information."}
          </p>

        </div>
      </div>

      {/* STATISTICS */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

        <DetailCard
          icon={Users}
          label="Enrolled Students"
          value={enrollment}
        />

        <DetailCard
          icon={GraduationCap}
          label="Maximum Capacity"
          value={capacity || "Not specified"}
        />

        <DetailCard
          icon={IndianRupee}
          label="Course Fee"
          value={formatCurrency(course.fee)}
        />

        <DetailCard
          icon={Clock}
          label="Course Duration"
          value={course.duration || "Not specified"}
        />

      </div>

      {/* ENROLLMENT PROGRESS */}
      <div className="rounded-3xl border border-[#E8EEE8] bg-white p-7 shadow-sm sm:p-8">

        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF2EC] text-[#477D68]">
                <TrendingUp size={20} />
              </div>

              <h3 className="text-lg font-bold text-[#28352E]">
                Enrollment Overview
              </h3>
            </div>

            <p className="mt-2 text-sm text-[#8A968D]">
              Current student enrollment and available seats.
            </p>
          </div>

          <span className="text-2xl font-extrabold text-[#315B4B]">
            {Math.round(enrollmentPercentage)}%
          </span>

        </div>

        <div className="h-3 overflow-hidden rounded-full bg-[#EDF2ED]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#477D68] to-[#78A58A] transition-all duration-500"
            style={{ width: `${enrollmentPercentage}%` }}
          />
        </div>

        <div className="mt-4 flex flex-wrap justify-between gap-3 text-xs font-medium text-[#8A968D]">
          <span>
            {enrollment} students enrolled
          </span>

          <span>
            {availableSeats} seats available
          </span>
        </div>

      </div>

      {/* COURSE INFORMATION */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* INSTRUCTOR */}
        <div className="rounded-3xl border border-[#E8EEE8] bg-white p-7 shadow-sm">

          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2EC] text-[#477D68]">
              <UserRound size={21} />
            </div>

            <div>
              <h3 className="font-bold text-[#28352E]">
                Instructor Information
              </h3>

              <p className="mt-1 text-xs text-[#8A968D]">
                Course teaching staff
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-2xl bg-[#F7F8F4] p-5">

            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#DDEAE0] text-[#315B4B]">
              <UserRound size={26} />
            </div>

            <div>
              <p className="text-xs text-[#8A968D]">
                Course Instructor
              </p>

              <h4 className="mt-1 text-base font-bold text-[#28352E]">
                {course.instructor || "Not assigned"}
              </h4>
            </div>

          </div>

        </div>

        {/* SCHEDULE */}
        <div className="rounded-3xl border border-[#E8EEE8] bg-white p-7 shadow-sm">

          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2EC] text-[#477D68]">
              <CalendarDays size={21} />
            </div>

            <div>
              <h3 className="font-bold text-[#28352E]">
                Course Schedule
              </h3>

              <p className="mt-1 text-xs text-[#8A968D]">
                Important course dates
              </p>
            </div>
          </div>

          <div className="space-y-4">

            <div className="flex items-center justify-between gap-3 rounded-xl bg-[#F7F8F4] p-4">

              <div className="flex items-center gap-3">
                <CalendarCheck size={19} className="text-[#477D68]" />

                <span className="text-sm font-medium text-[#758279]">
                  Start Date
                </span>
              </div>

              <span className="text-sm font-bold text-[#28352E]">
                {formatDate(course.startDate)}
              </span>

            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl bg-[#F7F8F4] p-4">

              <div className="flex items-center gap-3">
                <CalendarDays size={19} className="text-[#477D68]" />

                <span className="text-sm font-medium text-[#758279]">
                  End Date
                </span>
              </div>

              <span className="text-sm font-bold text-[#28352E]">
                {formatDate(course.endDate)}
              </span>

            </div>

          </div>

        </div>

      </div>

      {/* ADDITIONAL INFORMATION */}
      <div className="rounded-3xl border border-[#E8EEE8] bg-white p-7 shadow-sm">

        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF2EC] text-[#477D68]">
            <ClipboardList size={21} />
          </div>

          <div>
            <h3 className="font-bold text-[#28352E]">
              Additional Information
            </h3>

            <p className="mt-1 text-xs text-[#8A968D]">
              General course information
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          <div>
            <p className="text-xs font-medium text-[#8A968D]">
              Course ID
            </p>

            <p className="mt-2 text-sm font-bold text-[#28352E]">
              #{course.id}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#8A968D]">
              Course Category
            </p>

            <p className="mt-2 text-sm font-bold text-[#28352E]">
              {course.category || "Not specified"}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#8A968D]">
              Course Code
            </p>

            <p className="mt-2 text-sm font-bold text-[#28352E]">
              {course.code || "Not specified"}
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-[#8A968D]">
              Available Seats
            </p>

            <p className="mt-2 text-sm font-bold text-[#28352E]">
              {availableSeats}
            </p>
          </div>

        </div>

      </div>

      {/* BOTTOM ACTION */}
      <div className="flex justify-start">
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 rounded-xl border border-[#DDE7DE] bg-white px-5 py-3 text-sm font-bold text-[#477D68] transition hover:bg-[#EAF2EC]"
        >
          <ArrowLeft size={17} />
          Return to Course Directory
        </Link>
      </div>

    </div>
  );
}

export default CourseDetails;