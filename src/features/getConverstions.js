import axios from "axios";

export const getConversations = async () => {
  try {
    const sessionId = localStorage.getItem("sessionId");
    const { data } = await axios.get(
      `${import.meta.env.VITE_SERVER_URL}/api/chat/get-conversations`,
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
