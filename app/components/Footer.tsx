"use client";

import Image from "next/image";

const quickLinks = [
  { label: "Beranda", href: "#hero" },
  { label: "Tentang Kami", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Galeri", href: "#gallery" },
  { label: "Meeting Room", href: "#meeting" },
  { label: "Lokasi", href: "#location" },
];

const outlets = [
  { name: "Nomojowo 2 (Nologaten)", hours: "24 Jam" },
  { name: "Nomojowo 3 (Bantul)", hours: "08.30–23.00" },
  { name: "Nomojowo 4 (Jetis)", hours: "08.30–23.00" },
  { name: "Nomojowo 5 (Kaliurang)", hours: "08.30–23.00" },
  { name: "Warehouse (Ngaglik)", hours: "09.00–20.00" },
];

export default function Footer() {
  const scrollTo = (href: string) => document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer style={{ background: "#1E1410", color: "#E9D8C5", position: "relative", overflow: "hidden" }}>
      {/* Gold top border */}
      <div style={{ height: "1px", background: "linear-gradient(to right, transparent, rgba(181,139,85,0.4), transparent)" }} />

      {/* Javanese ornament divider */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "1.5rem 0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <span style={{ height: "1px", width: "5rem", background: "linear-gradient(to right, transparent, rgba(181,139,85,0.3))" }} />
          <span style={{ color: "rgba(181,139,85,0.55)", fontSize: "0.85rem", letterSpacing: "0.1em" }}>✦ ꦤꦺꦴꦩꦺꦴꦗꦺꦴꦮꦺꦴ ✦</span>
          <span style={{ height: "1px", width: "5rem", background: "linear-gradient(to left, transparent, rgba(181,139,85,0.3))" }} />
        </div>
      </div>

      <div style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 1.5rem 3rem" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1.2fr 1fr", gap: "2.5rem" }} className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1.25rem" }}>
              <div style={{ position: "relative", width: "3rem", height: "3rem", borderRadius: "50%", overflow: "hidden", border: "2px solid rgba(181,139,85,0.3)", flexShrink: 0 }}>
                <Image src="/images/logo.jpg" alt="Nomojowo" fill style={{ objectFit: "cover" }} sizes="48px" />
              </div>
              <div>
                <p className="font-serif-display text-gradient-gold" style={{ fontSize: "1.15rem", fontWeight: 700, letterSpacing: "0.05em" }}>NOMOJOWO</p>
                <p style={{ color: "rgba(233,216,197,0.35)", fontSize: "0.7rem" }}>Modern Javanese Dining</p>
              </div>
            </div>
            <p style={{ color: "rgba(233,216,197,0.45)", fontSize: "0.82rem", lineHeight: 1.75, marginBottom: "1.25rem" }}>
              Kehangatan Jawa dalam setiap hidangan. Tempat berkumpul, berbagi cerita, dan menciptakan kenangan bersama.
            </p>
            <div style={{ display: "flex", gap: "0.625rem" }}>
              {[
                { href: "https://www.instagram.com/nomojowo", icon: "📷" },
                { href: "https://www.tiktok.com/@nomojowo_", icon: "🎵" },
                { href: "https://wa.me/6281311556663", icon: "💬" },
              ].map((s) => (
                <a key={s.href} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{ width: "2.25rem", height: "2.25rem", borderRadius: "50%", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", fontSize: "0.85rem", transition: "all 0.3s" }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav */}
          <div>
            <h4 className="font-serif-display" style={{ fontSize: "1.05rem", fontWeight: 700, color: "#F4EBDD", marginBottom: "1.25rem" }}>Navigasi</h4>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <button onClick={() => scrollTo(link.href)}
                    style={{ background: "none", border: "none", cursor: "pointer", color: "rgba(233,216,197,0.45)", fontSize: "0.82rem", padding: 0, transition: "color 0.2s" }}
                    onMouseOver={(e) => (e.currentTarget.style.color = "#B58B55")}
                    onMouseOut={(e) => (e.currentTarget.style.color = "rgba(233,216,197,0.45)")}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Jam Buka */}
          <div>
            <h4 className="font-serif-display" style={{ fontSize: "1.05rem", fontWeight: 700, color: "#F4EBDD", marginBottom: "1.25rem" }}>Jam Operasional</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {outlets.map((o) => (
                <div key={o.name} style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem" }}>
                  <span style={{ color: "rgba(233,216,197,0.4)", fontSize: "0.75rem", lineHeight: 1.5 }}>{o.name}</span>
                  <span style={{ color: "#B58B55", fontSize: "0.75rem", fontWeight: 600, whiteSpace: "nowrap" }}>{o.hours}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Kontak */}
          <div>
            <h4 className="font-serif-display" style={{ fontSize: "1.05rem", fontWeight: 700, color: "#F4EBDD", marginBottom: "1.25rem" }}>Kontak</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
              {[
                { label: "WA Prioritas", val: "+62 813-1155-6663", href: "https://wa.me/6281311556663" },
                { label: "WA Reservasi", val: "+62 822-2000-1151", href: "https://wa.me/6282220001151" },
                { label: "Kritik & Saran", val: "+62 812-1072-8803", href: "https://wa.me/6281210728803" },
              ].map((c) => (
                <div key={c.href}>
                  <p style={{ color: "rgba(233,216,197,0.35)", fontSize: "0.68rem", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "0.2rem" }}>{c.label}</p>
                  <a href={c.href} target="_blank" rel="noopener noreferrer"
                    style={{ color: "rgba(233,216,197,0.7)", fontSize: "0.82rem", textDecoration: "none" }}
                    onMouseOver={(e) => (e.currentTarget.style.color = "#B58B55")}
                    onMouseOut={(e) => (e.currentTarget.style.color = "rgba(233,216,197,0.7)")}
                  >{c.val}</a>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ marginTop: "3rem", paddingTop: "1.5rem", borderTop: "1px solid rgba(255,255,255,0.05)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "1rem" }}>
          <p style={{ color: "rgba(233,216,197,0.25)", fontSize: "0.75rem" }}>
            © {new Date().getFullYear()} NOMOJOWO. Semua Hak Dilindungi. Dengan ❤️ dari Yogyakarta.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
            <span style={{ height: "1px", width: "2rem", background: "rgba(181,139,85,0.2)" }} />
            <span style={{ color: "rgba(181,139,85,0.35)", fontSize: "0.72rem" }}>Modern Java × Urban Youth</span>
            <span style={{ height: "1px", width: "2rem", background: "rgba(181,139,85,0.2)" }} />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 2rem !important; } }
        @media (max-width: 480px) { .footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  );
}
