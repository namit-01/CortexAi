import axios from "axios";

export const updateConversation = async ({ id, title }) => {
  try {
    const { data } = await axios.post(
      `${import.meta.env.VITE_SERVER_URL}/api/chat/update-conversation`,
      { conversationId: id, title: title },
      {
        withCredentials: true,
      },
    );
    console.log("Conversation Updated Successfully");
  } catch (err) {
    console.log(err);
  }
};
