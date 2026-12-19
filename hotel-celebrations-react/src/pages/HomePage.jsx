import React from "react";
import { Link } from "react-router-dom";
import { waUrl } from "../data/hotelData";
import { useHotel } from "../context/HotelContext";

const SPOTLIGHT_ITEMS = [
  { name: "Celebrations Spl. Biryani", sub: "Signature Dum Biryani Feast", price: 650, tag: "Kitchen" },
  { name: "Non Veg Tandoori Platter", sub: "Tandoor Ka Khazana Sharing Feast", price: 1100, tag: "Kitchen" },
  { name: "Celebration Paneer Roll Masala", sub: "Veg Chef Special Gravy", price: 350, tag: "Kitchen" },
  { name: "Virgin Mojito", sub: "Zero-Proof Refreshers (from ₹160)", price: 160, tag: "Mocktail" }
];

const LOOKBOOK_CARDS = [
  {
    src: "./assets/brand-cover.jpg",
    title: "Brand Cover — Takalikar Group",
    caption: "Hotel Celebrations — Official Brand Cover (A Venture of Takalikar Group)"
  },
  {
    src: "./assets/menu-main-course.jpg",
    title: "Main Course Menu Card",
    caption: "Main Course Menu Card — Veg, Chicken, Mutton & Sea Food"
  },
  {
    src: "./assets/menu-specials.jpg",
    title: "Tandoor & Biryani Specials",
    caption: "Celebrations Special — Tandoor, Biryani, Roti & Desserts"
  },
  {
    src: "./assets/menu-bar.jpg",
    title: "Wine & Bar Menu Card",
    caption: "Wine, Scotch, Cocktails & Mocktails Bar Menu"
  }
];

export default function HomePage() {
  const { addToTray, openLightbox, setIsSplitterOpen } = useHotel();

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: "url('./assets/hero-dining.jpg')" }} />
        <div className="hero-overlay" />
        <div className="container hero-grid">
          <div>
            <div className="hero-venture">
              <span>✨ A Venture of Takalikar Group • Jule Solapur</span>
            </div>
            <h1>
              Hotel Celebrations
              <span>Wine &amp; Dine</span>
            </h1>
            <p className="hero-lead">
              Where Solapur gathers to toast milestones, savour slow-simmered Maharashtrian &amp; Malvani classics,
              smoky Tandoor Ka Khazana, and curated pours in warm candlelit elegance.
            </p>
            <div className="hero-cta">
              <Link to="/menu" className="btn btn-gold">
                Explore Full Menu (145+ Dishes)
              </Link>
              <Link to="/wine-bar" className="btn btn-outline">
                Wine, Spirits &amp; Mocktails
              </Link>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                href={waUrl("Hello Hotel Celebrations! I would like to reserve a table.")}
              >
                💬 Book Table on WhatsApp
              </a>
            </div>
            <div className="hero-metrics">
              <div className="hero-metric">
                <strong>145+</strong>
                <span>Food Dishes &amp; Handis</span>
              </div>
              <div className="hero-metric">
                <strong>90+</strong>
                <span>Wines, Spirits &amp; Mocktails</span>
              </div>
              <div className="hero-metric">
                <strong>FSSAI</strong>
                <span>Certified • Reg. Since 2019</span>
              </div>
            </div>
          </div>

          {/* Signature Spotlight Card */}
          <aside className="hero-spotlight">
            <span className="spotlight-badge">House Signatures</span>
            <h3 style={{ fontSize: "1.75rem", marginBottom: 6 }}>Chef's &amp; Bar Highlights</h3>
            <p style={{ fontSize: "13.5px", color: "var(--text-dim)" }}>
              Tap any favourite to shortlist in your Table Tray for instant WhatsApp pre-ordering.
            </p>
            <div className="spotlight-list">
              {SPOTLIGHT_ITEMS.map((item) => (
                <div className="spotlight-item" key={item.name}>
                  <div>
                    <h4>{item.name}</h4>
                    <small>{item.sub}</small>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span className="spotlight-price">₹{item.price.toLocaleString("en-IN")}</span>
                    <button
                      type="button"
                      className="add-btn"
                      onClick={() => addToTray(item.name, item.price, item.tag)}
                    >
                      + Add
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <Link to="/play-and-win" className="btn btn-gold" style={{ width: "100%" }}>
              🎡 Spin &amp; Celebrate — Win Dine-In Perks
            </Link>
          </aside>
        </div>
      </section>

      {/* 4 Pillars Section */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">The Celebrations Standard</span>
            <h2>Crafted For Unforgettable Evenings</h2>
            <p>
              From homestyle Solapur Jawari Roti &amp; Pithla to royal Mughlai Tandoor platters and an atmospheric Wine
              &amp; Dine lounge.
            </p>
            <div className="gold-divider" />
          </div>

          <div className="grid-4">
            <article className="luxury-card">
              <div className="card-icon">🔥</div>
              <h3>Tandoor Ka Khazana</h3>
              <p>
                Charcoal-seared Murg Mumtaz, Paneer Pahadi Tikka, Chicken Dongri, and grand Veg &amp; Non-Veg Tandoori
                Platters.
              </p>
            </article>
            <article className="luxury-card">
              <div className="card-icon">🍲</div>
              <h3>Solapur &amp; Malvani Soul</h3>
              <p>
                Authentic Maharashtrian Special Pithla, Kadak Jawari Roti, Mutton Malawani, Kheema Unde &amp; coastal
                Surmai Tava Fry.
              </p>
            </article>
            <article className="luxury-card">
              <div className="card-icon">🍷</div>
              <h3>Wine, Spirits &amp; Mocktails</h3>
              <p>
                26+ single malts &amp; scotches, Sula &amp; Classic Shiraz wines, signature cocktails, and family-friendly
                zero-proof coolers.
              </p>
            </article>
            <article className="luxury-card">
              <div className="card-icon">🎉</div>
              <h3>Celebrations &amp; Half/Full Handis</h3>
              <p>
                Built for birthdays, family dinners &amp; group reunions with Half &amp; Full Handis, Roti Ki Tokari
                baskets &amp; live budget planning.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Culinary Showcase Split */}
      <section className="section">
        <div className="container split-grid">
          <div className="frame-box">
            <img src="./assets/tandoor-feast.jpg" alt="Hotel Celebrations Tandoor & Biryani Feast" />
            <div className="frame-caption">
              <div>
                <strong style={{ color: "var(--gold)", display: "block" }}>Fresh From The Tandoor &amp; Handi</strong>
                <small style={{ color: "var(--text-muted)" }}>Veg • Non-Veg • Coastal Sea Food • Dum Biryani</small>
              </div>
              <Link to="/menu" className="btn btn-gold btn-sm">
                View Menu
              </Link>
            </div>
          </div>

          <div>
            <span className="eyebrow">A Complete Culinary Journey</span>
            <h2 style={{ fontSize: "clamp(2rem,3.6vw,3rem)", marginBottom: 16 }}>Every Craving, One Destination</h2>
            <p style={{ marginBottom: 22 }}>
              Whether you are craving crispy <strong>Kadak Jawari Roti with Maharashtrian Pithla</strong>, rich{" "}
              <strong>Butter Chicken</strong> in Half or Full Handis for the family, or sizzling{" "}
              <strong>Chinese Triple Fried Rice</strong>, every dish is prepared fresh to order in our FSSAI-certified
              kitchen.
            </p>
            <div className="grid-2" style={{ gap: 14, marginBottom: 26 }}>
              <div className="luxury-card" style={{ padding: 18 }}>
                <h4 style={{ fontSize: "1.1rem", marginBottom: 4 }}>Veg Delicacies</h4>
                <p style={{ fontSize: 13 }}>36+ Indian curries, Veg Dharbar, Paneer Tikka &amp; Veg Tandoor Platters (₹900).</p>
              </div>
              <div className="luxury-card" style={{ padding: 18 }}>
                <h4 style={{ fontSize: "1.1rem", marginBottom: 4 }}>Non-Veg &amp; Coastal</h4>
                <p style={{ fontSize: 13 }}>Mutton Ghee Roast Dry, Tandoori Pomfret, Surmai Curry &amp; Spl. Biryani.</p>
              </div>
            </div>
            <Link to="/menu" className="btn btn-gold">
              Browse All 15 Food Categories →
            </Link>
          </div>
        </div>
      </section>

      {/* Wine & Bar Showcase Split */}
      <section className="section section-alt">
        <div className="container split-grid">
          <div>
            <span className="eyebrow">The Lounge Experience</span>
            <h2 style={{ fontSize: "clamp(2rem,3.6vw,3rem)", marginBottom: 16 }}>
              Fine Wines, Rare Scotches &amp; Crafted Mixology
            </h2>
            <p style={{ marginBottom: 22 }}>
              Explore our transparent pour-by-pour menu across <strong>30ml, 60ml, 90ml, 180ml &amp; 750ml bottles</strong>
              —from Talisker and Glenfiddich to Sula Wines, Long Island Teas, and refreshing zero-proof Mocktails like{" "}
              <strong>Guava Chilly</strong> and <strong>Dark Moon</strong>.
            </p>
            <ul style={{ margin: "0 0 26px", paddingLeft: 20, color: "var(--text-primary)", fontSize: "14.5px" }}>
              <li>
                Interactive <strong>"Find Your Perfect Pour"</strong> food-pairing guide
              </li>
              <li>Instant pour-to-tray shortlist for group tables</li>
              <li>Chilled Strong &amp; Mild Beers, Breezers &amp; 11 Zero-Proof Mocktails</li>
            </ul>
            <Link to="/wine-bar" className="btn btn-gold">
              Explore Wine &amp; Bar Lounge →
            </Link>
          </div>

          <div className="frame-box">
            <img src="./assets/wine-bar-lounge.jpg" alt="Hotel Celebrations Wine & Cocktail Bar" />
            <div className="frame-caption">
              <div>
                <strong style={{ color: "var(--gold)", display: "block" }}>Curated Spirits &amp; Zero-Proof Bar</strong>
                <small style={{ color: "var(--text-muted)" }}>Cocktails from ₹390 • Mocktails from ₹160</small>
              </div>
              <Link to="/wine-bar" className="btn btn-outline btn-sm">
                Bar Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Unique Interactive Experiences */}
      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Signature Digital Experiences</span>
            <h2>More Than Just A Menu</h2>
            <p>Plan your celebration budget in seconds, spin for dine-in perks, or split the evening bill effortlessly.</p>
            <div className="gold-divider" />
          </div>

          <div className="grid-3">
            <article className="luxury-card">
              <div className="card-icon">🎉</div>
              <h3>Party &amp; Feast Planner</h3>
              <p style={{ marginBottom: 18 }}>
                Slide your guest count (10–150) and get an instant, menu-backed estimate using our real Half/Full Handis,
                Platters, and Roti Ki Tokari pricing.
              </p>
              <Link to="/events" className="btn btn-outline btn-sm">
                Launch Planner →
              </Link>
            </article>

            <article className="luxury-card">
              <div className="card-icon">🎡</div>
              <h3>Play &amp; Win Rewards</h3>
              <p style={{ marginBottom: 18 }}>
                Spin the Celebration Wheel or roll our Lucky Dice to unlock instant dine-in perks with a voucher code
                linked directly to your WhatsApp booking.
              </p>
              <Link to="/play-and-win" className="btn btn-gold btn-sm">
                Play Now →
              </Link>
            </article>

            <article className="luxury-card">
              <div className="card-icon">🧮</div>
              <h3>Group Bill Splitter</h3>
              <p style={{ marginBottom: 18 }}>
                Dining with friends? Sync your Table Tray, choose optional GST &amp; tip, and see the exact per-person
                share in one tap.
              </p>
              <button type="button" className="btn btn-outline btn-sm" onClick={() => setIsSplitterOpen(true)}>
                Open Splitter →
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* Authentic Menu Card & Brand Gallery */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Official Printed Lookbook</span>
            <h2>Explore Our Menu &amp; Brand Cards</h2>
            <p>Click any official card below to view it full-screen.</p>
            <div className="gold-divider" />
          </div>

          <div className="grid-4">
            {LOOKBOOK_CARDS.map((card) => (
              <div
                key={card.title}
                className="luxury-card"
                style={{ padding: 12, cursor: "pointer" }}
                onClick={() => openLightbox(card.src, card.caption)}
              >
                <img
                  src={card.src}
                  alt={card.title}
                  style={{ borderRadius: 10, aspectRatio: "1/1", objectFit: "cover" }}
                />
                <p style={{ marginTop: 10, fontSize: 13, color: "var(--gold)", textAlign: "center" }}>{card.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="section">
        <div className="container">
          <div
            className="form-card"
            style={{
              textAlign: "center",
              padding: "48px 28px",
              background: "radial-gradient(circle at center, rgba(217,164,65,0.16), var(--bg-card))"
            }}
          >
            <span className="eyebrow">Sindhu Vihar • Vijapur Road • Jule Solapur</span>
            <h2 style={{ fontSize: "clamp(1.9rem,4vw,3rem)", marginBottom: 14 }}>
              Table, Takeaway, Or A Grand Celebration — We're Ready.
            </h2>
            <p style={{ maxWidth: 640, margin: "0 auto 26px" }}>
              Reach Manager <strong>Ravikant M. Kyadas</strong> directly on WhatsApp or phone for instant table
              reservations, party hall enquiries, and pre-orders.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                href={waUrl("Hello Hotel Celebrations! I would like to book a table.")}
              >
                💬 WhatsApp +91 86983 43333
              </a>
              <a href="tel:+918698343333" className="btn btn-gold">
                📞 Call Now
              </a>
              <Link to="/contact" className="btn btn-outline">
                Directions &amp; Contact
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
