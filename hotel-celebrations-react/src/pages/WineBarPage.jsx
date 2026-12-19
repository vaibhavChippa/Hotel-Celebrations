import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { formatINR, HOTEL_DATA } from "../data/hotelData";
import { useHotel } from "../context/HotelContext";

const BAR_FILTERS = [
  { id: "all", label: "All Lounge" },
  { id: "mocktails", label: "🥤 Mocktails" },
  { id: "cocktails", label: "🍸 Cocktails" },
  { id: "wine", label: "🍷 Wines" },
  { id: "scotch", label: "🥃 Scotch" },
  { id: "whisky", label: "🥃 Whisky" },
  { id: "spirits", label: "🍸 Vodka/Rum/Gin" },
  { id: "beer", label: "🍺 Beer" }
];

const MOOD_PAIRINGS = {
  smoky: {
    label: "🥃 Smoky & Bold",
    pour: "Talisker / J.W Black Label (60ml)",
    price: 980,
    dish: "Mutton Ghee Roast Dry or Paneer Banjara Kabab",
    why: "Peaty warmth cuts cleanly through slow-roasted spices and smoky tandoor char."
  },
  refreshing: {
    label: "🍹 Fresh & Zero-Proof",
    pour: "Virgin Mojito or Guava Chilly Mocktail",
    price: 160,
    dish: "Paneer Pahadi Tikka or Surmai Tava Fry",
    why: "Bright citrus, mint, and chili-guava lift coastal tawa dishes and herb-marinated skewers."
  },
  classic: {
    label: "🍷 Wine & Dine Classic",
    pour: "Sula Wine (180ml) or Red Wine Sangria",
    price: 420,
    dish: "Celebration Paneer Roll Masala or Butter Chicken",
    why: "Soft fruit tannins balance rich tomato-cashew makhani gravies and warm butter naan."
  },
  party: {
    label: "🎉 High-Spirit Party",
    pour: "Long Island Tea or Mojito Cocktail",
    price: 600,
    dish: "Non-Veg / Veg Tandoori Platter + Cheese Garlic Naan",
    why: "High-energy house pours built for sharing platters and celebratory toasts."
  }
};

export default function WineBarPage() {
  const { addToTray, openLightbox } = useHotel();
  const [activeCat, setActiveCat] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMood, setSelectedMood] = useState(null);

  const q = searchTerm.trim().toLowerCase();

  const filterRows = (rows, checkType = false) =>
    rows.filter(
      (r) => !q || r.name.toLowerCase().includes(q) || (checkType && r.type && r.type.toLowerCase().includes(q))
    );

  const filteredData = useMemo(
    () => ({
      mocktails: filterRows(HOTEL_DATA.barPegs.mocktails),
      cocktails: filterRows(HOTEL_DATA.barPegs.cocktails),
      wine: filterRows(HOTEL_DATA.barPegs.wine),
      scotch: filterRows(HOTEL_DATA.barPegs.scotch),
      premiumWhisky: filterRows(HOTEL_DATA.barPegs.premiumWhisky),
      deluxeWhisky: filterRows(HOTEL_DATA.barPegs.deluxeWhisky),
      spirits: filterRows(HOTEL_DATA.barPegs.vodkaRumBrandyGin, true),
      beerStrong: filterRows(HOTEL_DATA.barPegs.beerStrong),
      beerMild: filterRows(HOTEL_DATA.barPegs.beerMild)
    }),
    [q]
  );

  const PourChip = ({ label, price, name }) =>
    price ? (
      <button type="button" className="pour-chip" onClick={() => addToTray(name, price, label)}>
        ₹{price}
      </button>
    ) : (
      <span style={{ color: "var(--text-dim)" }}>—</span>
    );

  const renderPegTable = (title, rows, hasTypeCol = false) => {
    if (!rows.length) return null;
    return (
      <div className="category-block" key={title}>
        <div className="category-head">
          <h3>{title}</h3>
          <span>Tap any price to add that pour to your Table Tray</span>
        </div>
        <div className="bar-table-wrap">
          <table className="bar-table">
            <thead>
              <tr>
                {hasTypeCol && <th>Spirit</th>}
                <th>Brand</th>
                <th>180 ml</th>
                <th>90 ml</th>
                <th>60 ml</th>
                <th>30 ml</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={`${title}-${r.name}`}>
                  {hasTypeCol && <td style={{ color: "var(--gold)", fontWeight: 600 }}>{r.type}</td>}
                  <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{r.name}</td>
                  <td><PourChip label="180ml" price={r.p180} name={r.name} /></td>
                  <td><PourChip label="90ml" price={r.p90} name={r.name} /></td>
                  <td><PourChip label="60ml" price={r.p60} name={r.name} /></td>
                  <td><PourChip label="30ml" price={r.p30} name={r.name} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderBeerTable = (title, rows) => {
    if (!rows.length) return null;
    return (
      <div className="category-block" key={title}>
        <div className="category-head">
          <h3>{title}</h3>
          <span>Chilled Bottles &amp; Cans</span>
        </div>
        <div className="bar-table-wrap">
          <table className="bar-table">
            <thead>
              <tr>
                <th>Beer / Cooler</th>
                <th>650 ml / Large</th>
                <th>330 ml / Pint / Tin</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={`${title}-${r.name}`}>
                  <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{r.name}</td>
                  <td><PourChip label={r.customLabel || "650ml"} price={r.p650} name={r.name} /></td>
                  <td><PourChip label={r.customLabel || "330ml"} price={r.p330} name={r.name} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderDrinksCards = (title, subtitle, rows, tag) => {
    if (!rows.length) return null;
    return (
      <div className="category-block" key={title}>
        <div className="category-head">
          <div>
            <h3>{title}</h3>
            <span style={{ fontSize: 13, color: "var(--text-dim)" }}>{subtitle}</span>
          </div>
          <span>{rows.length} selections</span>
        </div>
        <div className="menu-grid">
          {rows.map((item) => (
            <div className="dish-card" key={`${tag}-${item.name}`}>
              <div className="dish-info">
                <div className="dish-name">{item.name}</div>
                <div className="dish-note">{tag}</div>
              </div>
              <div className="dish-actions">
                <span className="dish-price">{formatINR(item.price)}</span>
                <button
                  type="button"
                  className="add-btn"
                  onClick={() => addToTray(item.name, item.price, tag)}
                >
                  + Add
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  const activePairing = selectedMood ? MOOD_PAIRINGS[selectedMood] : null;

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">The Celebrations Lounge</span>
          <h1>Wine, Spirits &amp; Mocktails</h1>
          <p>
            Complete pour-by-pour pricing (30ml, 60ml, 90ml, 180ml &amp; 750ml bottles), craft cocktails, chilled beers,
            and refreshing family-friendly mocktails.
          </p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span style={{ color: "var(--gold)" }}>Wine &amp; Bar</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Unique Feature: Find Your Perfect Pour & Pairing */}
          <div className="form-card" style={{ marginBottom: 44 }}>
            <div className="split-grid" style={{ gap: 28 }}>
              <div>
                <span className="eyebrow">Unique Lounge Concierge</span>
                <h2 style={{ fontSize: "2rem", marginBottom: 10 }}>Find Your Perfect Pour &amp; Tandoor Pairing</h2>
                <p style={{ fontSize: 14, marginBottom: 18 }}>
                  Select your mood for tonight and we will recommend an ideal drink from our bar paired with a signature
                  dish from our kitchen.
                </p>
                <div className="filter-pills">
                  {Object.entries(MOOD_PAIRINGS).map(([key, val]) => (
                    <button
                      key={key}
                      type="button"
                      className={`pill-btn ${selectedMood === key ? "active" : ""}`}
                      onClick={() => setSelectedMood(key)}
                    >
                      {val.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="voucher-card" style={{ marginTop: 0 }}>
                  {!activePairing ? (
                    <p style={{ fontSize: 14, color: "var(--text-muted)", margin: 0 }}>
                      Tap any mood button on the left to unlock a curated Hotel Celebrations pairing recommendation.
                    </p>
                  ) : (
                    <>
                      <span className="spotlight-badge">Recommended Pairing</span>
                      <h4 style={{ fontSize: "1.35rem", marginBottom: 6 }}>{activePairing.pour}</h4>
                      <p style={{ fontSize: 14, color: "var(--text-primary)", marginBottom: 6 }}>
                        <strong>Pair with:</strong> {activePairing.dish}
                      </p>
                      <p style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 12 }}>
                        {activePairing.why}
                      </p>
                      <button
                        type="button"
                        className="btn btn-gold btn-sm"
                        onClick={() => addToTray(activePairing.pour, activePairing.price, "Paired Pour")}
                      >
                        + Add {activePairing.pour} (₹{activePairing.price}) to Tray
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="menu-toolbar">
            <div className="search-box">
              <span>🔍</span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Scotch, Sula, Mojito, Guava Chilly, Budweiser..."
              />
            </div>
            <div className="filter-pills">
              {BAR_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`pill-btn ${activeCat === f.id ? "active" : ""}`}
                  onClick={() => setActiveCat(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {(activeCat === "all" || activeCat === "mocktails") &&
            renderDrinksCards(
              "Signature Mocktails (Zero-Proof)",
              "Family-friendly coolers & house refreshers",
              filteredData.mocktails,
              "Mocktail"
            )}

          {(activeCat === "all" || activeCat === "cocktails") &&
            renderDrinksCards(
              "Craft Cocktails",
              "Classic & house-mixed signature cocktails",
              filteredData.cocktails,
              "Cocktail"
            )}

          {(activeCat === "all" || activeCat === "wine") && filteredData.wine.length > 0 && (
            <div className="category-block">
              <div className="category-head">
                <h3>Fine Wines</h3>
                <span>By the Pour or Full 750ml Bottle</span>
              </div>
              <div className="bar-table-wrap">
                <table className="bar-table">
                  <thead>
                    <tr>
                      <th>Label</th>
                      <th>750 ml Bottle</th>
                      <th>180 ml</th>
                      <th>90 ml</th>
                      <th>60 ml</th>
                      <th>30 ml</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredData.wine.map((r) => (
                      <tr key={r.name}>
                        <td style={{ fontWeight: 600, color: "var(--text-primary)" }}>{r.name}</td>
                        <td><PourChip label="750ml Bottle" price={r.p750} name={r.name} /></td>
                        <td><PourChip label="180ml" price={r.p180} name={r.name} /></td>
                        <td><PourChip label="90ml" price={r.p90} name={r.name} /></td>
                        <td><PourChip label="60ml" price={r.p60} name={r.name} /></td>
                        <td><PourChip label="30ml" price={r.p30} name={r.name} /></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {(activeCat === "all" || activeCat === "scotch") &&
            renderPegTable("Scotch Collection", filteredData.scotch)}

          {(activeCat === "all" || activeCat === "whisky") && (
            <>
              {renderPegTable("Premium Whisky", filteredData.premiumWhisky)}
              {renderPegTable("Deluxe Whisky", filteredData.deluxeWhisky)}
            </>
          )}

          {(activeCat === "all" || activeCat === "spirits") &&
            renderPegTable("Vodka, Rum, Brandy & Gin", filteredData.spirits, true)}

          {(activeCat === "all" || activeCat === "beer") && (
            <>
              {renderBeerTable("Beer (Strong)", filteredData.beerStrong)}
              {renderBeerTable("Beer (Mild) & Breezers", filteredData.beerMild)}
            </>
          )}

          <div
            className="luxury-card"
            style={{
              marginTop: 36,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              alignItems: "center",
              gap: 18
            }}
          >
            <div>
              <h4 style={{ fontSize: "1.2rem", marginBottom: 4 }}>Responsible Hospitality Notice</h4>
              <p style={{ fontSize: "13.5px", color: "var(--text-dim)" }}>
                Alcoholic beverages are served strictly to guests of legal drinking age (21+ / as per Maharashtra Excise
                norms). Zero-proof Mocktails &amp; Shakes are available for all guests.
              </p>
            </div>
            <button
              type="button"
              className="btn btn-outline btn-sm"
              onClick={() => openLightbox("./assets/menu-bar.jpg", "Hotel Celebrations — Printed Wine & Bar Menu Card")}
            >
              View Printed Bar Card
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
