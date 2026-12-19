import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { formatINR, waUrl } from "../data/hotelData";
import { useHotel } from "../context/HotelContext";

const TODAY_ISO = new Date().toISOString().split("T")[0];

export default function EventsPage() {
  const { showToast } = useHotel();

  const [partyType, setPartyType] = useState("Birthday Celebration");
  const [guests, setGuests] = useState(20);
  const [partyStyle, setPartyStyle] = useState("mixed");
  const [partyDrinks, setPartyDrinks] = useState("mocktails");
  const [partyDate, setPartyDate] = useState(TODAY_ISO);

  const [resForm, setResForm] = useState({
    name: "",
    phone: "",
    guests: 4,
    date: TODAY_ISO,
    session: "Dinner",
    zone: "Family Dining Section",
    notes: ""
  });

  const estimate = useMemo(() => {
    const handisNeeded = Math.max(1, Math.ceil(guests / 8));
    const plattersNeeded = Math.max(1, Math.ceil(guests / 6));
    const breadBaskets = Math.max(1, Math.ceil(guests / 3));
    const biryaniLots = Math.max(1, Math.ceil(guests / 4));

    let foodCost = 0;
    let breakdown = [];

    if (partyStyle === "veg") {
      foodCost = plattersNeeded * 900 + handisNeeded * 760 + breadBaskets * 280 + biryaniLots * 260;
      breakdown = [
        `${plattersNeeded}× Veg Tandoor Platter (₹900 each)`,
        `${handisNeeded}× Veg Dharbar / Royal Curry Feast`,
        `${breadBaskets}× Roti Ki Tokari 5-Pc Basket (₹280 each)`,
        `${biryaniLots}× Veg Biryani / Jeera Rice`
      ];
    } else if (partyStyle === "mixed") {
      foodCost = plattersNeeded * 1000 + handisNeeded * 1650 + breadBaskets * 280 + biryaniLots * 480;
      breakdown = [
        `${plattersNeeded}× Assorted Veg & Non-Veg Tandoor Platters`,
        `${handisNeeded}× Full Butter Chicken / Mutton Handi + Paneer Gravy`,
        `${breadBaskets}× Roti Ki Tokari (₹280 each)`,
        `${biryaniLots}× Celebrations Spl. / Chicken Biryani`
      ];
    } else {
      foodCost = plattersNeeded * 1100 + handisNeeded * 1800 + breadBaskets * 280 + biryaniLots * 650;
      breakdown = [
        `${plattersNeeded}× Non-Veg Tandoori Platter (₹1,100 each)`,
        `${handisNeeded}× Full Mutton Malawani / Butter Chicken Handi (₹1,800 each)`,
        `${breadBaskets}× Roti Ki Tokari (₹280 each)`,
        `${biryaniLots}× Celebrations Spl. Biryani (₹650 each)`
      ];
    }

    const drinkPerGuest = partyDrinks === "mocktails" ? 170 : partyDrinks === "bar" ? 550 : 0;
    const drinksTotal = guests * drinkPerGuest;
    const grandTotal = foodCost + drinksTotal;
    const perHead = Math.round(grandTotal / guests);

    return { breakdown, drinksTotal, grandTotal, perHead };
  }, [guests, partyStyle, partyDrinks]);

  const sendPartyWhatsApp = () => {
    const styleLabels = {
      veg: "Pure Vegetarian Feast",
      mixed: "Mixed (Veg + Non-Veg Handis)",
      nonveg: "Grand Non-Veg & Biryani Feast"
    };
    const drinkLabels = {
      none: "Food Only (À la carte drinks)",
      mocktails: "Welcome Mocktails (~₹170/guest)",
      bar: "Lounge Cocktails / Spirits (~₹550/guest)"
    };
    const msg = [
      "Hello *Hotel Celebrations — Wine & Dine*!",
      `I'd like to enquire about hosting a *${partyType}*:`,
      `• Guests: ${guests}`,
      `• Preferred Date: ${partyDate || "Flexible"}`,
      `• Dining Style: ${styleLabels[partyStyle]}`,
      `• Beverages: ${drinkLabels[partyDrinks]}`,
      `• Website Estimate: ~₹${estimate.grandTotal.toLocaleString("en-IN")} (~₹${estimate.perHead}/guest)`,
      "Please share table/hall availability with Manager Ravikant Kyadas."
    ].join("\n");
    window.open(waUrl(msg), "_blank", "noopener,noreferrer");
  };

  const handleReserveSubmit = (e) => {
    e.preventDefault();
    const msg = [
      "Hello *Hotel Celebrations*! Please confirm my *Table Reservation*:",
      `• Name: ${resForm.name}`,
      `• Phone: ${resForm.phone}`,
      `• Guests: ${resForm.guests}`,
      `• Date & Session: ${resForm.date} (${resForm.session})`,
      `• Seating Preference: ${resForm.zone}`,
      resForm.notes ? `• Notes: ${resForm.notes}` : ""
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waUrl(msg), "_blank", "noopener,noreferrer");
    showToast("Opening WhatsApp to confirm your table!");
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Host Your Special Moments</span>
          <h1>Events, Parties &amp; Reservations</h1>
          <p>
            True to our name—Hotel Celebrations is tailored for birthday dinners, anniversaries, kitty parties, and
            corporate team evenings in Jule Solapur.
          </p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span style={{ color: "var(--gold)" }}>Events &amp; Parties</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Unique Planning Tool</span>
            <h2>Interactive Party &amp; Feast Budget Planner</h2>
            <p>
              Estimate your celebration cost instantly using Hotel Celebrations' real Half &amp; Full Handis, Tandoori
              Platters, and Roti Ki Tokari rates.
            </p>
            <div className="gold-divider" />
          </div>

          <div className="split-grid" style={{ alignItems: "start" }}>
            <div className="form-card">
              <div className="form-grid">
                <div className="form-group full">
                  <label htmlFor="partyType">Occasion Type</label>
                  <select id="partyType" value={partyType} onChange={(e) => setPartyType(e.target.value)}>
                    <option value="Birthday Celebration">🎂 Birthday Celebration</option>
                    <option value="Anniversary Dinner">💍 Anniversary Dinner</option>
                    <option value="Family Get-Together">👨‍👩‍👧‍👦 Family Get-Together</option>
                    <option value="Corporate Meet & Dinner">💼 Corporate Meet &amp; Dinner</option>
                    <option value="Friends Reunion">🥂 Friends Reunion</option>
                  </select>
                </div>

                <div className="form-group full">
                  <label htmlFor="partyGuests">
                    Estimated Guest Count: <strong style={{ color: "var(--text-primary)", fontSize: 15 }}>{guests}</strong>{" "}
                    Guests
                  </label>
                  <input
                    type="range"
                    id="partyGuests"
                    min="10"
                    max="150"
                    step="5"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    style={{ accentColor: "var(--gold)", padding: 0 }}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="partyStyle">Menu Feast Style</label>
                  <select id="partyStyle" value={partyStyle} onChange={(e) => setPartyStyle(e.target.value)}>
                    <option value="veg">Pure Vegetarian Feast</option>
                    <option value="mixed">Mixed (Veg + Non-Veg Handis)</option>
                    <option value="nonveg">Grand Non-Veg &amp; Biryani Feast</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="partyDrinks">Beverage Add-On</label>
                  <select id="partyDrinks" value={partyDrinks} onChange={(e) => setPartyDrinks(e.target.value)}>
                    <option value="none">Food Only (À la carte drinks)</option>
                    <option value="mocktails">Welcome Mocktails (~₹170/guest)</option>
                    <option value="bar">Lounge Cocktails / Spirits (~₹550/guest)</option>
                  </select>
                </div>

                <div className="form-group full">
                  <label htmlFor="partyDate">Preferred Date</label>
                  <input
                    type="date"
                    id="partyDate"
                    min={TODAY_ISO}
                    value={partyDate}
                    onChange={(e) => setPartyDate(e.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="form-card">
              <span className="spotlight-badge">Live Menu-Based Estimate</span>
              <h3 style={{ fontSize: "1.65rem", marginBottom: 8 }}>
                {partyType} for {guests} Guests
              </h3>
              <ul style={{ margin: "10px 0 14px", paddingLeft: 18, fontSize: "13.5px", color: "var(--text-primary)" }}>
                {estimate.breakdown.map((b) => (
                  <li key={b}>{b}</li>
                ))}
                {estimate.drinksTotal > 0 && (
                  <li>
                    Beverage Package (
                    {partyDrinks === "mocktails" ? "Welcome Mocktails" : "Lounge Cocktails / Spirits"})
                  </li>
                )}
              </ul>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  paddingTop: 12,
                  borderTop: "1px solid var(--border-subtle)"
                }}
              >
                <div>
                  <small style={{ color: "var(--text-dim)" }}>Estimated Total</small>
                  <div style={{ fontSize: "1.6rem", fontWeight: 700, color: "var(--gold)" }}>
                    {formatINR(estimate.grandTotal)}
                  </div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <small style={{ color: "var(--text-dim)" }}>Approx. Per Guest</small>
                  <div style={{ fontSize: "1.3rem", fontWeight: 700, color: "var(--text-primary)" }}>
                    {formatINR(estimate.perHead)}
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-whatsapp"
                style={{ width: "100%", marginTop: 16 }}
                onClick={sendPartyWhatsApp}
              >
                Send This Event Plan on WhatsApp
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Instant Table Concierge</span>
            <h2>Reserve A Table Directly On WhatsApp</h2>
            <p>
              Fill out your dining preferences and send your request directly to Manager Ravikant M. Kyadas (+91 86983
              43333).
            </p>
            <div className="gold-divider" />
          </div>

          <form className="form-card" onSubmit={handleReserveSubmit} style={{ maxWidth: 780, margin: "0 auto" }}>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="resName">Guest Name</label>
                <input
                  id="resName"
                  type="text"
                  required
                  placeholder="e.g., Rohit Sharma"
                  value={resForm.name}
                  onChange={(e) => setResForm({ ...resForm, name: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="resPhone">Mobile Number</label>
                <input
                  id="resPhone"
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  value={resForm.phone}
                  onChange={(e) => setResForm({ ...resForm, phone: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="resGuests">Number of Guests</label>
                <input
                  id="resGuests"
                  type="number"
                  min="1"
                  max="100"
                  required
                  value={resForm.guests}
                  onChange={(e) => setResForm({ ...resForm, guests: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="resDate">Date</label>
                <input
                  id="resDate"
                  type="date"
                  required
                  min={TODAY_ISO}
                  value={resForm.date}
                  onChange={(e) => setResForm({ ...resForm, date: e.target.value })}
                />
              </div>
              <div className="form-group">
                <label htmlFor="resSession">Dining Session</label>
                <select
                  id="resSession"
                  value={resForm.session}
                  onChange={(e) => setResForm({ ...resForm, session: e.target.value })}
                >
                  <option value="Lunch">Lunch (Afternoon)</option>
                  <option value="Dinner">Dinner (Evening)</option>
                  <option value="Late Evening Lounge">Late Evening Lounge</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="resZone">Seating Preference</label>
                <select
                  id="resZone"
                  value={resForm.zone}
                  onChange={(e) => setResForm({ ...resForm, zone: e.target.value })}
                >
                  <option value="Family Dining Section">Family Dining Section</option>
                  <option value="Wine & Dine Lounge">Wine &amp; Dine Lounge</option>
                  <option value="Group Celebration Table">Group Celebration Table</option>
                </select>
              </div>
              <div className="form-group full">
                <label htmlFor="resNotes">Special Requests (Optional)</label>
                <textarea
                  id="resNotes"
                  rows="3"
                  placeholder="Birthday cake table, Jain preparation, or preferred dishes..."
                  value={resForm.notes}
                  onChange={(e) => setResForm({ ...resForm, notes: e.target.value })}
                />
              </div>
            </div>
            <button type="submit" className="btn btn-whatsapp" style={{ width: "100%", marginTop: 20 }}>
              💬 Send Table Booking to WhatsApp
            </button>
          </form>
        </div>
      </section>
    </>
  );
}
