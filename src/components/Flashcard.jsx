import React, { useState } from "react";

export default function Flashcard({ data, behind }) {
  const [flipped, setFlipped] = useState(false);
  const classes = ["card"];
  if (flipped) classes.push("flipped");
  if (behind) classes.push(`behind-${behind}`);

  return (
    <div
      className={classes.join(" ")}
      onClick={() => !behind && setFlipped((f) => !f)}
      title={behind ? "Next card" : "Click to flip"}
    >
      <div className="front"><p dangerouslySetInnerHTML={{ __html: data.q }} /></div>
      <div className="back"><p dangerouslySetInnerHTML={{ __html: data.a }} /></div>
    </div>
  );
}