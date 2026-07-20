import axios from "axios";
export const createConversation = async () => {
  try {
    const sessionId = localStorage.getItem("sessionId");
    const { data } = await axios.post(
      `${import.meta.env.VITE_SERVER_URL}/api/chat/create-conversation`,
      {},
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
