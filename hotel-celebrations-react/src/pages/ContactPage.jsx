import React, { useState } from "react";
import { Link } from "react-router-dom";
import { HOTEL_DATA, waUrl } from "../data/hotelData";
import { useHotel } from "../context/HotelContext";

export default function ContactPage() {
  const { showToast } = useHotel();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    subject: "Table Reservation",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const msg = [
      "Hello *Hotel Celebrations — Wine & Dine*!",
      `• Name: ${form.name}`,
      `• Phone: ${form.phone}`,
      `• Topic: ${form.subject}`,
      `• Message: ${form.message}`
    ].join("\n");
    window.open(waUrl(msg), "_blank", "noopener,noreferrer");
    showToast("Redirecting to Hotel Celebrations WhatsApp...");
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">We Are Happy To Host You</span>
          <h1>Contact &amp; Directions</h1>
          <p>
            Reach Manager Ravikant M. Kyadas, book a group table, or get instant Google Maps directions to Jule
            Solapur.
          </p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span style={{ color: "var(--gold)" }}>Contact</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="grid-3" style={{ marginBottom: 44 }}>
            <article className="luxury-card">
              <div className="card-icon">📍</div>
              <h3>Location Address</h3>
              <p style={{ marginBottom: 14 }}>{HOTEL_DATA.brand.address}</p>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
                href={`https://www.google.com/maps/search/?api=1&query=${HOTEL_DATA.brand.mapQuery}`}
              >
                Open Google Maps →
              </a>
            </article>

            <article className="luxury-card">
              <div className="card-icon">📞</div>
              <h3>Management &amp; Desk</h3>
              <p style={{ marginBottom: 8 }}>
                <strong>Manager:</strong> {HOTEL_DATA.brand.manager}
              </p>
              <p style={{ marginBottom: 4 }}>
                📱 <a href="tel:+918698343333" style={{ color: "var(--gold)" }}>{HOTEL_DATA.brand.phonePrimary}</a>
              </p>
              <p style={{ marginBottom: 4 }}>
                📱 <a href="tel:+919604302888">{HOTEL_DATA.brand.phoneAlt1}</a>
              </p>
              <p style={{ marginBottom: 4 }}>
                📱 {HOTEL_DATA.brand.hospitalityPartner}: <a href="tel:+917722033899">{HOTEL_DATA.brand.phoneAlt2}</a>
              </p>
              <p>
                ☎️ Landline: <a href="tel:02172302888">{HOTEL_DATA.brand.landline}</a>
              </p>
            </article>

            <article className="luxury-card">
              <div className="card-icon">✉️</div>
              <h3>Email &amp; WhatsApp</h3>
              <p style={{ marginBottom: 10 }}>Send catering requests, bulk party bookings, or feedback anytime:</p>
              <p style={{ marginBottom: 14 }}>
                <a href={`mailto:${HOTEL_DATA.brand.email}`} style={{ color: "var(--gold)", fontWeight: 600 }}>
                  {HOTEL_DATA.brand.email}
                </a>
              </p>
              <a
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp btn-sm"
                href={waUrl("Hello Hotel Celebrations! I have an enquiry.")}
              >
                💬 Chat on WhatsApp
              </a>
            </article>
          </div>

          <div className="split-grid" style={{ alignItems: "stretch" }}>
            <form className="form-card" onSubmit={handleSubmit}>
              <span className="eyebrow">Quick Message</span>
              <h3 style={{ fontSize: "1.85rem", marginBottom: 16 }}>Send Enquiry via WhatsApp</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label htmlFor="cName">Your Name</label>
                  <input
                    id="cName"
                    type="text"
                    required
                    placeholder="Full Name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cPhone">Phone Number</label>
                  <input
                    id="cPhone"
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div className="form-group full">
                  <label htmlFor="cSubject">Enquiry Topic</label>
                  <select
                    id="cSubject"
                    value={form.subject}
                    onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  >
                    <option value="Table Reservation">Table Reservation</option>
                    <option value="Birthday / Party Celebration">Birthday / Party Celebration</option>
                    <option value="Takeaway / Pre-Order">Takeaway / Pre-Order</option>
                    <option value="Corporate Dining">Corporate Dining</option>
                    <option value="Feedback">Feedback</option>
                  </select>
                </div>
                <div className="form-group full">
                  <label htmlFor="cMsg">Message</label>
                  <textarea
                    id="cMsg"
                    rows="4"
                    required
                    placeholder="How can our team assist you?"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                  />
                </div>
              </div>
              <button type="submit" className="btn btn-whatsapp" style={{ width: "100%", marginTop: 18 }}>
                💬 Send Message on WhatsApp
              </button>
            </form>

            <div className="frame-box" style={{ minHeight: 420, display: "flex", flexDirection: "column" }}>
              <iframe
                title="Hotel Celebrations Location Map — Jule Solapur"
                src="https://maps.google.com/maps?q=Sindhu%20Vihar%20Vijapur%20Road%20Jule%20Solapur%20413004&t=&z=15&ie=UTF8&iwloc=&output=embed"
                style={{ border: 0, width: "100%", flex: 1, minHeight: 360 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div
                style={{
                  padding: "14px 18px",
                  background: "var(--bg-card)",
                  borderTop: "1px solid var(--border-subtle)",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: 10
                }}
              >
                <span style={{ fontSize: 13, color: "var(--text-primary)" }}>
                  Sindhu Vihar, Vijapur Road, Jule Solapur
                </span>
                <a
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-gold btn-sm"
                  href={`https://www.google.com/maps/search/?api=1&query=${HOTEL_DATA.brand.mapQuery}`}
                >
                  Get Directions
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
