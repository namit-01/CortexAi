import React from "react";
import {
  Crown,
  LogOut,
  MessageSquare,
  PanelLeftIcon,
  PanelRight,
  PenBoxIcon,
  Plus,
  User,
} from "lucide-react";
import { useState } from "react";
import { useEffect } from "react";
import { getConversations } from "../features/getConverstions";
import { useDispatch, useSelector } from "react-redux";
import {
  addConversation,
  setConversations,
  setSelectedConversation,
} from "../redux/conversationSlice";
import { createConversation } from "../features/createConversation";
import { logout } from "../features/logout";
import { setUserData } from "../redux/UserSlice";
import BillingDrawer from "./BillingDraw";
const SideBar = () => {
  const [imageErr, setImageErr] = useState();
  const [collapse, setCollapse] = useState(false);
  const dispatch = useDispatch();
  const [showBilling, setShowBilling] = useState();
  const { conversations, selectedConversation } = useSelector(
    (data) => data.conversation,
  );
  const { userData } = useSelector((state) => state.user);
  const handleConversation = async () => {
    if (!userData) {
      return;
    }
    const data = await createConversation();
    dispatch(addConversation(data));
  };
  useEffect(() => {
    if (!userData) {
      return;
    }
    const fetchConversations = async () => {
      const data = await getConversations();
      dispatch(setConversations(data));
    };
    fetchConversations();
  }, [userData]);
  const handleLogout = async () => {
    await logout();
    dispatch(setUserData(null));
  };

  if (collapse) {
    return (
      <div className="hidden lg:flex flex-col items-center w-[56px] h-screen bg-[#0d0f14] border-r border-white/[0.06] py-4 gap-1 shrink-0">
        <button
          className="flex items-center justify-center w-9 h-9 rounded-xl text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer mb-1"
          onClick={() => setCollapse(false)}
        >
          <PanelRight />
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="fixed lg:static inset-y-0 left-0 z-50 w-[270px] h-screen shrink-0 bg-[#0d0f14] border-r border-white/[0.66]">
        <div className="flex flex-col h-full">
          <div className="flex items-center gap-2.5 px-4 py-4 border-b border-white/[0.06]">
            <div
              className="hidden lg:flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.5] transition-colors duration-150 bg-transparent border-none cursor-pointer"
              onClick={() => setCollapse(true)}
            >
              <PanelLeftIcon />
            </div>
            <span className="text-[16px] font-semibold text-slate-100 tracking-tight flex-1">
              CortexAi
            </span>
            <span className="text-[10px] font-medium text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-2 py-05 rounded-full tracking-wide">
              Free
            </span>
            <button
              className="flex items-center justify-center w-7 h-7 rounded-lg text-slate-500 hover:text-slate-200 hover:bg-white/[0.05] transition-colors duration-150 bg-transparent border-none cursor-pointer"
              onClick={() => {
                handleConversation();
              }}
            >
              <PenBoxIcon size={14}></PenBoxIcon>
            </button>
          </div>
          <div className="px-4 pt-4 pb-1">
            <button
              className="w-full flex items-center justify-center gap-2 text-sm font-medium text-white bg-gradient-to-br from-indigo-500 to-voilet-700 rounded-xl py-[10px] border-none cursor-pointer hover:opacity-90 transition-opacity duration-150"
              onClick={handleConversation}
            >
              <Plus size={15} />
              New Chat
            </button>
          </div>
          {conversations.length == 0 && (
            <div className="px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-slate-600">
              No recent cocnversations
            </div>
          )}
          {conversations.length > 0 && (
            <div className="px-5 pt-4 pb-1.5 text-[10.5px] font-semibold uppercase tracking-widest text-slate-600">
              Recents
            </div>
          )}
          <div className="flex-1 overflow-y-auto px-2.5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {conversations.map((con, i) => {
              const isActive = selectedConversation?._id == con?._id;
              return (
                <div
                  onClick={() => dispatch(setSelectedConversation(con))}
                  className={`flex items-center gap-2.5 cursor-pointer mb-0.5 px-3 py-2.5 rounded-[10px] border transition-colors duration-150 ${
                    isActive
                      ? "bg-indigo-500/10 border-indigo-500/[0.18]"
                      : "bg-transparent border-transparent"
                  }`}
                >
                  <MessageSquare size={13} />
                  <p
                    className={`text-[13px] font-medium truncate ${isActive ? "text-slate-100" : "text-slate-300"}`}
                  >
                    {con.title || "New Chat"}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="mx-2.5 h-px bg-white/[0.06]" />

          <div className="px-3.5 py-3.5">
            {userData && (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {userData?.avatar && (
                    <img
                      src={userData.avatar}
                      alt="profile"
                      className="w-10 h-10 rounded-full object-cover"
                    />
                  )}
                  {!userData?.avatar && <User />}

                  <div>
                    <p className="text-sm font-medium text-white">
                      {userData.name}
                    </p>
                    <p className="text-xs text-slate-400 truncate max-w-[120px]">
                      {userData.email}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowBilling(true)}
                  className="flex items-center justify-center w-9 h-9 rounded-lg text-amber-400 hover:bg-amber-500/10 transition-colors"
                  title="Upgrade Plan"
                >
                  <Crown size={18} />
                </button>
                <button
                  onClick={handleLogout}
                  className="flex items-center justify-center w-9 h-9 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
      <BillingDrawer open={showBilling} onClose={() => setShowBilling(false)} />
    </>
  );
};

export default SideBar;
