import { configureStore } from "@reduxjs/toolkit";
import userSlice from "./UserSlice.js";
import conversationSlice from "./conversationSlice.js";
import messageSlice from "./message.slice.js";
const store = configureStore({
  reducer: {
    user: userSlice,
    conversation: conversationSlice,
    message: messageSlice,
  },
});
export default store;
