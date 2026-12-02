import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
  ArrowLeft,
  UserRound,
  Mail,
  Phone,
  Calendar,
  BookOpen,
  GraduationCap,
  Users,
  Pencil,
  MapPin,
  ShieldCheck,
  Clock,
  Contact,
} from "lucide-react";

import { fetchStudentImages } from "../services/studentService";

export default function StudentDetails() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [student, setStudent] = useState(null);
  const [profileImage, setProfileImage] = useState("");
  const [imageLoading, setImageLoading] = useState(false);

  // Load student details
  useEffect(() => {
    try {
      const savedStudents = JSON.parse(
        localStorage.getItem("edumanage_students") || "[]"
      );

      const selectedStudent = savedStudents.find(
        (item) => String(item.id) === String(id)
      );

      setStudent(selectedStudent || null);
    } catch (error) {
      console.error("Unable to load student details:", error);
      setStudent(null);
    }
  }, [id]);

  // Load student profile image
  useEffect(() => {
    if (!student?.id) return;

    let cancelled = false;

    const loadProfileImage = async () => {
      try {
        const savedAvatars = JSON.parse(
          localStorage.getItem("edumanage_student_avatars") || "{}"
        );

        // Use existing profile image if available
        if (savedAvatars[student.id]) {
          setProfileImage(savedAvatars[student.id]);
          return;
        }

        // Fetch an image if one is not available
        setImageLoading(true);

        const images = await fetchStudentImages(1);

        if (cancelled || !images.length) return;

        const imageUrl = images[0].image;

        setProfileImage(imageUrl);

        // Save image for future use
        const updatedAvatars = {
          ...savedAvatars,
          [student.id]: imageUrl,
        };

        localStorage.setItem(
          "edumanage_student_avatars",
          JSON.stringify(updatedAvatars)
        );
      } catch (error) {
        console.error("Unable to load student profile image:", error);
      } finally {
        if (!cancelled) {
          setImageLoading(false);
        }
      }
    };

    loadProfileImage();

    return () => {
      cancelled = true;
    };
  }, [student?.id]);

  const getInitials = (name) =>
    name
      ?.split(" ")
      .map((word) => word[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();

  const formatDate = (date) => {
    if (!date) return "Not provided";

    return new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  if (!student) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF2EC] text-[#477D68]">
          <Users size={30} />
        </div>

        <h2 className="text-xl font-bold text-[#28352E]">
          Student Not Found
        </h2>

        <p className="mt-2 text-sm text-[#858F88]">
          The student details could not be found.
        </p>

        <Link
          to="/students"
          className="mt-6 rounded-xl bg-[#315B4B] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#244B3D]"
        >
          Back to Students
        </Link>
      </div>
    );
  }

  const personalDetails = [
    {
      label: "Email Address",
      value: student.email,
      icon: Mail,
    },
    {
      label: "Phone Number",
      value: student.phone,
      icon: Phone,
    },
    {
      label: "Age",
      value: student.age ? `${student.age} years` : null,
      icon: Calendar,
    },
    {
      label: "Gender",
      value: student.gender,
      icon: UserRound,
    },
    {
      label: "Date of Birth",
      value: formatDate(student.dateOfBirth),
      icon: Calendar,
    },
    {
      label: "Address",
      value: student.address,
      icon: MapPin,
    },
    {
      label: "Emergency Contact",
      value: student.emergencyContact,
      icon: Contact,
    },
  ];

  const academicDetails = [
    {
      label: "Student ID",
      value: student.id,
      icon: GraduationCap,
    },
    {
      label: "Enrolled Course",
      value: student.course,
      icon: BookOpen,
    },
    {
      label: "Enrollment Date",
      value: formatDate(student.enrollmentDate),
      icon: Calendar,
    },
    {
      label: "Academic Status",
      value: student.status || "Active",
      icon: ShieldCheck,
    },
  ];

  const status = student.status || "Active";

  return (
    <div className="space-y-7">

      {/* PAGE HEADER */}

      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <Link
            to="/students"
            className="mb-4 inline-flex items-center gap-2 text-xs font-semibold text-[#71917B] transition hover:text-[#315B4B]"
          >
            <ArrowLeft size={16} />
            Back to Students
          </Link>

          <p className="mb-2 text-xs font-semibold uppercase tracking-[2px] text-[#71917B]">
            STUDENT PROFILE
          </p>

          <h1 className="text-2xl font-extrabold tracking-tight text-[#28352E] md:text-3xl">
            Student Details
          </h1>

          <p className="mt-2 text-sm text-[#858F88]">
            View complete student information and academic details.
          </p>
        </div>

        <button
          onClick={() => navigate(`/students?edit=${student.id}`)}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#315B4B] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#315B4B]/15 transition hover:bg-[#244B3D]"
        >
          <Pencil size={16} />
          Edit Student
        </button>
      </section>

      {/* PROFILE CARD */}

      <section className="overflow-hidden rounded-2xl border border-[#E8EEE8] bg-white shadow-sm">
        <div className="h-32 bg-gradient-to-r from-[#244B3D] via-[#477D68] to-[#789C83]" />

        <div className="px-6 pb-7 md:px-8">
          <div className="-mt-12 flex flex-col gap-4 sm:flex-row sm:items-end">

            {/* STUDENT PROFILE IMAGE */}

            <div className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-3xl border-4 border-white bg-[#EAF2EC] text-2xl font-extrabold text-[#477D68] shadow-md">

              {/* Initials fallback */}
              <span className="absolute inset-0 flex items-center justify-center">
                {getInitials(student.name)}
              </span>

              {/* Profile photo */}
              {profileImage && (
                <img
                  src={profileImage}
                  alt={`${student.name} profile`}
                  className="relative z-10 h-full w-full rounded-3xl object-cover"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              )}

              {/* Loading indicator */}
              {imageLoading && !profileImage && (
                <div className="absolute inset-0 z-20 flex items-center justify-center bg-[#EAF2EC]/80">
                  <div className="h-6 w-6 animate-spin rounded-full border-2 border-[#477D68] border-t-transparent" />
                </div>
              )}
            </div>

            <div className="pb-1">
              <h2 className="text-xl font-extrabold text-[#28352E]">
                {student.name}
              </h2>

              <p className="mt-1 text-sm text-[#858F88]">
                {student.course}
              </p>
            </div>

            <div className="sm:ml-auto sm:pb-2">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF2EC] px-4 py-2 text-xs font-bold text-[#477D68]">
                <span className="h-2 w-2 rounded-full bg-[#477D68]" />
                {status}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* PERSONAL INFORMATION */}

      <section className="rounded-2xl border border-[#E8EEE8] bg-white p-6 shadow-sm md:p-7">
        <div className="mb-6">
          <h3 className="text-lg font-extrabold text-[#28352E]">
            Personal Information
          </h3>

          <p className="mt-1 text-xs text-[#858F88]">
            Student contact and personal details.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {personalDetails.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-xl border border-[#EDF1ED] bg-[#FCFDFC] p-4"
              >
                <div className="mb-3 flex items-center gap-2 text-[#71917B]">
                  <Icon size={17} />

                  <span className="text-[11px] font-semibold">
                    {item.label}
                  </span>
                </div>

                <p className="break-words text-sm font-bold text-[#28352E]">
                  {item.value || "Not provided"}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ACADEMIC INFORMATION */}

      <section className="rounded-2xl border border-[#E8EEE8] bg-white p-6 shadow-sm md:p-7">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF2EC] text-[#477D68]">
            <GraduationCap size={25} />
          </div>

          <div>
            <h3 className="text-lg font-extrabold text-[#28352E]">
              Academic Information
            </h3>

            <p className="mt-1 text-xs text-[#858F88]">
              Course enrollment and academic status.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {academicDetails.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-xl border border-[#EDF1ED] bg-[#FCFDFC] p-4"
              >
                <div className="mb-3 flex items-center gap-2 text-[#71917B]">
                  <Icon size={17} />

                  <span className="text-[11px] font-semibold">
                    {item.label}
                  </span>
                </div>

                <p className="break-words text-sm font-bold text-[#28352E]">
                  {item.value || "Not provided"}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* ENROLLMENT SUMMARY */}

      <section className="flex flex-col gap-4 rounded-2xl border border-[#E8EEE8] bg-gradient-to-r from-[#F0F6F0] to-[#F8FAF6] p-6 sm:flex-row sm:items-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#477D68] shadow-sm">
          <Clock size={24} />
        </div>

        <div>
          <h3 className="font-extrabold text-[#28352E]">
            Enrollment Summary
          </h3>

          <p className="mt-1 text-sm text-[#858F88]">
            {student.name} is registered for {student.course}.
          </p>
        </div>
      </section>

    </div>
  );
}