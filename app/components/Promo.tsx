"use client";

import { useEffect, useRef, useState } from "react";

const promos = [
  { emoji: "🎓", tag: "Student Deal", title: "Diskon 10% untuk Mahasiswa", desc: "Tunjukkan KTM aktif kamu dan nikmati diskon spesial untuk semua menu makan siang!", detail: "Berlaku Senin–Jumat, 11.00–14.00", grad: "linear-gradient(135deg, #7A4432, #5c3222)" },
  { emoji: "👥", tag: "Group Promo", title: "Hemat Bareng Teman", desc: "Datang bersama 5+ orang dan dapatkan 1 minuman gratis setiap pemesanan paket!", detail: "Berlaku setiap hari, min. 5 orang", grad: "linear-gradient(135deg, #6F7A52, #4a5235)" },
  { emoji: "🌅", tag: "Happy Hour", title: "Happy Hour Minuman", desc: "Semua minuman diskon 15% selama happy hour sore. Waktu terbaik untuk nongkrong!", detail: "Berlaku 15.00–17.00 setiap hari", grad: "linear-gradient(135deg, #B58B55, #8a6535)" },
  { emoji: "📦", tag: "Catering", title: "Paket Pesanan Box", desc: "Pesan box catering untuk acara, arisan, atau rapat kantor dengan harga spesial.", detail: "Min. 10 box, hubungi WA admin", grad: "linear-gradient(135deg, #3B2A24, #1E1410)" },
];

export default function Promo() {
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
    <section id="promo" style={{ position: "relative", padding: "5rem 0", background: "#E9D8C5", overflow: "hidden" }}>
      <div className="kawung-pattern" style={{ position: "absolute", inset: 0, opacity: 0.08 }} />

      <div ref={ref} style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        <div style={{ textAlign: "center", marginBottom: "3rem", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(2rem)", transition: "all 0.7s ease" }}>
          <div className="section-divider" style={{ marginBottom: "1rem" }}>
            <span style={{ color: "#7A4432", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 600 }}>✦ Penawaran Spesial ✦</span>
          </div>
          <h2 className="font-serif-display" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 700, color: "#3B2A24", marginBottom: "1rem" }}>
            Promo & <em style={{ color: "#7A4432" }}>Special Deals</em>
          </h2>
          <p style={{ color: "rgba(59,42,36,0.6)", maxWidth: "32rem", margin: "0 auto", fontWeight: 300 }}>
            Makan enak gak harus mahal! Cek promo terbaru kami dan hemat lebih banyak.
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "1.25rem" }} className="promo-grid">
          {promos.map((promo, i) => (
            <div
              key={promo.title}
              style={{
                borderRadius: "1.25rem",
                overflow: "hidden",
                boxShadow: "0 4px 24px rgba(0,0,0,0.1)",
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0)" : "translateY(2rem)",
                transition: `all 0.7s ease ${i * 0.1}s`,
              }}
            >
              <div style={{ background: promo.grad, padding: "1.5rem", color: "#F4EBDD" }}>
                <span style={{ fontSize: "2.5rem", display: "block", marginBottom: "0.875rem" }}>{promo.emoji}</span>
                <span style={{ fontSize: "0.7rem", background: "rgba(255,255,255,0.18)", color: "rgba(255,255,255,0.9)", padding: "0.2rem 0.6rem", borderRadius: "9999px", fontWeight: 600 }}>{promo.tag}</span>
                <h3 className="font-serif-display" style={{ fontSize: "1.05rem", fontWeight: 700, marginTop: "0.875rem", marginBottom: "0.625rem" }}>{promo.title}</h3>
                <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "0.82rem", lineHeight: 1.6 }}>{promo.desc}</p>
              </div>
              <div style={{ background: "white", padding: "1rem 1.25rem" }}>
                <p style={{ color: "rgba(59,42,36,0.5)", fontSize: "0.78rem", display: "flex", alignItems: "center", gap: "0.4rem", marginBottom: "0.5rem" }}>
                  <span>🕐</span> {promo.detail}
                </p>
                <a href="https://wa.me/6281311556663" target="_blank" rel="noopener noreferrer"
                  style={{ color: "#7A4432", fontSize: "0.82rem", fontWeight: 600, textDecoration: "none" }}>
                  Info lebih lanjut →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) { .promo-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 480px) { .promo-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
