import React from "react";

import Home from "./pages/Home";
import { useEffect } from "react";
import getCurrentUser from "./features/getUser";
import { useDispatch } from "react-redux";
import { setUserData } from "./redux/UserSlice";
import { getConversations } from "./features/getConverstions";
import { BrowserRouter, Route, Routes } from "react-router-dom";

const App = () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const fetch = async () => {
      const data = await getCurrentUser();

      if (data) {
        dispatch(setUserData(data));
      }
    };

    fetch();
  }, []);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
