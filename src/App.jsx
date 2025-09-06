import React, { useEffect, useState } from "react";
import FlashcardDeck from "./components/FlashcardDeck";
import ThemeSelector from "./components/ThemeSelector";
import TextInput from "./components/TextInput";
import { loadFromLocal, saveToLocal } from "./storage/local";

export default function App() {
  const [flashcards, setFlashcards] = useState([]);
  const [theme, setTheme] = useState("gradient");

  // restore on load
  useEffect(() => {
    const saved = loadFromLocal("flashcards");
    const savedTheme = loadFromLocal("theme");
    if (Array.isArray(saved)) setFlashcards(saved);
    if (typeof savedTheme === "string") setTheme(savedTheme);
  }, []);

  // persist on change
  useEffect(() => {
    saveToLocal("flashcards", flashcards);
  }, [flashcards]);

  useEffect(() => {
    saveToLocal("theme", theme);
  }, [theme]);

  return (
    <div className={`app ${theme}`}>
      <h1 style={{ marginBottom: "1rem" }}>📚 Flashcards</h1>

      {/* Paste or upload .txt in "Q | A" format */}
      <TextInput onLoad={setFlashcards} />

      {/* Deck */}
      {flashcards.length > 0 ? (
        <FlashcardDeck flashcards={flashcards} />
      ) : (
        <p style={{ opacity: 0.85, marginTop: 12 }}>
          Paste or upload a .txt with lines like: <br />
          <code>What is overfitting? | When a model memorizes training data and fails to generalize.</code>
        </p>
      )}

      {/* Theme selector */}
      <ThemeSelector theme={theme} setTheme={setTheme} />
    </div>
  );
}