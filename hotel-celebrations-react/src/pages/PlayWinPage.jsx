import React, { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { waUrl } from "../data/hotelData";
import { useHotel } from "../context/HotelContext";

const WHEEL_PRIZES = [
  { label: "Free Welcome Mocktail", color: "#15303a" },
  { label: "10% Off Tandoor Platter", color: "#2b2112" },
  { label: "Free Ice Cream Scoop", color: "#15303a" },
  { label: "Free Masala Papad / Raita", color: "#2b2112" },
  { label: "VIP Table Priority", color: "#15303a" },
  { label: "Complimentary Lassi", color: "#2b2112" }
];

const DICE_FACES = ["⚀", "⚁", "⚂", "⚃", "⚄", "⚅"];

export default function PlayWinPage() {
  const { reward, saveReward, showToast } = useHotel();
  const canvasRef = useRef(null);
  const angleRef = useRef(0);
  const spinningRef = useRef(false);
  const rafRef = useRef(null);
  const [diceFace, setDiceFace] = useState("🎲");
  const [isSpinning, setIsSpinning] = useState(false);

  const drawWheel = useCallback((currentAngle) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const cx = canvas.width / 2;
    const cy = canvas.height / 2;
    const r = cx - 8;
    const slice = (Math.PI * 2) / WHEEL_PRIZES.length;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    WHEEL_PRIZES.forEach((p, i) => {
      const start = currentAngle + i * slice;
      const end = start + slice;

      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, start, end);
      ctx.closePath();
      ctx.fillStyle = p.color;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "#D9A441";
      ctx.stroke();

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(start + slice / 2);
      ctx.textAlign = "right";
      ctx.fillStyle = "#FFD28D";
      ctx.font = "600 13px 'Plus Jakarta Sans', sans-serif";
      ctx.fillText(p.label, r - 18, 5);
      ctx.restore();
    });

    ctx.beginPath();
    ctx.arc(cx, cy, 26, 0, Math.PI * 2);
    ctx.fillStyle = "#FFD28D";
    ctx.fill();
    ctx.fillStyle = "#061014";
    ctx.font = "700 11px 'Plus Jakarta Sans', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("SPIN", cx, cy + 4);
  }, []);

  useEffect(() => {
    drawWheel(angleRef.current);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [drawWheel]);

  const handleSpin = () => {
    if (spinningRef.current) return;
    spinningRef.current = true;
    setIsSpinning(true);

    const targetSpins = Math.PI * 2 * (5 + Math.random() * 4);
    const startAngle = angleRef.current;
    const duration = 3400;
    const startTime = performance.now();

    const animate = (now) => {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      angleRef.current = startAngle + targetSpins * ease;
      drawWheel(angleRef.current);

      if (t < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        spinningRef.current = false;
        setIsSpinning(false);
        const slice = (Math.PI * 2) / WHEEL_PRIZES.length;
        const norm = (((-Math.PI / 2 - angleRef.current) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
        const idx = Math.floor(norm / slice);
        const won = WHEEL_PRIZES[idx].label;
        saveReward(won);
        showToast(`You won: ${won}!`);
      }
    };

    rafRef.current = requestAnimationFrame(animate);
  };

  const handleRollDice = () => {
    let ticks = 0;
    const iv = setInterval(() => {
      setDiceFace(DICE_FACES[Math.floor(Math.random() * 6)]);
      ticks += 1;
      if (ticks > 10) {
        clearInterval(iv);
        const roll = Math.floor(Math.random() * 6) + 1;
        setDiceFace(DICE_FACES[roll - 1]);
        const perk =
          roll >= 5
            ? "Free Royal Sundae / Mocktail Upgrade"
            : roll >= 3
              ? "Complimentary Masala Papad & Raita"
              : "Priority Celebration Table";
        saveReward(`Dice Roll ${roll}: ${perk}`);
        showToast(`Rolled a ${roll}! Perk unlocked.`);
      }
    }, 70);
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Celebration Rewards</span>
          <h1>Play &amp; Win Perks</h1>
          <p>
            Spin the Celebration Wheel or roll the Lucky Dice before your visit to unlock an instant dine-in perk code
            for your table.
          </p>
          <div className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> <span style={{ color: "var(--gold)" }}>Play &amp; Win</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="wheel-stage">
            <div className="wheel-box">
              <div className="wheel-pointer" />
              <canvas ref={canvasRef} id="celebrationWheel" width="360" height="360" />
              <button
                type="button"
                className="btn btn-gold"
                style={{ marginTop: 22 }}
                onClick={handleSpin}
                disabled={isSpinning}
              >
                {isSpinning ? "Spinning..." : "🎡 Spin The Celebration Wheel"}
              </button>
            </div>

            <div>
              <span className="eyebrow">Your Active Reward</span>
              <h2 style={{ fontSize: "clamp(1.8rem,3.5vw,2.6rem)", marginBottom: 14 }}>
                Win &amp; Redeem At Your Table
              </h2>
              <p style={{ marginBottom: 18 }}>
                Every spin or dice roll saves a unique <strong>CELEB-XXXX</strong> code directly to your browser and
                automatically attaches it when you send your Table Tray order via WhatsApp.
              </p>

              {!reward ? (
                <p style={{ fontSize: 14, color: "var(--text-dim)" }}>
                  Spin the Celebration Wheel or roll the Lucky Dice to unlock a dine-in perk!
                </p>
              ) : (
                <div className="voucher-card">
                  <span className="spotlight-badge">Unlocked Dine-In Perk</span>
                  <h3 style={{ fontSize: "1.55rem", marginBottom: 6 }}>{reward.prize}</h3>
                  <p style={{ fontSize: "13.5px", color: "var(--text-primary)", marginBottom: 10 }}>
                    Voucher Code:{" "}
                    <strong style={{ color: "var(--gold)", letterSpacing: "0.08em" }}>{reward.code}</strong>
                  </p>
                  <p style={{ fontSize: 12, color: "var(--text-dim)", marginBottom: 14 }}>
                    Show this code on WhatsApp or to Manager Ravikant Kyadas upon arrival (valid on dine-in orders,
                    subject to venue terms).
                  </p>
                  <a
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-whatsapp btn-sm"
                    href={waUrl(
                      `Hello Hotel Celebrations! I unlocked "${reward.prize}" on Play & Win (Code: ${reward.code}). I'd like to claim it on my next visit!`
                    )}
                  >
                    Claim Perk on WhatsApp
                  </a>
                </div>
              )}

              <div className="luxury-card" style={{ marginTop: 24, textAlign: "center" }}>
                <h3 style={{ fontSize: "1.45rem" }}>🎲 Or Roll The Celebration Dice</h3>
                <p style={{ fontSize: "13.5px", marginTop: 6 }}>
                  Roll a 5 or 6 for a Royal Sundae / Mocktail Upgrade!
                </p>
                <div className="dice-display">{diceFace}</div>
                <div>
                  <button type="button" className="btn btn-outline" onClick={handleRollDice}>
                    Roll Lucky Dice
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
