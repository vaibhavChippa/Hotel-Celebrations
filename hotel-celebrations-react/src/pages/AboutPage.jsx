import React from "react";
import { Link } from "react-router-dom";
import { useHotel } from "../context/HotelContext";

export default function AboutPage() {
  const { openLightbox } = useHotel();

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">A Venture of Takalikar Group</span>
          <h1>About Hotel Celebrations</h1>
          <p>
            Established in Jule Solapur as a landmark Wine &amp; Dine destination where warm Maharashtrian hospitality
            meets refined culinary craft.
          </p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span style={{ color: "var(--gold)" }}>About</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split-grid">
          <div>
            <span className="eyebrow">Our Heritage</span>
            <h2 style={{ fontSize: "clamp(1.9rem,3.4vw,2.8rem)", marginBottom: 16 }}>
              Built Around Togetherness &amp; Authentic Taste
            </h2>
            <p style={{ marginBottom: 16 }}>
              Located at <strong>Plot No. 3 &amp; 4, Sindhu Vihar, Vijapur Road, Jule Solapur</strong>,{" "}
              <strong>Hotel Celebrations — Wine &amp; Dine</strong> (registered as <em>M/s. Hotel Celebration</em> under
              the <strong>Takalikar Group</strong>) was created with one clear promise: to give Solapur families,
              professionals, and celebratory groups a place where food quality, bar variety, and attentive service sit
              effortlessly under one roof.
            </p>
            <p style={{ marginBottom: 22 }}>
              Our kitchen honours both local Solapuri heritage—featuring freshly patted{" "}
              <strong>Jawari &amp; Kadak Jawari Roti</strong> with <strong>Maharashtrian Special Pithla</strong>—and
              crowd-pleasing Mughlai, Malvani coastal seafood, and Indo-Chinese favourites, paired with an expansive
              lounge selection.
            </p>
            <div className="grid-2" style={{ gap: 14 }}>
              <div className="luxury-card" style={{ padding: 18 }}>
                <small style={{ color: "var(--gold-deep)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
                  Proprietor
                </small>
                <h4 style={{ fontSize: "1.15rem", marginTop: 4 }}>Shri. Abhijeet Ajit Takalikar</h4>
                <p style={{ fontSize: 13, marginTop: 4 }}>Takalikar Group • Registered since 2019</p>
              </div>
              <div className="luxury-card" style={{ padding: 18 }}>
                <small style={{ color: "var(--gold-deep)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
                  Management Desk
                </small>
                <h4 style={{ fontSize: "1.15rem", marginTop: 4 }}>Ravikant M. Kyadas</h4>
                <p style={{ fontSize: 13, marginTop: 4 }}>Manager • +91 86983 43333 / 96043 02888</p>
              </div>
            </div>
          </div>

          <div className="frame-box" style={{ background: "#080e11", padding: 24 }}>
            <img
              src="./assets/manager-card.jpg"
              alt="Hotel Celebrations Wine & Dine Official Card"
              style={{ borderRadius: 12, cursor: "pointer" }}
              onClick={() =>
                openLightbox("./assets/manager-card.jpg", "Hotel Celebrations Wine & Dine — Manager Ravikant M. Kyadas")
              }
            />
            <p style={{ textAlign: "center", marginTop: 14, fontSize: 13, color: "var(--gold)" }}>
              Official Hospitality Card — Click to Enlarge
            </p>
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Verified Trust &amp; Compliance</span>
            <h2>Certified Quality &amp; Food Safety</h2>
            <p>
              Every plate served at Hotel Celebrations is backed by active state food safety licensing and transparent
              tax compliance.
            </p>
            <div className="gold-divider" />
          </div>

          <div className="grid-3">
            <article className="luxury-card">
              <div className="card-icon">🛡️</div>
              <h3>FSSAI State License</h3>
              <p style={{ marginBottom: 10 }}>
                Licensed under the Food Safety &amp; Standards Authority of India (Government of Maharashtra — Food
                Services: Hotel).
              </p>
              <div className="trust-badges">
                <span className="trust-badge">Lic No: 11517041000950</span>
                <span className="trust-badge">Valid Upto: 30-10-2029</span>
              </div>
            </article>

            <article className="luxury-card">
              <div className="card-icon">🏛️</div>
              <h3>GST Registered Enterprise</h3>
              <p style={{ marginBottom: 10 }}>
                Registered regular proprietorship business operating transparently at Sindhu Vihar, Vijapur Road, Jule
                Solapur since April 2019.
              </p>
              <div className="trust-badges">
                <span className="trust-badge">GSTIN: 27ABXPT2317H2Z4</span>
              </div>
            </article>

            <article className="luxury-card">
              <div className="card-icon">🤝</div>
              <h3>Service &amp; Food Partners</h3>
              <p style={{ marginBottom: 10 }}>
                Dedicated event coordination and family-friendly dining assistance handled directly by our senior
                hospitality desk.
              </p>
              <div className="trust-badges">
                <span className="trust-badge">Ravikant: 8698343333</span>
                <span className="trust-badge">Neelam: 7722033899</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">What Guests Love</span>
            <h2>Dining Spaces &amp; Hospitality</h2>
            <div className="gold-divider" />
          </div>

          <div className="grid-2">
            <div className="luxury-card">
              <h3>🍽️ Family Dining &amp; Tandoor Kitchen</h3>
              <p style={{ marginTop: 8 }}>
                Comfortable seating for families, elders, and kids with dedicated Vegetarian Tandoor Starters,
                Maharashtrian &amp; North Indian curries, Chinese favourites, Dum Biryanis, Ice Creams, and Milkshakes.
              </p>
            </div>
            <div className="luxury-card">
              <h3>🥂 Wine &amp; Spirits Lounge</h3>
              <p style={{ marginTop: 8 }}>
                An atmospheric evening bar offering 26+ Scotches, Premium &amp; Deluxe Whiskies, Sula &amp; Shiraz
                Wines, Cocktails, chilled Beers, and Zero-Proof Mocktails served alongside hot Tandoor Ka Khazana.
              </p>
            </div>
            <div className="luxury-card">
              <h3>🎂 Celebrations &amp; Group Handis</h3>
              <p style={{ marginTop: 8 }}>
                Host birthday dinners, anniversary toasts, or corporate get-togethers with customizable Half &amp; Full
                Handis, Veg &amp; Non-Veg Tandoori Platters, and Roti Ki Tokari sharing baskets.
              </p>
            </div>
            <div className="luxury-card">
              <h3>📍 Prime Vijapur Road Access</h3>
              <p style={{ marginTop: 8 }}>
                Conveniently situated at Plot No. 3 &amp; 4, Sindhu Vihar, Vijapur Road, Jule Solapur (413004), making
                it effortless for local residents and highway travellers alike.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
