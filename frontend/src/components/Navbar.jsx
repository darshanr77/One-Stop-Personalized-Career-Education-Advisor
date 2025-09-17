import React, { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { useClerk, useUser, UserButton } from "@clerk/clerk-react";
import assets from "../assets/assets";
import { ArrowRight, LogOut } from "lucide-react";

const Navbar = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useUser();
  const { openSignIn, signOut } = useClerk();

  const handleButtonClick = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 2000);
  };

  return (
    <>
      {/* Loading Overlay */}
      {loading && (
        <div className="fixed inset-0 flex items-center justify-center h-screen w-screen bg-blue-900 bg-opacity-70 backdrop-blur-sm z-50">
          <div className="flex space-x-4">
            <div className="w-3 h-3 bg-white rounded-full animate-bounce"></div>
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.2s" }}></div>
            <div className="w-3 h-3 bg-white rounded-full animate-bounce" style={{ animationDelay: "0.4s" }}></div>
          </div>
        </div>
      )}

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full h-[9vh] z-50 flex justify-between items-center px-6 lg:px-20 py-3 bg-white backdrop-blur-xl shadow-md">
        {/* Logo */}
        <div
          onClick={() => {
            navigate("/");
            toast.success("You are in HomePage");
          }}
          className="cursor-pointer"
        >
          <h1 className="text-black text-3xl">
            Learn<span className="text-3xl text-orange-400">ify</span>
          </h1>
        </div>

        {/* Center Navigation Links */}
        <ul className="hidden lg:flex gap-10 font-medium text-md text-[#121212]">
          <li className="cursor-pointer hover:text-orange-500 transition-colors">Subjects</li>
          <li className="cursor-pointer hover:text-orange-500 transition-colors">Courses</li>
          <li className="cursor-pointer hover:text-orange-500 transition-colors">Degrees</li>
          <li className="cursor-pointer hover:text-orange-500 transition-colors">For Business</li>
        </ul>

        {/* Auth Buttons / User Menu */}
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <button
                onClick={() => {
                  signOut();
                  toast.success("Signed out successfully");
                }}
                className="flex items-center gap-2 rounded-full cursor-pointer border border-red-500 text-red-500 px-5 py-2 text-sm font-medium hover:bg-red-500 hover:text-white transition"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </>
          ) : (
            <button
              onClick={() => {
                handleButtonClick();
                openSignIn();
              }}
              className="flex items-center gap-2 cursor-pointer rounded-full bg-blue-600 text-sm text-white px-6 py-2 hover:bg-blue-700 transition"
            >
              Get Started <ArrowRight className="w-4 h-4" />
            </button>
          )}
            <UserButton />
        </div>
      </nav>
    </>
  );
};

export default Navbar;
