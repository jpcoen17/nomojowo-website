"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const heroImages = [
  "/images/gallery/gallery-1.png",
  "/images/gallery/gallery-2.png",
  "/images/gallery/gallery-3.png",
  "/images/gallery/gallery-4.png",
  "/images/gallery/gallery-5.png",
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % heroImages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      style={{
        position: "relative",
        width: "100%",
        height: "100vh",
        minHeight: "600px",
        overflow: "hidden",
      }}
    >
      {/* Background slideshow */}
      {heroImages.map((src, i) => (
        <div
          key={src}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            opacity: i === current ? 1 : 0,
            transition: "opacity 1.5s ease",
          }}
        >
          <Image
            src={src}
            alt={`Nomojowo suasana ${i + 1}`}
            fill
            style={{ objectFit: "cover" }}
            priority={i === 0}
            sizes="100vw"
          />
        </div>
      ))}

      {/* Overlays */}
      <div className="warm-overlay" style={{ position: "absolute", inset: 0 }} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(to right, rgba(30,20,16,0.55), transparent)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          height: "100%",
          textAlign: "center",
          padding: "0 1rem",
        }}
      >
        {/* Ornament */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            marginBottom: "1.5rem",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(2rem)",
            transition: "all 1s ease",
          }}
        >
          <span style={{ height: "1px", width: "4rem", background: "linear-gradient(to right, transparent, rgba(181,139,85,0.6))" }} />
          <span style={{ color: "rgba(181,139,85,0.9)", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Warmth of Java
          </span>
          <span style={{ height: "1px", width: "4rem", background: "linear-gradient(to left, transparent, rgba(181,139,85,0.6))" }} />
        </div>

        {/* Headline */}
        <h1
          className="font-serif-display"
          style={{
            fontSize: "clamp(2.2rem, 7vw, 5rem)",
            fontWeight: 700,
            color: "#F4EBDD",
            lineHeight: 1.15,
            marginBottom: "1rem",
            textShadow: "0 4px 24px rgba(0,0,0,0.5)",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(2rem)",
            transition: "all 1s ease 0.2s",
          }}
        >
          Rasa, Cerita,
          <br />
          <span className="text-gradient-gold">dan Hangatnya</span>
          <br />
          Kebersamaan.
        </h1>

        {/* Subtitle */}
        <p
          style={{
            color: "rgba(233,216,197,0.85)",
            fontSize: "1rem",
            maxWidth: "36rem",
            marginBottom: "2.5rem",
            fontWeight: 300,
            lineHeight: 1.7,
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(2rem)",
            transition: "all 1s ease 0.4s",
          }}
        >
          Modern comfort food with Javanese soul — tempat makan, berkumpul, dan menciptakan kenangan.
        </p>

        {/* CTA Buttons */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            justifyContent: "center",
            opacity: loaded ? 1 : 0,
            transform: loaded ? "translateY(0)" : "translateY(2rem)",
            transition: "all 1s ease 0.6s",
          }}
        >
          <button
            onClick={() => scrollTo("#menu")}
            style={{
              padding: "1rem 2rem",
              background: "#7A4432",
              color: "#F4EBDD",
              fontWeight: 600,
              borderRadius: "9999px",
              fontSize: "0.875rem",
              letterSpacing: "0.05em",
              border: "none",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
            onMouseOver={(e) => (e.currentTarget.style.background = "#6a3a2a")}
            onMouseOut={(e) => (e.currentTarget.style.background = "#7A4432")}
          >
            Explore Menu
          </button>
          <button
            onClick={() => scrollTo("#location")}
            style={{
              padding: "1rem 2rem",
              background: "transparent",
              color: "#B58B55",
              fontWeight: 600,
              borderRadius: "9999px",
              fontSize: "0.875rem",
              letterSpacing: "0.05em",
              border: "1.5px solid rgba(181,139,85,0.6)",
              cursor: "pointer",
              transition: "all 0.3s ease",
            }}
          >
            Reservasi Meja
          </button>
          <a
            href="https://wa.me/6281311556663"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "1rem 2rem",
              background: "rgba(255,255,255,0.12)",
              color: "#F4EBDD",
              fontWeight: 600,
              borderRadius: "9999px",
              fontSize: "0.875rem",
              letterSpacing: "0.05em",
              border: "1px solid rgba(255,255,255,0.15)",
              cursor: "pointer",
              textDecoration: "none",
              backdropFilter: "blur(8px)",
              display: "inline-block",
            }}
          >
            Order Online
          </a>
        </div>

        {/* Dot indicators */}
        <div
          style={{
            position: "absolute",
            bottom: "2rem",
            display: "flex",
            gap: "0.5rem",
          }}
        >
          {heroImages.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                height: "8px",
                width: i === current ? "2rem" : "8px",
                borderRadius: "9999px",
                background: i === current ? "#B58B55" : "rgba(255,255,255,0.4)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s ease",
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: "absolute",
          bottom: "2rem",
          right: "2rem",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: "0.5rem",
          color: "rgba(255,255,255,0.35)",
        }}
      >
        <span style={{ fontSize: "0.6rem", letterSpacing: "0.2em", writingMode: "vertical-rl" as const }}>SCROLL</span>
        <div style={{ width: "1px", height: "3rem", background: "linear-gradient(to bottom, rgba(255,255,255,0.35), transparent)" }} />
      </div>
    </section>
  );
}
