import axios from "axios";

const sendMessage = async (payload) => {
  try {
    const sessionId = localStorage.getItem("sessionId");
    const { data } = await axios.post(
      `${import.meta.env.VITE_SERVER_URL}/api/agent/chat`,
      payload,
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

export default sendMessage;
