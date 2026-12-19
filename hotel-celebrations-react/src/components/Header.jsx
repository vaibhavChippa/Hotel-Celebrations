import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { HOTEL_DATA, waUrl } from "../data/hotelData";
import { useHotel } from "../context/HotelContext";

const NAV_ITEMS = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/menu", label: "Food Menu" },
  { to: "/wine-bar", label: "Wine & Bar" },
  { to: "/events", label: "Events & Parties" },
  { to: "/play-and-win", label: "Play & Win", isPlay: true },
  { to: "/contact", label: "Contact" }
];

export default function Header() {
  const { trayCount, setIsTrayOpen } = useHotel();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <div className="top-strip">
        <div className="container top-strip-inner">
          <div className="top-strip-items">
            <span className="status-pill">
              <span className="dot" /> Open Daily • Lunch &amp; Dinner
            </span>
            <a
              className="top-strip-desktop"
              href={`https://www.google.com/maps/search/?api=1&query=${HOTEL_DATA.brand.mapQuery}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              📍 {HOTEL_DATA.brand.shortAddress}
            </a>
          </div>
          <div className="top-strip-items">
            <a href="tel:+918698343333">📞 {HOTEL_DATA.brand.phonePrimary}</a>
            <a className="top-strip-desktop" href="tel:02172302888">☎️ {HOTEL_DATA.brand.landline}</a>
            <a className="top-strip-desktop" href={`mailto:${HOTEL_DATA.brand.email}`}>✉️ {HOTEL_DATA.brand.email}</a>
          </div>
        </div>
      </div>

      <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
        <div className="container header-inner">
          <Link to="/" className="brand-lockup" aria-label="Hotel Celebrations Home">
            <img className="brand-mark" src="./assets/celebrations-symbol.svg" alt="Hotel Celebrations Logo" />
            <span className="brand-words">
              <span className="brand-title">Celebrations</span>
              <span className="brand-subtitle">Wine &amp; Dine • Solapur</span>
            </span>
          </Link>

          <ul className={`nav-links ${mobileOpen ? "open" : ""}`} id="primary-nav">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    [item.isPlay ? "nav-play-pill" : "", isActive ? "active" : ""].filter(Boolean).join(" ")
                  }
                >
                  {item.label}
                  {item.isPlay && <span className="badge-new">WIN</span>}
                </NavLink>
              </li>
            ))}
            <li className="mobile-nav-cta">
              <a
                className="btn btn-whatsapp btn-sm"
                style={{ width: "100%" }}
                target="_blank"
                rel="noopener noreferrer"
                href={waUrl("Hello Hotel Celebrations! I would like to reserve a table / enquire.")}
              >
                💬 Book Table on WhatsApp
              </a>
            </li>
          </ul>

          <div className="header-actions">
            <button
              type="button"
              className="tray-btn"
              onClick={() => setIsTrayOpen(true)}
              aria-label="Open Table Tray"
            >
              <span aria-hidden="true">🍽️</span>
              <span className="tray-label">Tray</span>
              <span className="tray-count">{trayCount}</span>
            </button>
            <a
              className="btn btn-whatsapp btn-sm header-wa-btn"
              target="_blank"
              rel="noopener noreferrer"
              href={waUrl("Hello Hotel Celebrations! I would like to reserve a table / enquire.")}
            >
              WhatsApp
            </a>
            <button
              type="button"
              className="menu-toggle"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
              aria-controls="primary-nav"
            >
              {mobileOpen ? "✕" : "☰"}
            </button>
          </div>
        </div>
      </header>
      {mobileOpen && (
        <div
          className="nav-backdrop"
          aria-hidden="true"
          onClick={() => setMobileOpen(false)}
        />
      )}
    </>
  );
}
