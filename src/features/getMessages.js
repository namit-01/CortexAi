import axios from "axios";

const getMessages = async (id) => {
  try {
    const sessionId = localStorage.getItem("sessionId");
    const { data } = await axios.get(
      `${import.meta.env.VITE_SERVER_URL}/api/chat/get-messages/${id}`,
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
  }
};

export default getMessages;
