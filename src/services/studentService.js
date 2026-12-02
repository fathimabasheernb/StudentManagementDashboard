import api from "./api";

const STUDENT_IMAGE_API =
  import.meta.env.VITE_STUDENT_IMAGE_API ||
  "https://randomuser.me/api/";

export const fetchStudentImages = async (count = 20) => {
  try {
    const response = await api.get(STUDENT_IMAGE_API, {
      params: {
        results: count,
        inc: "picture,name,email,login",
      },
    });

    return response.data.results.map((user) => ({
      id: user.login.uuid,
      name: `${user.name.first} ${user.name.last}`,
      email: user.email,
      image: user.picture.large,
      thumbnail: user.picture.medium,
    }));
  } catch (error) {
    console.error("Failed to fetch student images:", error);
    throw new Error("Unable to load student profile images.");
  }
};