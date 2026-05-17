"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const navLinks = [
  { label: "Beranda", href: "#hero" },
  { label: "Tentang Kami", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Galeri", href: "#gallery" },
  { label: "Meeting Room", href: "#meeting" },
  { label: "Lokasi", href: "#location" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (href: string) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        background: scrolled ? "rgba(30,20,16,0.94)" : "transparent",
        backdropFilter: scrolled ? "blur(20px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(181,139,85,0.15)" : "none",
        transition: "all 0.4s ease",
        padding: scrolled ? "0.75rem 0" : "1.25rem 0",
      }}
    >
      <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 1.5rem", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <button onClick={() => scrollTo("#hero")} style={{ display: "flex", alignItems: "center", gap: "0.75rem", background: "none", border: "none", cursor: "pointer" }}>
          <div style={{ position: "relative", width: "2.5rem", height: "2.5rem", borderRadius: "50%", overflow: "hidden", border: "2px solid rgba(181,139,85,0.4)", flexShrink: 0 }}>
            <Image src="/images/logo.jpg" alt="Nomojowo" fill style={{ objectFit: "cover" }} sizes="40px" />
          </div>
          <span className="text-gradient-gold font-serif-display" style={{ fontSize: "1.2rem", fontWeight: 700, letterSpacing: "0.05em" }}>
            NOMOJOWO
          </span>
        </button>

        {/* Desktop */}
        <div style={{ display: "flex", alignItems: "center", gap: "1.75rem" }} className="hidden-mobile">
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(233,216,197,0.8)", fontSize: "0.85rem", fontWeight: 500, letterSpacing: "0.03em", transition: "color 0.2s" }}
              onMouseOver={(e) => (e.currentTarget.style.color = "#B58B55")}
              onMouseOut={(e) => (e.currentTarget.style.color = "rgba(233,216,197,0.8)")}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("#location")}
            style={{ padding: "0.5rem 1.25rem", background: "#7A4432", color: "#F4EBDD", fontSize: "0.8rem", fontWeight: 600, borderRadius: "9999px", border: "none", cursor: "pointer", transition: "background 0.2s" }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#6a3a2a")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#7A4432")}
          >
            Reservasi
          </button>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="show-mobile"
          style={{ background: "none", border: "none", cursor: "pointer", color: "#E9D8C5", padding: "0.5rem" }}
        >
          <div style={{ width: "22px", display: "flex", flexDirection: "column", gap: "5px" }}>
            <span style={{ height: "2px", background: "#E9D8C5", borderRadius: "2px", width: open ? "80%" : "100%", transition: "all 0.3s", transformOrigin: "left", transform: open ? "rotate(45deg) translate(3px, -1px)" : "none" }} />
            <span style={{ height: "2px", background: "#E9D8C5", borderRadius: "2px", opacity: open ? 0 : 1, transition: "all 0.3s" }} />
            <span style={{ height: "2px", background: "#E9D8C5", borderRadius: "2px", width: open ? "80%" : "100%", transition: "all 0.3s", transformOrigin: "left", transform: open ? "rotate(-45deg) translate(3px, 1px)" : "none" }} />
          </div>
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div style={{ background: "rgba(30,20,16,0.97)", padding: "1.5rem", borderTop: "1px solid rgba(181,139,85,0.1)", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
          {navLinks.map((link) => (
            <button
              key={link.href}
              onClick={() => scrollTo(link.href)}
              style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(233,216,197,0.75)", textAlign: "left", padding: "0.75rem 0", fontSize: "1rem", fontWeight: 500, borderBottom: "1px solid rgba(255,255,255,0.05)" }}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => scrollTo("#location")}
            style={{ marginTop: "0.5rem", padding: "0.875rem", background: "#7A4432", color: "#F4EBDD", fontWeight: 600, borderRadius: "9999px", border: "none", cursor: "pointer", fontSize: "0.9rem" }}
          >
            Reservasi Sekarang
          </button>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) { .hidden-mobile { display: none !important; } }
        @media (min-width: 769px) { .show-mobile { display: none !important; } }
      `}</style>
    </nav>
  );
}
