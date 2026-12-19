import React, { useEffect, useState } from "react";

const LETTERS = ["C", "E", "L", "E", "B", "R", "A", "T", "I", "O", "N", "S"];

export default function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 450);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`preloader ${hidden ? "hidden" : ""}`} aria-hidden={hidden}>
      <img src="./assets/celebrations-symbol.svg" alt="" width="48" height="48" />
      <div className="preloader-letters">
        {LETTERS.map((ch, idx) => (
          <span key={idx}>{ch}</span>
        ))}
      </div>
      <div className="preloader-sub">Wine &amp; Dine • Jule Solapur</div>
    </div>
  );
}
