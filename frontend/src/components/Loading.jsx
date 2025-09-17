import React from 'react';

const Loading = () => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center backdrop-blur-md bg-black/40">
      {/* Dots animation */}
      <div className="relative w-24 h-6 flex items-center justify-start">
        <div className="absolute w-3 h-3 bg-white rounded-full animate-dotMove [animation-delay:0s]"></div>
        <div className="absolute w-3 h-3 bg-white rounded-full animate-dotMove [animation-delay:0.2s]"></div>
        <div className="absolute w-3 h-3 bg-white rounded-full animate-dotMove [animation-delay:0.4s]"></div>
      </div>

      {/* Loading text */}
      <p className="mt-8 text-white text-lg font-medium">Loading...</p>
    </div>
  );
};

export default Loading;
