import axios from "axios";

const getMessages = async (id) => {
  try {
    const { data } = await axios.get(
      `${import.meta.env.VITE_SERVER_URL}/api/chat/get-messages/${id}`,
      {
        withCredentials: true,
      },
    );
    return data;
  } catch (err) {
    console.log(err);
  }
};

export default getMessages;
