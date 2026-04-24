import React from "react";
import Navbar from "./components/Navbar";
import TranslatorCard from "./components/TranslatorCard";

const App = () => {
  return (
    <div className="min-h-screen pb-10">
      <Navbar />
      <TranslatorCard />
    </div>
  );
};

export default App;
