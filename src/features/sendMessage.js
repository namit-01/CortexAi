import axios from "axios";

const sendMessage = async (payload) => {
  try {
    const { data } = await axios.post(
      `${import.meta.env.VITE_SERVER_URL}/api/agent/chat`,
      payload,
      {
        withCredentials: true,
      },
    );
    return data;
  } catch (err) {
    console.log(err);
    return null;
  }
};

export default sendMessage;
