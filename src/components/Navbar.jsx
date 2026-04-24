import React from "react";

const Navbar = () => {
  return (
    <div className="w-full bg-slate-900 shadow-lg py-4 px-6 text-center">
      <h1 className="text-2xl md:text-3xl font-bold text-white">
        Text Translator App
      </h1>
      <p className="text-slate-300 text-sm mt-1">
        Convert English text into your favourite language
      </p>
    </div>
  );
};

export default Navbar;
