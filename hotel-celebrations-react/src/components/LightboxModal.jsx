import React from "react";
import { useHotel } from "../context/HotelContext";

export default function LightboxModal() {
  const { lightbox, closeLightbox } = useHotel();

  return (
    <div
      className={`modal ${lightbox ? "open" : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeLightbox();
      }}
    >
      <div className="modal-box" style={{ width: "min(920px, 96vw)", textAlign: "center" }}>
        <button type="button" className="modal-close" onClick={closeLightbox}>
          ✕
        </button>
        {lightbox && (
          <>
            <img
              src={lightbox.src}
              alt={lightbox.caption || "Menu Card Preview"}
              style={{ margin: "0 auto", maxHeight: "76vh", borderRadius: 12 }}
            />
            {lightbox.caption && (
              <p style={{ marginTop: 12, color: "var(--gold)", fontSize: 14 }}>{lightbox.caption}</p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
