import React from "react";

const LanguageSelector = ({
  languages,
  selectedLanguage,
  setSelectedLanguage,
}) => {
  return (
    <div>
      <label className="block text-white mb-2 font-medium">
        Select Language
      </label>

      <select
        value={selectedLanguage}
        onChange={(e) => setSelectedLanguage(e.target.value)}
        className="w-full p-3 rounded-lg bg-slate-800 text-white border border-slate-600 outline-none"
      >
        {languages.map((language) => (
          <option key={language.code} value={language.code}>
            {language.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;
