import axios from "axios";

export const updateConversation = async ({ id, title }) => {
  try {
    const sessionId = localStorage.getItem("sessionId");
    const { data } = await axios.post(
      `${import.meta.env.VITE_SERVER_URL}/api/chat/update-conversation`,
      { conversationId: id, title: title },
      {
        withCredentials: true,
        headers: {
          "x-session-id": sessionId,
        },
      },
    );
    console.log("Conversation Updated Successfully");
  } catch (err) {
    console.log(err);
  }
};
