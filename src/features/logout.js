import axios from "axios";

export const logout = async () => {
  try {
    console.log("logout hit");

    const { data } = await axios.post(
      `${import.meta.env.VITE_SERVER_URL}/api/auth/logout`,
      {},
      {
        withCredentials: true,
      },
    );
    localStorage.removeItem("sessionId");

    console.log(data);
  } catch (err) {
    console.log(err.response?.data || err);
  }
};
