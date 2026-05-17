"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export default function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="story" style={{ position: "relative", padding: "5rem 0", background: "#3B2A24", overflow: "hidden" }}>
      <div className="kawung-pattern" style={{ position: "absolute", inset: 0, opacity: 0.25 }} />

      <div ref={ref} style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 1.5rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center", position: "relative", zIndex: 1 }} className="story-grid">
        {/* Image side */}
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-3rem)", transition: "all 0.9s ease", position: "relative" }}>
          <div style={{ position: "relative", height: "480px", borderRadius: "1rem", overflow: "hidden" }}>
            <Image
              src="/images/gallery/gallery-6.png"
              alt="Suasana Nomojowo"
              fill
              style={{ objectFit: "cover" }}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(59,42,36,0.6), transparent)" }} />
          </div>
          {/* Floating stat card */}
          <div style={{ position: "absolute", bottom: "-1.5rem", right: "-1.5rem", background: "#7A4432", color: "#F4EBDD", borderRadius: "0.875rem", padding: "1.25rem 1.5rem", boxShadow: "0 8px 32px rgba(0,0,0,0.3)" }}>
            <p className="font-serif-display" style={{ fontSize: "2.25rem", fontWeight: 700 }}>5+</p>
            <p style={{ fontSize: "0.8rem", color: "rgba(244,235,221,0.8)", marginTop: "0.25rem" }}>Cabang di Yogyakarta</p>
          </div>
          {/* Gold corner */}
          <div style={{ position: "absolute", top: "-1rem", left: "-1rem", width: "5rem", height: "5rem", borderLeft: "2px solid rgba(181,139,85,0.4)", borderTop: "2px solid rgba(181,139,85,0.4)", borderRadius: "0.5rem 0 0 0" }} />
        </div>

        {/* Text side */}
        <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(3rem)", transition: "all 0.9s ease 0.2s" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.5rem" }}>
            <span style={{ height: "1px", width: "2.5rem", background: "rgba(181,139,85,0.5)" }} />
            <span style={{ color: "#B58B55", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase" }}>Tentang Kami</span>
          </div>

          <h2 className="font-serif-display" style={{ fontSize: "clamp(2rem, 4vw, 3rem)", fontWeight: 700, color: "#F4EBDD", lineHeight: 1.2, marginBottom: "1.5rem" }}>
            Kehangatan Jawa{" "}
            <span className="text-gradient-gold">di Setiap Suapan</span>
          </h2>

          <p style={{ color: "rgba(233,216,197,0.7)", lineHeight: 1.8, marginBottom: "1.25rem", fontWeight: 300, fontSize: "0.95rem" }}>
            NOMOJOWO lahir dari cinta mendalam terhadap warisan kuliner Jawa — bumbu-bumbu yang diwariskan turun-temurun, kehangatan yang tak ternilai, dan kebersamaan yang selalu hadir di setiap meja makan.
          </p>
          <p style={{ color: "rgba(233,216,197,0.7)", lineHeight: 1.8, marginBottom: "2rem", fontWeight: 300, fontSize: "0.95rem" }}>
            Kami hadir sebagai ruang di mana generasi muda dapat merasakan cita rasa autentik Jawa dalam suasana yang modern, nyaman, dan Instagrammable — bukan sekadar restoran, ini tempat berkumpul dan menciptakan kenangan.
          </p>

          {/* Values grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }}>
            {[
              { icon: "🌿", label: "Bahan Lokal Terpilih" },
              { icon: "🔥", label: "Masak dengan Cinta" },
              { icon: "🤝", label: "Hangat & Ramah" },
              { icon: "📸", label: "Instagrammable Spot" },
            ].map((v) => (
              <div key={v.label} style={{ display: "flex", alignItems: "center", gap: "0.75rem", padding: "0.75rem", borderRadius: "0.75rem", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(181,139,85,0.12)" }}>
                <span style={{ fontSize: "1.25rem" }}>{v.icon}</span>
                <span style={{ color: "rgba(233,216,197,0.8)", fontSize: "0.8rem", fontWeight: 500 }}>{v.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .story-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
