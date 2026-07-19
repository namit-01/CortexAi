import React, { useEffect } from "react";
import Nav from "./Nav";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";
import { useDispatch, useSelector } from "react-redux";
import getMessages from "../features/getMessages";
import { setMessages } from "../redux/message.slice";

const ChatArea = () => {
  const { selectedConversation } = useSelector((state) => state.conversation);
  const dispatch = useDispatch();
  useEffect(() => {
    const getMessage = async () => {
      if (selectedConversation) {
        const data = await getMessages(selectedConversation._id);
        dispatch(setMessages(data));
      }
    };
    getMessage();
  }, [selectedConversation]);
  return (
    <div className="flex-1 flex flex-col">
      <Nav></Nav>
      <MessageList></MessageList>
      <ChatInput></ChatInput>
    </div>
  );
};

export default ChatArea;
