import React, { useState } from "react";
import Flashcard from "./Flashcard";

export default function FlashcardDeck({ flashcards }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    if (currentIndex < flashcards.length - 1) setCurrentIndex((i) => i + 1);
  };
  const prev = () => {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  };

  return (
    <div>
      <div className="deck">
        {/* Top (current) card */}
        <Flashcard data={flashcards[currentIndex]} />

        {/* Peek 3 behind */}
        {flashcards.slice(currentIndex + 1, currentIndex + 4).map((card, i) => (
          <Flashcard key={`${currentIndex}-behind-${i}`} data={card} behind={i + 1} />
        ))}
      </div>

      <div className="controls">
        <button onClick={prev} disabled={currentIndex === 0}>Previous</button>
        <button onClick={next} disabled={currentIndex === flashcards.length - 1}>Next</button>
      </div>
    </div>
  );
}