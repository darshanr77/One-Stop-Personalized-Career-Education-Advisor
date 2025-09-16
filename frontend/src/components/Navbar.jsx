import React from "react";
import toast from "react-hot-toast";
import { NavLink } from "react-router-dom"; 

const Navbar = () => {
  

  return (
    <nav className="w-full flex justify-between items-center px-8 py-4 shadow-xl bg-white">
      <h1
        onClick={() => toast.success("You are in HomePage")}
        className="text-3xl font-bold cursor-pointer"
      >
        <span className="text-orange-500">Learn</span>ify
      </h1>

      <ul className="flex gap-11 font-medium text-md text-[#131313e1]">
        <li className="cursor-pointer">Subjects</li>
        <li className="cursor-pointer">Courses</li>
        <li className="cursor-pointer">Degrees</li>
        <li className="cursor-pointer">For Business</li>
      </ul>

      <div className="flex gap-4">
        <NavLink to='/signup'>
          <button
          className="text-black cursor-pointer border px-4 py-2 rounded-md"
          
        >
          Sign up
        </button>
        </NavLink>
        <NavLink to='/signin'>
          <button
          className="bg-orange-500 cursor-pointer text-white px-4 py-2 rounded-md"
        >
          Login
        </button>
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
