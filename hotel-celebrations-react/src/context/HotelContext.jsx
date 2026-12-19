import React, { createContext, useContext, useEffect, useMemo, useRef, useState } from "react";

const TRAY_KEY = "hc_table_tray_v1";
const REWARD_KEY = "hc_play_reward_v1";

const HotelContext = createContext(null);

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function HotelProvider({ children }) {
  const [tray, setTray] = useState(() => readStorage(TRAY_KEY, []));
  const [reward, setReward] = useState(() => readStorage(REWARD_KEY, null));
  const [isTrayOpen, setIsTrayOpen] = useState(false);
  const [isSplitterOpen, setIsSplitterOpen] = useState(false);
  const [lightbox, setLightbox] = useState(null);
  const [toast, setToast] = useState("");
  const toastTimer = useRef(null);

  useEffect(() => {
    try {
      localStorage.setItem(TRAY_KEY, JSON.stringify(tray));
    } catch {}
  }, [tray]);

  useEffect(() => {
    try {
      if (reward) localStorage.setItem(REWARD_KEY, JSON.stringify(reward));
    } catch {}
  }, [reward]);

  const showToast = (msg) => {
    setToast(msg);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(""), 2600);
  };

  const addToTray = (name, price, tag = "") => {
    const key = `${name}__${tag}`;
    setTray((prev) => {
      const idx = prev.findIndex((i) => i.key === key);
      if (idx >= 0) {
        return prev.map((item, i) => (i === idx ? { ...item, qty: item.qty + 1 } : item));
      }
      return [...prev, { key, name, price: Number(price), tag, qty: 1 }];
    });
    showToast(`Added ${name} to Table Tray`);
  };

  const updateTrayQty = (key, delta) => {
    setTray((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const clearTray = () => setTray([]);

  const saveReward = (prizeTitle) => {
    const code = "CELEB-" + Math.random().toString(36).substring(2, 6).toUpperCase();
    const next = { prize: prizeTitle, code, date: new Date().toLocaleDateString("en-IN") };
    setReward(next);
    return next;
  };

  const trayCount = useMemo(() => tray.reduce((sum, i) => sum + i.qty, 0), [tray]);
  const traySubtotal = useMemo(() => tray.reduce((sum, i) => sum + i.price * i.qty, 0), [tray]);

  const value = {
    tray,
    trayCount,
    traySubtotal,
    addToTray,
    updateTrayQty,
    clearTray,
    reward,
    saveReward,
    isTrayOpen,
    setIsTrayOpen,
    isSplitterOpen,
    setIsSplitterOpen,
    lightbox,
    openLightbox: (src, caption = "") => setLightbox({ src, caption }),
    closeLightbox: () => setLightbox(null),
    showToast
  };

  return (
    <HotelContext.Provider value={value}>
      {children}
      <div className={`toast ${toast ? "show" : ""}`}>{toast}</div>
    </HotelContext.Provider>
  );
}

export function useHotel() {
  const ctx = useContext(HotelContext);
  if (!ctx) throw new Error("useHotel must be used inside HotelProvider");
  return ctx;
}
