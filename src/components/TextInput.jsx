import React from "react";

const TextInput = ({ text, setText }) => {
  return (
    <div>
      <label className="block text-white mb-2 font-medium">
        Enter English Text
      </label>

      <textarea
        rows="6"
        placeholder="Type your text here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full p-4 rounded-lg bg-slate-800 text-white border border-slate-600 outline-none resize-none"
      />
    </div>
  );
};

export default TextInput;
