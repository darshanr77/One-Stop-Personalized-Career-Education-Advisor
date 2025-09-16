import React from "react";

const Navbar = () => {
  return (
    <nav className="w-full flex justify-between items-center px-8 py-4 bg-white shadow-sm">
      <h1 className="text-2xl font-bold">
        <span className="text-orange-500">Learn</span>ify
      </h1>
      <ul className="flex gap-6 font-medium text-gray-700">
        <li>Subjects</li>
        <li>Courses</li>
        <li>Degrees</li>
        <li>For business</li>
      </ul>
      <div className="flex gap-4">
        <button className="text-black border px-4 py-2 rounded-md">Sign up</button>
        <button className="bg-orange-500 text-white px-4 py-2 rounded-md">Login</button>
      </div>
    </nav>
  );
};

export default Navbar;
