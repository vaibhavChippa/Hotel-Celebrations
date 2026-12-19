import React from "react";
import { HashRouter, Route, Routes } from "react-router-dom";
import { HotelProvider } from "./context/HotelContext";
import Preloader from "./components/Preloader";
import Header from "./components/Header";
import Footer from "./components/Footer";
import TrayDrawer from "./components/TrayDrawer";
import BillSplitterModal from "./components/BillSplitterModal";
import LightboxModal from "./components/LightboxModal";
import WhatsAppConcierge from "./components/WhatsAppConcierge";
import ScrollToTop from "./components/ScrollToTop";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import MenuPage from "./pages/MenuPage";
import WineBarPage from "./pages/WineBarPage";
import EventsPage from "./pages/EventsPage";
import PlayWinPage from "./pages/PlayWinPage";
import ContactPage from "./pages/ContactPage";

export default function App() {
  return (
    <HashRouter>
      <HotelProvider>
        <ScrollToTop />
        <Preloader />
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/wine-bar" element={<WineBarPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/play-and-win" element={<PlayWinPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
        <TrayDrawer />
        <BillSplitterModal />
        <LightboxModal />
        <WhatsAppConcierge />
      </HotelProvider>
    </HashRouter>
  );
}
