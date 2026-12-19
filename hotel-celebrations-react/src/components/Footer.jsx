import React from "react";
import { Link } from "react-router-dom";
import { HOTEL_DATA, waUrl } from "../data/hotelData";
import { useHotel } from "../context/HotelContext";

export default function Footer() {
  const { setIsSplitterOpen } = useHotel();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <Link to="/" className="brand-lockup" style={{ marginBottom: 14 }}>
              <img className="brand-mark" src="./assets/celebrations-symbol.svg" alt="Hotel Celebrations" />
              <span className="brand-words">
                <span className="brand-title">Hotel Celebrations</span>
                <span className="brand-subtitle">Wine &amp; Dine • Takalikar Group</span>
              </span>
            </Link>
            <p style={{ fontSize: 14, margin: "0 0 12px" }}>
              A venture of <strong>Takalikar Group</strong>, serving Jule Solapur with authentic charcoal tandoor,
              Maharashtrian &amp; Malvani flavours, biryani feasts, and a curated Wine &amp; Cocktail lounge.
            </p>
            <div className="trust-badges">
              <span className="trust-badge">FSSAI: {HOTEL_DATA.brand.fssai}</span>
              <span className="trust-badge">GSTIN: {HOTEL_DATA.brand.gstin}</span>
            </div>
          </div>

          <div className="footer-col">
            <h4>Explore</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About &amp; Credentials</Link></li>
              <li><Link to="/menu">Complete Food Menu</Link></li>
              <li><Link to="/wine-bar">Wine, Spirits &amp; Mocktails</Link></li>
              <li><Link to="/events">Events &amp; Party Planner</Link></li>
              <li><Link to="/play-and-win">Play &amp; Win Rewards</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Guest Concierge</h4>
            <ul className="footer-links">
              <li><Link to="/contact">Contact &amp; Map</Link></li>
              <li>
                <a
                  href="#bill-splitter"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsSplitterOpen(true);
                  }}
                >
                  Split Bill &amp; Tip Calculator
                </a>
              </li>
              <li>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={waUrl("Hello Hotel Celebrations! I want to book a table.")}
                >
                  WhatsApp Table Booking
                </a>
              </li>
              <li>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  href={waUrl("Hello Hotel Celebrations! Please share party booking availability.")}
                >
                  Party &amp; Group Enquiries
                </a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Visit &amp; Reach Us</h4>
            <ul className="footer-links">
              <li>📍 {HOTEL_DATA.brand.address}</li>
              <li>👤 Manager: <strong>{HOTEL_DATA.brand.manager}</strong></li>
              <li>
                📱 <a href="tel:+918698343333">{HOTEL_DATA.brand.phonePrimary}</a> /{" "}
                <a href="tel:+919604302888">{HOTEL_DATA.brand.phoneAlt1}</a>
              </li>
              <li>
                📱 Desk ({HOTEL_DATA.brand.hospitalityPartner}):{" "}
                <a href="tel:+917722033899">{HOTEL_DATA.brand.phoneAlt2}</a>
              </li>
              <li>☎️ Landline: <a href="tel:02172302888">{HOTEL_DATA.brand.landline}</a></li>
              <li>✉️ <a href={`mailto:${HOTEL_DATA.brand.email}`}>{HOTEL_DATA.brand.email}</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} {HOTEL_DATA.brand.legalName} (Hotel Celebrations — Wine &amp; Dine). Proprietor:{" "}
            {HOTEL_DATA.brand.proprietor}.
          </span>
          <span>{HOTEL_DATA.brand.venture} • Solapur, Maharashtra</span>
        </div>
      </div>
    </footer>
  );
}
