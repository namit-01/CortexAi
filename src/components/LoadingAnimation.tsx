import React from "react";

const LoadingAnimation = () => {
  return (
    <div className="flex items-center gap-3 max-w-[72%] py-1">
      <div className="relative flex items-center justify-center w-10 h-10 shrink-0">
        {/* Rotating Gradient Ring */}
        <div className="absolute inset-0 rounded-full border-[3px] border-transparent border-t-blue-500 border-r-purple-500 animate-spin" />

        {/* Inner Circle */}
        <div className="flex items-center justify-center w-7 h-7 bg-zinc-900 rounded-full">
          <div className="w-2.5 h-2.5 bg-blue-500 rounded-full animate-pulse" />
        </div>
      </div>

      {/* Typing Dots */}
      <div className="flex items-center gap-1">
        <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.3s]" />
        <span className="w-2 h-2 rounded-full bg-purple-500 animate-bounce [animation-delay:-0.15s]" />
        <span className="w-2 h-2 rounded-full bg-pink-500 animate-bounce" />
      </div>
    </div>
  );
};

export default LoadingAnimation;
