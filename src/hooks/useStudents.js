import { useEffect, useState } from "react";
import { fetchStudentImages } from "../services/studentService";

const STORAGE_KEY = "edumanage_student_avatars";

export default function useStudents(students = []) {
  const [avatars, setAvatars] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {
      return {};
    }
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const missingStudents = students.filter(
      (student) => !avatars[student.id]
    );

    if (missingStudents.length === 0) return;

    let cancelled = false;

    const loadImages = async () => {
      setLoading(true);
      setError("");

      try {
        const images = await fetchStudentImages(
          missingStudents.length
        );

        if (cancelled) return;

        const newAvatars = {};

        missingStudents.forEach((student, index) => {
          if (images[index]) {
            newAvatars[student.id] = images[index].image;
          }
        });

        setAvatars((previous) => {
          const updated = {
            ...previous,
            ...newAvatars,
          };

          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(updated)
          );

          return updated;
        });
      } catch (err) {
        if (!cancelled) {
          setError(err.message);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadImages();

    return () => {
      cancelled = true;
    };
  }, [students, avatars]);

  return {
    avatars,
    loading,
    error,
  };
}
