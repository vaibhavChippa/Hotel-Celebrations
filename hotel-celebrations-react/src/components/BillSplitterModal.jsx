import React, { useEffect, useState } from "react";
import { formatINR } from "../data/hotelData";
import { useHotel } from "../context/HotelContext";

export default function BillSplitterModal() {
  const { isSplitterOpen, setIsSplitterOpen, traySubtotal } = useHotel();
  const [billAmt, setBillAmt] = useState(2500);
  const [guests, setGuests] = useState(4);
  const [gstPct, setGstPct] = useState(5);
  const [tipPct, setTipPct] = useState(10);

  useEffect(() => {
    if (isSplitterOpen && traySubtotal > 0) {
      setBillAmt(traySubtotal);
    }
  }, [isSplitterOpen, traySubtotal]);

  const safeBill = Math.max(0, Number(billAmt) || 0);
  const safeGuests = Math.max(1, Number(guests) || 1);
  const gstAmt = safeBill * (Number(gstPct) / 100);
  const tipAmt = safeBill * (Number(tipPct) / 100);
  const grandTotal = safeBill + gstAmt + tipAmt;
  const perPerson = Math.ceil(grandTotal / safeGuests);

  return (
    <div
      className={`modal ${isSplitterOpen ? "open" : ""}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsSplitterOpen(false);
      }}
    >
      <div className="modal-box">
        <button type="button" className="modal-close" onClick={() => setIsSplitterOpen(false)}>
          ✕
        </button>
        <span className="eyebrow">Smart Dining Tool</span>
        <h3 style={{ fontSize: "1.9rem", marginBottom: 8 }}>Group Bill Splitter &amp; Tip Calculator</h3>
        <p style={{ fontSize: 14, marginBottom: 18 }}>
          Easily split your dinner &amp; lounge bill evenly across friends or family—syncs automatically with your
          Table Tray subtotal.
        </p>

        <div className="form-grid">
          <div className="form-group">
            <label htmlFor="splitBillAmt">Total Bill Amount (₹)</label>
            <input
              id="splitBillAmt"
              type="number"
              min="0"
              value={billAmt}
              onChange={(e) => setBillAmt(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="splitGuests">Number of Guests</label>
            <input
              id="splitGuests"
              type="number"
              min="1"
              max="100"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label htmlFor="splitGst">GST % (Optional)</label>
            <select id="splitGst" value={gstPct} onChange={(e) => setGstPct(Number(e.target.value))}>
              <option value={0}>0% (Already included / Estimate)</option>
              <option value={5}>5% (Standard Restaurant GST)</option>
              <option value={18}>18% (Bar / Event Service)</option>
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="splitTip">Service Tip %</label>
            <select id="splitTip" value={tipPct} onChange={(e) => setTipPct(Number(e.target.value))}>
              <option value={0}>0%</option>
              <option value={5}>5%</option>
              <option value={10}>10%</option>
              <option value={15}>15%</option>
            </select>
          </div>
        </div>

        <div
          className="voucher-card"
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            gap: 14,
            alignItems: "center"
          }}
        >
          <div>
            <div style={{ fontSize: 12, color: "var(--text-dim)" }}>
              Grand Total (incl. GST ₹{Math.round(gstAmt)} + Tip ₹{Math.round(tipAmt)})
            </div>
            <strong style={{ fontSize: "1.55rem", color: "var(--text-primary)" }}>
              {formatINR(Math.round(grandTotal))}
            </strong>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: "var(--gold)" }}>
              Per Guest ({safeGuests} {safeGuests === 1 ? "person" : "people"})
            </div>
            <strong style={{ fontSize: "1.85rem", color: "var(--gold)" }}>{formatINR(perPerson)}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}
