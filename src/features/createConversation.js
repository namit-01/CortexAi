import axios from "axios";
export const createConversation = async () => {
  try {
    const { data } = await axios.post(
      `${import.meta.env.VITE_SERVER_URL}/api/chat/create-conversation`,
      {},
      {
        withCredentials: true,
      },
    );

    return data;
  } catch (err) {
    console.log(err);
  }
};
