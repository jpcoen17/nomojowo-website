"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";

const menuPages = Array.from({ length: 10 }, (_, i) => ({
  id: i + 1,
  src: `/images/menu/menu-${i + 1}.png`,
  label: `Menu ${i + 1}`,
}));

const specialMenu = { id: 11, src: "/images/menu/special-menu.png", label: "Special Menu" };

export default function MenuSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [showSpecial, setShowSpecial] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const flip = (cb: () => void) => {
    if (isFlipping) return;
    setIsFlipping(true);
    setFlipped(true);
    setTimeout(() => {
      cb();
      setFlipped(false);
      setTimeout(() => setIsFlipping(false), 350);
    }, 350);
  };

  const goNext = () => {
    if (currentIndex < menuPages.length - 1) flip(() => setCurrentIndex((p) => p + 1));
  };
  const goPrev = () => {
    if (currentIndex > 0) flip(() => setCurrentIndex((p) => p - 1));
  };
  const goTo = (i: number) => {
    if (i !== currentIndex) flip(() => setCurrentIndex(i));
  };

  const currentMenu = showSpecial ? specialMenu : menuPages[currentIndex];

  return (
    <section id="menu" style={{ position: "relative", padding: "5rem 0", background: "#F4EBDD", overflow: "hidden" }}>
      <div className="kawung-pattern" style={{ position: "absolute", inset: 0, opacity: 0.15 }} />

      <div ref={ref} style={{ maxWidth: "72rem", margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(2rem)", transition: "all 0.7s ease" }}>
          <div className="section-divider" style={{ marginBottom: "1rem" }}>
            <span style={{ color: "#7A4432", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 600 }}>✦ Pilihan Kami ✦</span>
          </div>
          <h2 className="font-serif-display" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 700, color: "#3B2A24", marginBottom: "1rem" }}>
            Menu <em style={{ color: "#7A4432", fontStyle: "italic" }}>Nomojowo</em>
          </h2>
          <p style={{ color: "rgba(59,42,36,0.6)", maxWidth: "32rem", margin: "0 auto", fontWeight: 300 }}>
            Dari comfort food Jawa hingga fusion kreatif — setiap hidangan dibuat dengan cinta dan bahan pilihan terbaik.
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", justifyContent: "center", gap: "1rem", marginBottom: "2.5rem" }}>
          <button
            onClick={() => { setShowSpecial(false); setCurrentIndex(0); }}
            style={{
              padding: "0.625rem 1.5rem",
              borderRadius: "9999px",
              fontSize: "0.85rem",
              fontWeight: 600,
              border: "none",
              cursor: "pointer",
              transition: "all 0.3s",
              background: !showSpecial ? "#7A4432" : "#E9D8C5",
              color: !showSpecial ? "#F4EBDD" : "rgba(59,42,36,0.6)",
              boxShadow: !showSpecial ? "0 4px 20px rgba(122,68,50,0.35)" : "none",
            }}
          >
            Menu 1–10
          </button>
          <button
            onClick={() => setShowSpecial(true)}
            style={{
              padding: "0.625rem 1.5rem",
              borderRadius: "9999px",
              fontSize: "0.85rem",
              fontWeight: 600,
              border: "none",
              cursor: "pointer",
              transition: "all 0.3s",
              background: showSpecial ? "#7A4432" : "#E9D8C5",
              color: showSpecial ? "#F4EBDD" : "rgba(59,42,36,0.6)",
              boxShadow: showSpecial ? "0 4px 20px rgba(122,68,50,0.35)" : "none",
            }}
          >
            ✨ Special Menu
          </button>
        </div>

        {/* Flip Card */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem" }}>
          <div
            className="menu-card-container"
            style={{ width: "100%", maxWidth: "360px", height: "640px", position: "relative" }}
          >
            <div className={`menu-card-inner ${flipped ? "flipped" : ""}`}>
              {/* Front */}
              <div className="menu-card-front" style={{ background: "#fff", boxShadow: "0 8px 40px rgba(0,0,0,0.15)", border: "1px solid rgba(181,139,85,0.2)" }}>
                <Image
                  src={currentMenu.src}
                  alt={currentMenu.label}
                  fill
                  style={{ objectFit: "contain" }}
                  sizes="360px"
                />
              </div>
              {/* Back */}
              <div className="menu-card-back" style={{ background: "#3B2A24", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
                <span style={{ fontSize: "4rem", marginBottom: "1rem" }}>🍜</span>
                <p className="font-serif-display" style={{ color: "#B58B55", fontSize: "1.75rem" }}>Nomojowo</p>
                <p style={{ color: "rgba(233,216,197,0.5)", fontSize: "0.8rem", marginTop: "0.5rem" }}>Modern Javanese Dining</p>
              </div>
            </div>
          </div>

          {/* Page info */}
          {!showSpecial && (
            <p style={{ color: "rgba(59,42,36,0.5)", fontSize: "0.85rem" }}>
              Halaman <strong style={{ color: "#7A4432" }}>{currentIndex + 1}</strong> dari <strong>{menuPages.length}</strong>
            </p>
          )}

          {/* Nav buttons */}
          {!showSpecial && (
            <div style={{ display: "flex", gap: "1rem" }}>
              <button
                onClick={goPrev}
                disabled={currentIndex === 0 || isFlipping}
                style={{
                  padding: "0.75rem 1.5rem",
                  borderRadius: "9999px",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  border: "none",
                  cursor: currentIndex === 0 ? "not-allowed" : "pointer",
                  transition: "all 0.3s",
                  background: currentIndex === 0 ? "rgba(233,216,197,0.6)" : "#3B2A24",
                  color: currentIndex === 0 ? "rgba(59,42,36,0.3)" : "#F4EBDD",
                }}
              >
                ← Sebelumnya
              </button>
              <button
                onClick={goNext}
                disabled={currentIndex === menuPages.length - 1 || isFlipping}
                style={{
                  padding: "0.75rem 1.5rem",
                  borderRadius: "9999px",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  border: "none",
                  cursor: currentIndex === menuPages.length - 1 ? "not-allowed" : "pointer",
                  transition: "all 0.3s",
                  background: currentIndex === menuPages.length - 1 ? "rgba(233,216,197,0.6)" : "#7A4432",
                  color: currentIndex === menuPages.length - 1 ? "rgba(59,42,36,0.3)" : "#F4EBDD",
                  boxShadow: currentIndex === menuPages.length - 1 ? "none" : "0 4px 16px rgba(122,68,50,0.3)",
                }}
              >
                Selanjutnya →
              </button>
            </div>
          )}

          {/* Page number dots */}
          {!showSpecial && (
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "0.4rem", maxWidth: "22rem" }}>
              {menuPages.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  style={{
                    width: "2rem",
                    height: "2rem",
                    borderRadius: "50%",
                    border: "none",
                    cursor: "pointer",
                    fontWeight: 600,
                    fontSize: "0.75rem",
                    transition: "all 0.2s",
                    background: i === currentIndex ? "#7A4432" : "#E9D8C5",
                    color: i === currentIndex ? "#F4EBDD" : "rgba(59,42,36,0.5)",
                    boxShadow: i === currentIndex ? "0 2px 10px rgba(122,68,50,0.4)" : "none",
                  }}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Order CTA */}
        <div style={{ marginTop: "3.5rem", textAlign: "center" }}>
          <p style={{ color: "rgba(59,42,36,0.55)", marginBottom: "1.25rem", fontSize: "0.9rem" }}>
            Siap memesan? Hubungi kami langsung via WhatsApp
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
            <a href="https://wa.me/6281311556663" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "1rem 2rem", background: "#6F7A52", color: "#F4EBDD", fontWeight: 600, borderRadius: "9999px", fontSize: "0.875rem", textDecoration: "none", boxShadow: "0 4px 16px rgba(111,122,82,0.3)" }}>
              📱 Order via WhatsApp (Prioritas)
            </a>
            <a href="https://wa.me/6282220001151" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "1rem 2rem", border: "1.5px solid #7A4432", color: "#7A4432", fontWeight: 600, borderRadius: "9999px", fontSize: "0.875rem", textDecoration: "none", background: "transparent" }}>
              📞 Reservasi & Pesanan Box
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
