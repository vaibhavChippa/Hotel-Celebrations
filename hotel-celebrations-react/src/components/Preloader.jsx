import React, { useEffect, useState } from "react";

export default function Preloader() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHidden(true), 450);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`preloader ${hidden ? "hidden" : ""}`} aria-hidden={hidden}>
      <img
        className="preloader-logo-img"
        src="./assets/celebrations-logo.png"
        alt="Celebrations Wine & Dine"
        width="1026"
        height="489"
      />
      <div className="preloader-sub">A Venture of Takalikar Group • Jule Solapur</div>
    </div>
  );
}
