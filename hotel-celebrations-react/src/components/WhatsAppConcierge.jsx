import React, { useState } from "react";
import { waUrl } from "../data/hotelData";
import { useHotel } from "../context/HotelContext";

export default function WhatsAppConcierge() {
  const [open, setOpen] = useState(false);
  const { setIsSplitterOpen } = useHotel();

  return (
    <div className="wa-float">
      <div className={`wa-menu ${open ? "open" : ""}`}>
        <strong style={{ color: "var(--gold)", fontSize: 13 }}>Hotel Celebrations Concierge</strong>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={waUrl("Hello Hotel Celebrations! I would like to reserve a table.")}
        >
          🍽️ Reserve a Table <span>→</span>
        </a>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href={waUrl("Hello Hotel Celebrations! I want to enquire about Birthday / Party celebration booking.")}
        >
          🎉 Book a Party / Event <span>→</span>
        </a>
        <a href="tel:+918698343333">
          📞 Call Ravikant (Manager) <span>→</span>
        </a>
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            setIsSplitterOpen(true);
          }}
        >
          🧮 Bill Splitter Tool <span>→</span>
        </button>
      </div>
      <button
        type="button"
        className="wa-trigger"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="WhatsApp Concierge"
      >
        💬 WhatsApp Desk
      </button>
    </div>
  );
}
