import React from "react";

const ResultBox = ({ translatedText }) => {
  return (
    <div>
      <label className="block text-white mb-2 font-medium">
        Translated Text
      </label>

      <div className="w-full min-h-37.5 p-4 rounded-lg bg-slate-800 text-white border border-slate-600">
        {translatedText || "Your translated text will appear here..."}
      </div>
    </div>
  );
};

export default ResultBox;
