import React, { useState } from "react";
import { Link } from "react-router-dom";
import { formatINR, waUrl } from "../data/hotelData";
import { useHotel } from "../context/HotelContext";

export default function TrayDrawer() {
  const {
    tray,
    traySubtotal,
    reward,
    isTrayOpen,
    setIsTrayOpen,
    updateTrayQty,
    clearTray,
    setIsSplitterOpen,
    showToast
  } = useHotel();
  const [guestNote, setGuestNote] = useState("");

  const handleSendWhatsApp = () => {
    if (!tray.length) {
      showToast("Add items to your Table Tray first!");
      return;
    }
    const lines = [
      "Hello *Hotel Celebrations — Wine & Dine*!",
      "I would like to share my Table Tray / Pre-Order:",
      ""
    ];
    tray.forEach((item, idx) => {
      const tagText = item.tag ? ` (${item.tag})` : "";
      lines.push(`${idx + 1}. ${item.name}${tagText} × ${item.qty} = ₹${item.price * item.qty}`);
    });
    lines.push("", `*Estimated Subtotal:* ₹${traySubtotal}`);
    if (reward) {
      lines.push(`*Play & Win Voucher:* ${reward.prize} (Code: ${reward.code})`);
    }
    if (guestNote.trim()) {
      lines.push(`*Guest / Table Note:* ${guestNote.trim()}`);
    }
    window.open(waUrl(lines.join("\n")), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      <div
        className={`tray-backdrop ${isTrayOpen ? "open" : ""}`}
        onClick={() => setIsTrayOpen(false)}
      />
      <aside className={`tray-drawer ${isTrayOpen ? "open" : ""}`} aria-label="Table Order Tray">
        <div className="tray-header">
          <div>
            <h3 style={{ fontSize: "1.4rem" }}>My Table Tray</h3>
            <small style={{ color: "var(--text-dim)" }}>Build your wishlist &amp; send on WhatsApp</small>
          </div>
          <button
            type="button"
            className="modal-close"
            style={{ position: "static" }}
            onClick={() => setIsTrayOpen(false)}
          >
            ✕
          </button>
        </div>

        <div className="tray-body">
          {tray.length === 0 ? (
            <div style={{ textAlign: "center", padding: "36px 12px", color: "var(--text-dim)" }}>
              <div style={{ fontSize: 36, marginBottom: 10 }}>🍽️</div>
              <p>Your Table Tray is empty.</p>
              <p style={{ fontSize: 13, marginTop: 6 }}>
                Browse{" "}
                <Link
                  to="/menu"
                  onClick={() => setIsTrayOpen(false)}
                  style={{ color: "var(--gold)", textDecoration: "underline" }}
                >
                  Food Menu
                </Link>{" "}
                or{" "}
                <Link
                  to="/wine-bar"
                  onClick={() => setIsTrayOpen(false)}
                  style={{ color: "var(--gold)", textDecoration: "underline" }}
                >
                  Wine &amp; Bar
                </Link>{" "}
                to shortlist dishes &amp; drinks.
              </p>
            </div>
          ) : (
            tray.map((item) => (
              <div className="tray-item" key={item.key}>
                <div>
                  <div style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: 14 }}>
                    {item.name}
                  </div>
                  <small style={{ color: "var(--text-dim)" }}>
                    {item.tag ? `${item.tag} • ` : ""}
                    {formatINR(item.price)} each
                  </small>
                </div>
                <div className="qty-ctrl">
                  <button type="button" onClick={() => updateTrayQty(item.key, -1)}>
                    −
                  </button>
                  <span style={{ minWidth: 18, textAlign: "center", fontSize: 13.5 }}>{item.qty}</span>
                  <button type="button" onClick={() => updateTrayQty(item.key, 1)}>
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="tray-footer">
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6, fontSize: 14 }}>
            <span>Items Subtotal</span>
            <strong style={{ color: "var(--gold)" }}>{formatINR(traySubtotal)}</strong>
          </div>
          {reward && (
            <div style={{ fontSize: 12, color: "#86efac", marginBottom: 10 }}>
              🎁 Play &amp; Win Voucher attached: <strong>{reward.prize}</strong> ({reward.code})
            </div>
          )}
          <input
            type="text"
            value={guestNote}
            onChange={(e) => setGuestNote(e.target.value)}
            placeholder="Your Name & Table / Pickup Note (optional)"
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: 10,
              border: "1px solid var(--border-subtle)",
              background: "#040a0d",
              color: "var(--text-primary)",
              marginBottom: 10,
              fontSize: 13
            }}
          />
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: 8 }}>
            <button type="button" className="btn btn-whatsapp btn-sm" onClick={handleSendWhatsApp}>
              Send Order on WhatsApp
            </button>
            <button type="button" className="btn btn-outline btn-sm" onClick={clearTray}>
              Clear
            </button>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            style={{ width: "100%", marginTop: 8 }}
            onClick={() => {
              setIsTrayOpen(false);
              setIsSplitterOpen(true);
            }}
          >
            🧮 Open Bill Splitter &amp; Tip Calculator
          </button>
        </div>
      </aside>
    </>
  );
}
