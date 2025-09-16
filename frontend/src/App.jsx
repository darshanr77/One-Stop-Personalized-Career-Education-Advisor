import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
// import { useAuth } from "@clerk/clerk-react";
import Signup from "./pages/Signup";
import Signin from "./pages/Signin";

const App = () => {


      // const {user} = useAuth();

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
         <Route path="/signin" element={<Signin />} />
          <Route path="/signup" element={<Signup />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
