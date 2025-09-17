import React from 'react';
import assets from '../assets/assets';

const Hero = () => {
  return (
    <div className="flex flex-col-reverse md:flex-row items-center justify-between px-6 md:px-16 py-12 w-full bg-gradient-to-br from-blue-50 to-indigo-100 mt-0 h-[90vh]">
      {/* Text Section */}
      <div className="flex flex-col gap-6 max-w-xl text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#121212] leading-tight">
          Find the <span className="text-orange-500">right course</span> for you
        </h1>
        <p className="text-[#121212] text-lg">
          Explore top-rated online courses designed by experts to boost your career and skills.
        </p>
        <div className="flex justify-center md:justify-start gap-4">
          <button className="bg-orange-500 text-white px-6 py-3 rounded-md hover:bg-orange-600 transition duration-200 shadow-md font-medium">
            Find Course
          </button>
          <button className="border border-blue-800 text-blue-800 px-6 py-3 rounded-md hover:bg-blue-800 hover:text-white transition duration-200 shadow-sm font-medium">
            View Our Blog
          </button>
        </div>
      </div>

      {/* Image Section */}
      <div className="mb-10 md:mb-0">
        <img
          src={assets.pencil}
          alt="Learning Illustration"
          className="w-[500px] md:w-[420px] max-w-full object-contain"
        />
      </div>
    </div>
  );
};

export default Hero;