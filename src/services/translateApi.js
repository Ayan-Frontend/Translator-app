import axios from "axios";

export const translateText = async (text, targetLanguage) => {
  const options = {
    method: "POST",
    url: "https://free-google-translator.p.rapidapi.com/external-api/free-google-translator",
    params: {
      from: "en",
      to: targetLanguage,
      query: text,
    },
    headers: {
      "x-rapidapi-key": import.meta.env.VITE_RAPID_API_KEY,
      "x-rapidapi-host": "free-google-translator.p.rapidapi.com",
      "Content-Type": "application/json",
    },
    data: {
      translate: "rapidapi",
    },
  };

  try {
    const response = await axios.request(options);

    return response.data.translation;
  } catch (error) {
    console.error("Translation Error:", error);
    throw new Error("Translation failed");
  }
};
