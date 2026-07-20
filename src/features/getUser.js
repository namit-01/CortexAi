import axios from "axios";

const getCurrentUser = async () => {
  try {
    const sessionId = localStorage.getItem("sessionId");
    const { data } = await axios.get(
      `${import.meta.env.VITE_SERVER_URL}/api/me`,

      {
        withCredentials: true,
        headers: {
          "x-session-id": sessionId,
        },
      },
    );
    return data;
  } catch (err) {
    console.log(err);
    return null;
  }
};
export default getCurrentUser;
