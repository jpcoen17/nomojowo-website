"use client";

import { useEffect, useRef, useState } from "react";

const locations = [
  { name: "Nomojowo 2", address: "Jalan Kapulogo, Nologaten, Caturtunggal, Kec. Depok, Sleman", hours: "Buka 24 Jam", badge: "24 Jam", badgeBg: "#6F7A52", maps: "https://maps.google.com/?q=Nomojowo+Nologaten+Depok+Sleman" },
  { name: "Nomojowo 3", address: "Jl. Sonosewu No.120, Sonosewu, Ngestiharjo, Kec. Kasihan, Bantul", hours: "08.30 – 23.00", badge: "Bantul", badgeBg: "#7A4432", maps: "https://maps.google.com/?q=Nomojowo+Sonosewu+Bantul" },
  { name: "Nomojowo 4", address: "Jl. Kranggan, Cokrodiningratan, Kec. Jetis, Kota Yogyakarta", hours: "08.30 – 23.00", badge: "Kota Jogja", badgeBg: "#B58B55", maps: "https://maps.google.com/?q=Nomojowo+Kranggan+Jetis+Yogyakarta" },
  { name: "Nomojowo 5", address: "Jl. Kaliurang No.Km.9, Gondangan, Sardonoharjo, Kec. Ngaglik, Sleman", hours: "08.30 – 23.00", badge: "Kaliurang", badgeBg: "#7A4432", maps: "https://maps.google.com/?q=Nomojowo+Kaliurang+Ngaglik+Sleman" },
  { name: "Nomojowo Warehouse", address: "Jl. Watugede No.69, Mudal, Wonorejo, Sariharjo, Kec. Ngaglik, Sleman", hours: "09.00 – 20.00", badge: "Warehouse", badgeBg: "#3B2A24", maps: "https://maps.google.com/?q=Nomojowo+Warehouse+Sariharjo+Ngaglik" },
];

export default function Location() {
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

  return (
    <section id="location" style={{ position: "relative", padding: "5rem 0", background: "#F4EBDD", overflow: "hidden" }}>
      <div className="kawung-pattern" style={{ position: "absolute", inset: 0, opacity: 0.08 }} />

      <div ref={ref} style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(2rem)", transition: "all 0.7s ease" }}>
          <div className="section-divider" style={{ marginBottom: "1rem" }}>
            <span style={{ color: "#7A4432", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 600 }}>✦ Temukan Kami ✦</span>
          </div>
          <h2 className="font-serif-display" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 700, color: "#3B2A24", marginBottom: "1rem" }}>
            Lokasi <em style={{ color: "#7A4432" }}>Kami</em>
          </h2>
          <p style={{ color: "rgba(59,42,36,0.6)", maxWidth: "36rem", margin: "0 auto", fontWeight: 300 }}>
            Hadir di berbagai titik strategis di Yogyakarta — dekat kampus, pusat kota, dan kawasan nongkrong favoritmu.
          </p>
        </div>

        {/* Location cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "1.25rem", marginBottom: "3rem" }} className="loc-grid">
          {locations.map((loc, i) => (
            <div
              key={loc.name}
              style={{
                background: "white",
                borderRadius: "1.25rem",
                padding: "1.5rem",
                boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
                border: "1px solid rgba(181,139,85,0.12)",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(2rem)",
                transition: `all 0.6s ease ${i * 0.1}s`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "1rem" }}>
                <h3 className="font-serif-display" style={{ fontSize: "1.05rem", fontWeight: 700, color: "#3B2A24" }}>{loc.name}</h3>
                <span style={{ background: loc.badgeBg, color: "#F4EBDD", fontSize: "0.7rem", padding: "0.2rem 0.625rem", borderRadius: "9999px", fontWeight: 600, whiteSpace: "nowrap", marginLeft: "0.5rem" }}>{loc.badge}</span>
              </div>
              <div style={{ display: "flex", gap: "0.625rem", marginBottom: "0.75rem" }}>
                <span style={{ color: "#7A4432", flexShrink: 0, marginTop: "2px" }}>📍</span>
                <p style={{ color: "rgba(59,42,36,0.65)", fontSize: "0.82rem", lineHeight: 1.6 }}>{loc.address}</p>
              </div>
              <div style={{ display: "flex", gap: "0.625rem", marginBottom: "1rem" }}>
                <span style={{ color: "#6F7A52", flexShrink: 0 }}>🕐</span>
                <p style={{ color: "rgba(59,42,36,0.65)", fontSize: "0.82rem" }}>{loc.hours}</p>
              </div>
              <a href={loc.maps} target="_blank" rel="noopener noreferrer"
                style={{ color: "#7A4432", fontSize: "0.82rem", fontWeight: 600, textDecoration: "none" }}>
                Buka di Google Maps →
              </a>
            </div>
          ))}
        </div>

        {/* Contact block */}
        <div style={{ background: "#3B2A24", borderRadius: "1.75rem", padding: "3rem", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(2rem)", transition: "all 0.8s ease 0.5s" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem", alignItems: "start" }} className="contact-grid">
            {/* Left */}
            <div>
              <h3 className="font-serif-display" style={{ fontSize: "2rem", fontWeight: 700, color: "#F4EBDD", marginBottom: "0.75rem" }}>Hubungi Kami</h3>
              <p style={{ color: "rgba(233,216,197,0.6)", marginBottom: "2rem", fontWeight: 300 }}>
                Reservasi meja, pesanan box, atau sekadar bertanya — kami selalu siap membantu dengan hangat.
              </p>
              <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {[
                  { emoji: "💬", label: "WhatsApp Prioritas", val: "+62 813-1155-6663", href: "https://wa.me/6281311556663" },
                  { emoji: "📞", label: "WA Reservasi & Pesanan Box", val: "+62 822-2000-1151", href: "https://wa.me/6282220001151" },
                  { emoji: "💌", label: "Kritik & Saran (Owner)", val: "+62 812-1072-8803", href: "https://wa.me/6281210728803" },
                ].map((c) => (
                  <a key={c.href} href={c.href} target="_blank" rel="noopener noreferrer" style={{ display: "flex", alignItems: "flex-start", gap: "0.875rem", textDecoration: "none" }}>
                    <span style={{ fontSize: "1.25rem" }}>{c.emoji}</span>
                    <div>
                      <p style={{ color: "rgba(233,216,197,0.4)", fontSize: "0.7rem", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.2rem" }}>{c.label}</p>
                      <p style={{ color: "rgba(233,216,197,0.85)", fontWeight: 600, fontSize: "0.95rem" }}>{c.val}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Right — Social */}
            <div>
              <h4 className="font-serif-display" style={{ fontSize: "1.4rem", fontWeight: 700, color: "#F4EBDD", marginBottom: "1.25rem" }}>Ikuti Kami</h4>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.875rem" }}>
                <a href="https://www.instagram.com/nomojowo" target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "1rem 1.25rem", borderRadius: "1rem", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", textDecoration: "none", transition: "all 0.3s" }}>
                  <div style={{ width: "2.5rem", height: "2.5rem", borderRadius: "50%", background: "linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ color: "white", fontSize: "1rem" }}>📷</span>
                  </div>
                  <div>
                    <p style={{ color: "rgba(233,216,197,0.4)", fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>Instagram</p>
                    <p style={{ color: "#F4EBDD", fontWeight: 600 }}>@nomojowo</p>
                  </div>
                </a>
                <a href="https://www.tiktok.com/@nomojowo_" target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", gap: "1rem", padding: "1rem 1.25rem", borderRadius: "1rem", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", textDecoration: "none" }}>
                  <div style={{ width: "2.5rem", height: "2.5rem", borderRadius: "50%", background: "#000", border: "1px solid rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <span style={{ fontSize: "1rem" }}>🎵</span>
                  </div>
                  <div>
                    <p style={{ color: "rgba(233,216,197,0.4)", fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>TikTok</p>
                    <p style={{ color: "#F4EBDD", fontWeight: 600 }}>@nomojowo_</p>
                  </div>
                </a>
                <div style={{ padding: "1rem 1.25rem", borderRadius: "1rem", background: "rgba(122,68,50,0.25)", border: "1px solid rgba(181,139,85,0.2)" }}>
                  <p style={{ color: "#B58B55", fontWeight: 600, fontSize: "0.85rem", marginBottom: "0.375rem" }}>✨ Tag #Nomojowo</p>
                  <p style={{ color: "rgba(233,216,197,0.55)", fontSize: "0.78rem", lineHeight: 1.6 }}>
                    Upload foto kamu di Nomojowo dengan hashtag #Nomojowo dan ada kesempatan di-repost!
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .loc-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 640px) { .loc-grid { grid-template-columns: 1fr !important; } }
        @media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr !important; gap: 2rem !important; } }
      `}</style>
    </section>
  );
}
