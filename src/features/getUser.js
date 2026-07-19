import axios from "axios";

const getCurrentUser = async () => {
  try {
    const { data } = await axios.get(
      `${import.meta.env.VITE_SERVER_URL}/api/me`,

      { withCredentials: true },
    );
    return data;
  } catch (err) {
    console.log(err);
    return null;
  }
};
export default getCurrentUser;
