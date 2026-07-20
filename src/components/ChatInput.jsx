import {
  Code2,
  FileText,
  Globe,
  ImageIcon,
  MessageSquare,
  Mic,
  Paperclip,
  Presentation,
  SendIcon,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import sendMessage from "../features/sendMessage";
import {
  addMessage,
  setArtifacts,
  setIsLoading,
  setMessages,
} from "../redux/message.slice";
import { createConversation } from "../features/createConversation";
import {
  addConversation,
  setConvTitle,
  setSelectedConversation,
} from "../redux/conversationSlice";
import { updateConversation } from "../features/updateConversation";

const ChatInput = () => {
  const { selectedConversation } = useSelector((state) => state.conversation);
  const { messages } = useSelector((state) => state.message);
  const [value, setValue] = useState("");
  const dispatch = useDispatch();
  const [file, setFile] = useState(null);
  const [selectedAgent, setSelectedAgent] = useState("auto");
  const handleSendMessage = async () => {
    dispatch(setIsLoading(true));
    let conversation = selectedConversation;

    if (!conversation) {
      const conv = await createConversation();
      dispatch(setSelectedConversation(conv));
      dispatch(addConversation(conv));
      conversation = conv;
    }
    if (conversation.title === "New Chat") {
      await updateConversation({ id: conversation?._id, title: value });
      dispatch(
        setConvTitle({
          conversationId: conversation._id,
          title: value,
        }),
      );
    }
    const payload = {
      prompt: value.trim(),
      conversationId: conversation?._id,
      agent: selectedAgent.toLowerCase(),
    };
    const formData = new FormData();

    formData.append("prompt", value.trim());
    formData.append("conversationId", conversation._id);
    formData.append("agent", selectedAgent);

    if (file) {
      formData.append("file", file);
    }
    dispatch(
      addMessage({
        role: "user",
        content: value.trim(),
      }),
    );

    setValue("");
    setFile(null);
    const data = await sendMessage(formData);
    dispatch(setIsLoading(false));
    console.log(data);

    if (data.artifacts) {
      dispatch(setArtifacts(data.artifacts));
    }

    dispatch(
      addMessage({
        role: "assistant",
        content: data.answer,
        images: data.images,
      }),
    );
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();

      if (!value.trim()) return;

      handleSendMessage();
    }
  };
  const agents = [
    {
      id: "auto",
      icon: Zap,
      label: "Auto",
    },

    {
      id: "chat",
      icon: MessageSquare,
      label: "Chat",
    },

    {
      id: "coding",
      icon: Code2,
      label: "Coding",
    },

    {
      id: "pdf",
      icon: FileText,
      label: "PDF",
    },

    {
      id: "ppt",
      icon: Presentation,
      label: "PPT",
    },

    {
      id: "vision",
      icon: ImageIcon,
      label: "Image",
    },

    {
      id: "search",
      icon: Globe,
      label: "Search",
    },
  ];
  return (
    <div className="w-full overflow-hidden px-3 md:px-5 py-4 border-t border-white/[0.06] bg-[#0d0f14]">
      <input
        type="file"
        id="file-upload"
        hidden
        onChange={(e) => setFile(e.target.files[0])}
      />
      <div className="flex flex-col gap-2 bg-white/[0.03] border border-white/[0.07] rounded-2xl px-4 pt-3.5 pb-3">
        <div className="flex w-[80%] gap-2 pr-2 flex-wrap">
          {agents.map((agent) => {
            const Icon = agent.icon;
            const isActive = selectedAgent === agent.id;

            return (
              <button
                key={agent.id}
                onClick={() => setSelectedAgent(agent.id)}
                className={`
            flex-shrink-0
            
            inline-flex
            items-center
            gap-1.5
            px-3
            py-2
            rounded-full
            text-xs
            font-medium
            border
            transition-all

            ${
              isActive
                ? "bg-gradient-to-r from-indigo-500 to-violet-600 text-white border-transparent shadow-[0_1px_8px_rgba(99,102,241,.35)]"
                : "bg-white/[0.03] text-slate-400 border-white/[0.06] hover:bg-white/[0.07]"
            }
          `}
              >
                <Icon
                  size={14}
                  className={isActive ? "text-white" : "text-slate-500"}
                />

                {agent.label}
              </button>
            );
          })}
        </div>
        {file && (
          <div className="text-xs text-slate-400 px-1">📎 {file.name}</div>
        )}
        <textarea
          placeholder={"Ask Anything"}
          onKeyDown={handleKeyDown}
          className="w-full bg-transparent outline-none resize-none text-14[px] text-slate-200 placeholder:text-slate-600 leading-relaxed [scrollbar-width:none] [&::-webkit-scrollbar]:hidden disabled:opacity-50"
          rows={3}
          onChange={(e) => setValue(e.target.value)}
          value={value}
        ></textarea>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <button
              onClick={() => document.getElementById("file-upload").click()}
              className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer"
            >
              <Paperclip size={16}></Paperclip>
            </button>
            <button className="flex items-center justify-center w-8 h-8 rounded-lg text-slate-600 hover:text-slate-400 hover:bg-white/[0.05] border border-transparent hover:border-white/[0.06] transition-all duration-150 bg-transparent cursor-pointer">
              <Mic size={16}></Mic>
            </button>
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!value.trim()}
            className={`flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-150 shadow-lg
    ${
      value.trim()
        ? "bg-gradient-to-r from-violet-600 to-purple-600 text-white hover:from-violet-500 hover:to-purple-500 hover:scale-105 active:scale-90 cursor-pointer"
        : "bg-slate-700 text-slate-400 cursor-not-allowed"
    }`}
          >
            <SendIcon size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
