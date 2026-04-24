import React, { useState } from "react";
import { FaLanguage } from "react-icons/fa";
import LanguageSelector from "./LanguageSelector";
import TextInput from "./TextInput";
import ResultBox from "./ResultBox";
import Loader from "./Loader";
import { languages } from "../data";
import { translateText } from "../services/translateApi";

const TranslatorCard = () => {
  const [text, setText] = useState("");
  const [selectedLanguage, setSelectedLanguage] = useState("hi");
  const [translatedText, setTranslatedText] = useState("");
  const [loading, setLoading] = useState(false);
  const handleTranslate = async () => {
    if (!text.trim()) {
      alert("Please enter text");
      return;
    }

    try {
      setLoading(true);
      const result = await translateText(text, selectedLanguage);
      setTranslatedText(result);
    } catch (error) {
      alert("Translation failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="max-w-3xl mx-auto bg-slate-900 p-6 rounded-2xl shadow-2xl mt-10 border border-slate-700">
      <div className="flex items-center gap-3 mb-6">
        <FaLanguage className="text-blue-500 text-3xl" />
        <h2 className="text-2xl font-bold text-white">Translator</h2>
      </div>

      <div className="space-y-5">
        <TextInput text={text} setText={setText} />

        <LanguageSelector
          languages={languages}
          selectedLanguage={selectedLanguage}
          setSelectedLanguage={setSelectedLanguage}
        />

        <button
          onClick={handleTranslate}
          className="w-full bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white font-semibold py-3 rounded-lg"
        >
          Translate Text
        </button>

        {loading ? <Loader /> : <ResultBox translatedText={translatedText} />}
      </div>
    </div>
  );
};

export default TranslatorCard;
