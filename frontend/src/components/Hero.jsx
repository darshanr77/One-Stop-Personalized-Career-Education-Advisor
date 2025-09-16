import React from "react";

const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row justify-between items-center p-10 bg-[#fdfcfa]">
      <div className="max-w-xl space-y-6">
        <h1 className="text-5xl font-bold leading-tight">
          Find the right <span className="text-orange-500">course</span> for you
        </h1>
        <p className="text-gray-600 text-lg">
          See your personalised recommendations based on your interests and goals
        </p>
        <div className="flex gap-5">
          <button className="bg-orange-500 text-white px-6 py-3 rounded-md">Find course</button>
          <button className="text-orange-500 text-md font-medium">View our blog ↗</button>
        </div>
        <div className="flex gap-4 mt-8">
          <div className="bg-white shadow-md rounded-xl p-4 text-center">
            <p className="bg-purple-300 text-white px-2 py-1 rounded-full inline-block text-sm mb-2">Education</p>
            <p className="text-sm">subjects</p>
            <h3 className="text-2xl font-bold">+40</h3>
          </div>
          <div className="bg-purple-300 text-white rounded-xl p-4 text-center">
            <p className="bg-yellow-400 text-black px-2 py-1 rounded-full inline-block text-sm mb-2">Online</p>
            <p className="text-sm">courses</p>
            <h3 className="text-2xl font-bold">+120</h3>
          </div>
          <div className="bg-yellow-400 text-black rounded-xl p-4 text-center">
            <p className="bg-white px-2 py-1 rounded-full inline-block text-sm mb-2">5.0</p>
            <p className="text-sm">learner reviews</p>
            <h3 className="text-2xl font-bold">+180k</h3>
          </div>
        </div>
      </div>
      <div className="relative mt-10 md:mt-0">
        <img src="/myIcon.png" alt="Hero" className="w-[350px]" />
        <div className="absolute top-4 right-0 flex -space-x-4">
          {[1, 2, 3, 4].map((_, i) => (
            <img
              key={i}
              src={`/person${i + 1}.png`}
              alt={`person${i + 1}`}
              className="w-12 h-12 rounded-full border-2 border-white"
            />
          ))}
          <div className="w-12 h-12 rounded-full bg-yellow-400 text-black flex items-center justify-center font-bold text-sm">
            +150
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
