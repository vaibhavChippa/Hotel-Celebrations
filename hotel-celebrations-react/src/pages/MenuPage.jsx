import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { formatINR, HOTEL_DATA } from "../data/hotelData";
import { useHotel } from "../context/HotelContext";

const DIET_FILTERS = [
  { id: "all", label: "All Dishes" },
  { id: "veg", label: "🟢 Pure Veg" },
  { id: "nonveg", label: "🔴 Non-Veg" },
  { id: "egg", label: "🟡 Egg" },
  { id: "special", label: "⭐ Chef Specials" }
];

export default function MenuPage() {
  const { addToTray, openLightbox } = useHotel();
  const [activeDiet, setActiveDiet] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredCategories = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return HOTEL_DATA.foodCategories
      .map((cat) => {
        const items = cat.items.filter((item) => {
          const matchDiet =
            activeDiet === "all" ||
            (activeDiet === "special" && item.special) ||
            item.diet === activeDiet;
          const matchQuery =
            !q ||
            item.name.toLowerCase().includes(q) ||
            cat.title.toLowerCase().includes(q) ||
            (item.note && item.note.toLowerCase().includes(q));
          return matchDiet && matchQuery;
        });
        return { ...cat, items };
      })
      .filter((cat) => cat.items.length > 0);
  }, [activeDiet, searchTerm]);

  const scrollToCategory = (id) => {
    const el = document.getElementById(`cat-${id}`);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Fresh From Our Kitchen</span>
          <h1>Complete Food Menu</h1>
          <p>
            Search across 145+ dishes, filter by Veg, Non-Veg, Egg, or Chef Specials, and shortlist dishes into your
            Table Tray for instant WhatsApp ordering.
          </p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span style={{ color: "var(--gold)" }}>Food Menu</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="menu-toolbar">
            <div className="search-box">
              <span>🔍</span>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search dishes (e.g., Paneer, Mutton, Biryani, Jawari, Surmai)..."
              />
            </div>
            <div className="filter-pills">
              {DIET_FILTERS.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`pill-btn ${activeDiet === f.id ? "active" : ""}`}
                  onClick={() => setActiveDiet(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="category-jump">
            {HOTEL_DATA.foodCategories.map((c) => (
              <button key={c.id} type="button" className="pill-btn" onClick={() => scrollToCategory(c.id)}>
                {c.title}
              </button>
            ))}
          </div>

          {filteredCategories.length === 0 ? (
            <div className="luxury-card" style={{ textAlign: "center" }}>
              <h3>No dishes matched "{searchTerm}"</h3>
              <p style={{ marginTop: 8 }}>Try clearing the search or switching dietary filters.</p>
            </div>
          ) : (
            filteredCategories.map((cat) => (
              <div className="category-block" id={`cat-${cat.id}`} key={cat.id}>
                <div className="category-head">
                  <div>
                    <h3>{cat.title}</h3>
                    <span style={{ fontSize: 13, color: "var(--text-dim)" }}>{cat.subtitle}</span>
                  </div>
                  <span>
                    {cat.items.length} {cat.items.length === 1 ? "dish" : "dishes"}
                  </span>
                </div>

                <div className="menu-grid">
                  {cat.items.map((item) => (
                    <div className="dish-card" key={`${cat.id}-${item.name}`}>
                      <div className="dish-info">
                        <div className="dish-name-row">
                          <span className={`diet-mark ${item.diet}`} title={item.diet.toUpperCase()} />
                          <span className="dish-name">{item.name}</span>
                          {item.special && (
                            <span
                              className="badge-new"
                              style={{ background: "linear-gradient(135deg,#D9A441,#b47b19)", color: "#050c0f" }}
                            >
                              CHEF SPL
                            </span>
                          )}
                        </div>
                        {item.note && <div className="dish-note">{item.note}</div>}
                      </div>
                      <div className="dish-actions">
                        <span className="dish-price">
                          {item.priceAlt ? `₹${item.priceAlt}` : formatINR(item.price)}
                        </span>
                        <button
                          type="button"
                          className="add-btn"
                          onClick={() => addToTray(item.name, item.price, "Kitchen")}
                        >
                          + Add
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}

          <div className="section-heading" style={{ marginTop: 64 }}>
            <span className="eyebrow">Original Printed Cards</span>
            <h2>Prefer Viewing The Printed Menu?</h2>
            <p>Tap either menu sheet below to inspect full resolution.</p>
          </div>
          <div className="grid-2">
            <div
              className="luxury-card"
              style={{ padding: 14, cursor: "pointer" }}
              onClick={() =>
                openLightbox("./assets/menu-main-course.jpg", "Hotel Celebrations — Main Course & Starters Card")
              }
            >
              <img src="./assets/menu-main-course.jpg" alt="Main Course Menu Sheet" style={{ borderRadius: 10 }} />
            </div>
            <div
              className="luxury-card"
              style={{ padding: 14, cursor: "pointer" }}
              onClick={() =>
                openLightbox(
                  "./assets/menu-specials.jpg",
                  "Hotel Celebrations — Roti, Rice, Desserts & Tandoor Ka Khazana"
                )
              }
            >
              <img src="./assets/menu-specials.jpg" alt="Specials Menu Sheet" style={{ borderRadius: 10 }} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
