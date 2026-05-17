"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

export default function Experience() {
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

  const cards = [
    { icon: "🍽️", title: "Makan Bersama", desc: "Hidangan lezat yang paling nikmat dinikmati bersama orang tersayang. Porsi pas, harga bersahabat." },
    { icon: "📸", title: "Spot Foto Estetik", desc: "Setiap sudut Nomojowo dirancang instagrammable. Foto makanan dan ambience yang selalu keren." },
    { icon: "☕", title: "Nongkrong Santai", desc: "Suasana hangat dan nyaman untuk ngobrol berjam-jam. Wi-Fi gratis, stop kontak tersedia." },
    { icon: "🎉", title: "Acara Spesial", desc: "Ulang tahun, gathering, arisan? Kami siap membuat momen kamu jadi lebih berkesan dan meriah." },
  ];

  return (
    <section style={{ position: "relative", padding: "5rem 0", background: "#7A4432", overflow: "hidden" }}>
      <div className="kawung-pattern" style={{ position: "absolute", inset: 0, opacity: 0.18 }} />

      <div ref={ref} style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(2rem)", transition: "all 0.7s ease" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", marginBottom: "1rem" }}>
            <span style={{ height: "1px", width: "2.5rem", background: "rgba(244,235,221,0.3)" }} />
            <span style={{ color: "rgba(244,235,221,0.7)", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase" }}>✦ Lebih dari Sekadar Makan ✦</span>
            <span style={{ height: "1px", width: "2.5rem", background: "rgba(244,235,221,0.3)" }} />
          </div>
          <h2 className="font-serif-display" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 700, color: "#F4EBDD", marginBottom: "1rem", lineHeight: 1.2 }}>
            Tempat Nongkrong<br />
            <em style={{ fontStyle: "italic" }}>yang Selalu Dirindukan</em>
          </h2>
          <p style={{ color: "rgba(244,235,221,0.65)", maxWidth: "32rem", margin: "0 auto", fontWeight: 300 }}>
            NOMOJOWO bukan hanya restoran. Ini adalah ruang untuk kamu, teman-teman, dan momen terbaik dalam hidupmu.
          </p>
        </div>

        {/* Feature cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.25rem", marginBottom: "3rem" }} className="exp-grid">
          {cards.map((card, i) => (
            <div
              key={card.title}
              style={{
                background: "rgba(255,255,255,0.1)",
                backdropFilter: "blur(8px)",
                borderRadius: "1.25rem",
                padding: "1.5rem",
                border: "1px solid rgba(255,255,255,0.1)",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(2rem)",
                transition: `all 0.7s ease ${i * 0.1}s`,
              }}
            >
              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{card.icon}</div>
              <h3 className="font-serif-display" style={{ fontSize: "1.15rem", fontWeight: 700, color: "#F4EBDD", marginBottom: "0.75rem" }}>{card.title}</h3>
              <p style={{ color: "rgba(244,235,221,0.65)", fontSize: "0.875rem", lineHeight: 1.7 }}>{card.desc}</p>
            </div>
          ))}
        </div>

        {/* Bottom image row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: "1rem",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(2rem)",
            transition: "all 0.8s ease 0.4s",
          }}
          className="exp-img-grid"
        >
          {["/images/gallery/gallery-3.png", "/images/gallery/gallery-7.png", "/images/gallery/gallery-8.png"].map((src, i) => (
            <div key={src} style={{ position: "relative", height: "220px", borderRadius: "1rem", overflow: "hidden" }}>
              <Image src={src} alt={`Hangout ${i + 1}`} fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 33vw" />
              <div style={{ position: "absolute", inset: 0, background: "rgba(122,68,50,0.2)" }} />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ textAlign: "center", marginTop: "3rem" }}>
          <a
            href="https://wa.me/6281311556663?text=Halo%20Nomojowo%2C%20saya%20ingin%20reservasi%20meja"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              padding: "1rem 2.5rem",
              background: "#F4EBDD",
              color: "#7A4432",
              fontWeight: 700,
              borderRadius: "9999px",
              fontSize: "0.9rem",
              textDecoration: "none",
              letterSpacing: "0.03em",
              boxShadow: "0 8px 32px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease",
            }}
          >
            Reservasi Sekarang ✦
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .exp-grid { grid-template-columns: 1fr 1fr !important; }
          .exp-img-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .exp-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
