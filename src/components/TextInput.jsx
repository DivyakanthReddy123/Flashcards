import React, { useState } from "react";

/**
 * Accepts pasted text or a .txt upload in the format:
 * Question | Answer
 * (one card per line)
 */
export default function TextInput({ onLoad }) {
  const [text, setText] = useState("");

  const parseFlashcards = (raw) => {
    // Keep only lines containing a pipe — ignore blanks
    const lines = raw
      .split("\n")
      .map(l => l.trim())
      .filter(l => l && l.includes("|"));

    return lines.map(line => {
      // only split on the first pipe to allow code/extra pipes in answer
      const idx = line.indexOf("|");
      const q = line.slice(0, idx).trim();
      const a = line.slice(idx + 1).trim();
      return { q, a };
    });
  };

  const handleProcess = () => {
    const cards = parseFlashcards(text);
    onLoad(cards);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const content = evt.target.result;
      const cards = parseFlashcards(String(content));
      onLoad(cards);
    };
    reader.readAsText(file);
  };

  return (
    <div style={{ marginBottom: "1rem", width: "min(900px, 90vw)" }}>
      <h3 style={{ marginBottom: 8 }}>📥 Load Flashcards</h3>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={6}
        placeholder="Paste lines like:
What is overfitting? | When a model memorizes training data and fails to generalize."
      />

      <div style={{ display: "flex", gap: 10, marginTop: 10, alignItems: "center" }}>
        <button onClick={handleProcess}>Load From Text</button>

        <div className="uploader">
          <strong>Or upload a .txt:</strong>{" "}
          <input type="file" accept=".txt" onChange={handleFileUpload} />
        </div>
      </div>
    </div>
  );
}