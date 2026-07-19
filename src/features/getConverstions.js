import axios from "axios";

export const getConversations = async () => {
  try {
    const { data } = await axios.get(
      `${import.meta.env.VITE_SERVER_URL}/api/chat/get-conversations`,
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
