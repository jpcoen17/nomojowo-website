"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const meetingImages = [
  { src: "/images/meeting/meeting-1.jpg", label: "Ruang Meeting Premium" },
  { src: "/images/meeting/meeting-2.jpg", label: "Setup Profesional" },
  { src: "/images/meeting/meeting-3.jpg", label: "Suasana Nyaman" },
  { src: "/images/meeting/meeting-4.jpg", label: "Fasilitas Lengkap" },
  { src: "/images/meeting/meeting-package.jpg", label: "Paket Meeting" },
];

export default function MeetingRoom() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [activeImg, setActiveImg] = useState(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const features = [
    { icon: "🏢", title: "Ruang Private & Semi-Private", desc: "Pilihan ruang sesuai kebutuhan rapat tim atau presentasi klien Anda." },
    { icon: "📡", title: "Fasilitas Lengkap", desc: "WiFi cepat, proyektor, whiteboard, dan sound system tersedia." },
    { icon: "🍱", title: "Paket Katering Eksklusif", desc: "Meeting makin produktif dengan menu catering Nomojowo pilihan terbaik." },
    { icon: "⏰", title: "Fleksibel & Terjangkau", desc: "Sewa per jam atau paket full day dengan harga bersahabat." },
  ];

  return (
    <section id="meeting" style={{ position: "relative", padding: "5rem 0", background: "#F4EBDD", overflow: "hidden" }}>
      <div className="kawung-pattern" style={{ position: "absolute", inset: 0, opacity: 0.1 }} />

      <div ref={ref} style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(2rem)", transition: "all 0.7s ease" }}>
          <div className="section-divider" style={{ marginBottom: "1rem" }}>
            <span style={{ color: "#7A4432", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 600 }}>✦ Ruang Bisnis ✦</span>
          </div>
          <h2 className="font-serif-display" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 700, color: "#3B2A24", marginBottom: "1rem" }}>
            Meeting Room <em style={{ color: "#7A4432" }}>Package</em>
          </h2>
          <p style={{ color: "rgba(59,42,36,0.6)", maxWidth: "36rem", margin: "0 auto", fontWeight: 300 }}>
            Produktif dalam suasana hangat. Ruang meeting kami dirancang untuk mendukung kreativitas dan kolaborasi tim Anda.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "center" }} className="meeting-grid">
          {/* Image Viewer */}
          <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(-3rem)", transition: "all 0.9s ease" }}>
            <div style={{ position: "relative", height: "360px", borderRadius: "1.25rem", overflow: "hidden", marginBottom: "0.75rem", boxShadow: "0 12px 40px rgba(0,0,0,0.15)" }}>
              <Image
                src={meetingImages[activeImg].src}
                alt={meetingImages[activeImg].label}
                fill
                style={{ objectFit: "cover", transition: "all 0.5s ease" }}
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div style={{ position: "absolute", inset: 0, background: "linear-gradient(to top, rgba(59,42,36,0.5), transparent)" }} />
              <div style={{ position: "absolute", bottom: "1rem", left: "1rem" }}>
                <span style={{ background: "#7A4432", color: "#F4EBDD", fontSize: "0.75rem", padding: "0.25rem 0.75rem", borderRadius: "9999px", fontWeight: 600 }}>
                  {meetingImages[activeImg].label}
                </span>
              </div>
            </div>
            {/* Thumbnails */}
            <div style={{ display: "flex", gap: "0.5rem" }}>
              {meetingImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  style={{
                    flex: 1,
                    position: "relative",
                    height: "60px",
                    borderRadius: "0.5rem",
                    overflow: "hidden",
                    border: "none",
                    cursor: "pointer",
                    padding: 0,
                    opacity: i === activeImg ? 1 : 0.55,
                    outline: i === activeImg ? "2.5px solid #7A4432" : "none",
                    outlineOffset: "2px",
                    transform: i === activeImg ? "scale(1.05)" : "scale(1)",
                    transition: "all 0.25s ease",
                  }}
                >
                  <Image src={img.src} alt={img.label} fill style={{ objectFit: "cover" }} sizes="80px" />
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div style={{ opacity: visible ? 1 : 0, transform: visible ? "translateX(0)" : "translateX(3rem)", transition: "all 0.9s ease 0.2s" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem", marginBottom: "2rem" }}>
              {features.map((f) => (
                <div key={f.title} style={{ display: "flex", gap: "1rem", padding: "1rem", borderRadius: "1rem", background: "rgba(233,216,197,0.5)", border: "1px solid rgba(181,139,85,0.12)" }}>
                  <span style={{ fontSize: "1.5rem", flexShrink: 0 }}>{f.icon}</span>
                  <div>
                    <h4 style={{ fontWeight: 600, color: "#3B2A24", marginBottom: "0.25rem", fontSize: "0.95rem" }}>{f.title}</h4>
                    <p style={{ color: "rgba(59,42,36,0.6)", fontSize: "0.82rem", lineHeight: 1.6 }}>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem" }}>
              <a
                href="https://wa.me/6281311556663?text=Halo%20Nomojowo%2C%20saya%20ingin%20booking%20Meeting%20Room"
                target="_blank"
                rel="noopener noreferrer"
                style={{ flex: 1, textAlign: "center", padding: "0.875rem 1.5rem", background: "#7A4432", color: "#F4EBDD", fontWeight: 600, borderRadius: "9999px", fontSize: "0.875rem", textDecoration: "none", boxShadow: "0 4px 16px rgba(122,68,50,0.3)", minWidth: "140px" }}
              >
                📱 Booking Sekarang
              </a>
              <a
                href="https://wa.me/6282220001151"
                target="_blank"
                rel="noopener noreferrer"
                style={{ flex: 1, textAlign: "center", padding: "0.875rem 1.5rem", border: "1.5px solid #7A4432", color: "#7A4432", fontWeight: 600, borderRadius: "9999px", fontSize: "0.875rem", textDecoration: "none", background: "transparent", minWidth: "140px" }}
              >
                📞 Info & Harga
              </a>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .meeting-grid { grid-template-columns: 1fr !important; gap: 2rem !important; }
        }
      `}</style>
    </section>
  );
}
