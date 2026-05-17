"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const galleryItems = [
  { src: "/images/gallery/gallery-1.png", tall: true },
  { src: "/images/gallery/gallery-2.png", tall: false },
  { src: "/images/gallery/gallery-3.png", tall: false },
  { src: "/images/gallery/gallery-4.png", tall: false },
  { src: "/images/gallery/gallery-5.png", tall: false },
  { src: "/images/gallery/gallery-6.png", tall: false },
  { src: "/images/gallery/gallery-7.png", tall: false },
  { src: "/images/gallery/gallery-8.png", tall: false },
];

export default function Gallery() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [lightbox, setLightbox] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = lightbox ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [lightbox]);

  return (
    <section id="gallery" style={{ position: "relative", padding: "5rem 0", background: "#3B2A24", overflow: "hidden" }}>
      <div className="kawung-pattern" style={{ position: "absolute", inset: 0, opacity: 0.2 }} />

      <div ref={ref} style={{ maxWidth: "80rem", margin: "0 auto", padding: "0 1.5rem", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "3rem", opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(2rem)", transition: "all 0.7s ease" }}>
          <div className="section-divider" style={{ marginBottom: "1rem" }}>
            <span style={{ color: "#B58B55", fontSize: "0.7rem", letterSpacing: "0.3em", textTransform: "uppercase", fontWeight: 600 }}>✦ Momen Bersama ✦</span>
          </div>
          <h2 className="font-serif-display" style={{ fontSize: "clamp(2rem, 5vw, 3.2rem)", fontWeight: 700, color: "#F4EBDD", marginBottom: "1rem" }}>
            Galeri <span className="text-gradient-gold">Nomojowo</span>
          </h2>
          <p style={{ color: "rgba(233,216,197,0.6)", maxWidth: "36rem", margin: "0 auto", fontWeight: 300 }}>
            Setiap sudut dirancang untuk menjadi latar terbaik ceritamu. Makanan lezat, suasana hangat, momen tak terlupakan.
          </p>
        </div>

        {/* Masonry grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gridTemplateRows: "repeat(3, 180px)", gap: "12px" }} className="gallery-grid">
          {/* Item 1 - large */}
          <div className="gallery-item" style={{ gridColumn: "span 2", gridRow: "span 2", borderRadius: "1rem", opacity: visible ? 1 : 0, transform: visible ? "scale(1)" : "scale(0.95)", transition: "all 0.6s ease", position: "relative" }} onClick={() => setLightbox(galleryItems[0].src)}>
            <Image src={galleryItems[0].src} alt="Gallery 1" fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 50vw, 40vw" />
            <div className="gallery-hover-overlay" />
          </div>
          {/* Items 2-5 */}
          {galleryItems.slice(1, 5).map((item, i) => (
            <div key={item.src} className="gallery-item" style={{ borderRadius: "0.875rem", opacity: visible ? 1 : 0, transform: visible ? "scale(1)" : "scale(0.95)", transition: `all 0.6s ease ${(i + 1) * 0.08}s`, position: "relative" }} onClick={() => setLightbox(item.src)}>
              <Image src={item.src} alt={`Gallery ${i + 2}`} fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 50vw, 20vw" />
              <div className="gallery-hover-overlay" />
            </div>
          ))}
          {/* Item 6 */}
          <div className="gallery-item" style={{ borderRadius: "0.875rem", opacity: visible ? 1 : 0, transform: visible ? "scale(1)" : "scale(0.95)", transition: "all 0.6s ease 0.5s", position: "relative" }} onClick={() => setLightbox(galleryItems[5].src)}>
            <Image src={galleryItems[5].src} alt="Gallery 6" fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 50vw, 20vw" />
            <div className="gallery-hover-overlay" />
          </div>
          {/* Item 7 - wide */}
          <div className="gallery-item" style={{ gridColumn: "span 2", borderRadius: "0.875rem", opacity: visible ? 1 : 0, transform: visible ? "scale(1)" : "scale(0.95)", transition: "all 0.6s ease 0.6s", position: "relative" }} onClick={() => setLightbox(galleryItems[6].src)}>
            <Image src={galleryItems[6].src} alt="Gallery 7" fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 100vw, 40vw" />
            <div className="gallery-hover-overlay" />
          </div>
          {/* Item 8 */}
          <div className="gallery-item" style={{ borderRadius: "0.875rem", opacity: visible ? 1 : 0, transform: visible ? "scale(1)" : "scale(0.95)", transition: "all 0.6s ease 0.7s", position: "relative" }} onClick={() => setLightbox(galleryItems[7].src)}>
            <Image src={galleryItems[7].src} alt="Gallery 8" fill style={{ objectFit: "cover" }} sizes="(max-width: 768px) 50vw, 20vw" />
            <div className="gallery-hover-overlay" />
          </div>
        </div>

        {/* Mobile grid */}
        <div className="gallery-mobile" style={{ display: "none", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
          {galleryItems.map((item, i) => (
            <div key={item.src} className="gallery-item" style={{ borderRadius: "0.75rem", position: "relative", paddingBottom: "100%", opacity: visible ? 1 : 0, transition: `all 0.5s ease ${i * 0.07}s` }} onClick={() => setLightbox(item.src)}>
              <div style={{ position: "absolute", inset: 0 }}>
                <Image src={item.src} alt={`Gallery ${i + 1}`} fill style={{ objectFit: "cover" }} sizes="50vw" />
              </div>
            </div>
          ))}
        </div>

        {/* Social CTA */}
        <div style={{ textAlign: "center", marginTop: "3rem", opacity: visible ? 1 : 0, transition: "all 0.7s ease 0.6s" }}>
          <p style={{ color: "rgba(233,216,197,0.55)", marginBottom: "1.25rem", fontSize: "0.85rem" }}>
            Ikuti perjalanan kuliner kami di social media
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem", justifyContent: "center" }}>
            <a href="https://www.instagram.com/nomojowo" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.5rem", background: "linear-gradient(135deg, #833ab4, #fd1d1d, #fcb045)", color: "white", fontWeight: 600, borderRadius: "9999px", fontSize: "0.85rem", textDecoration: "none" }}>
              📸 @nomojowo
            </a>
            <a href="https://www.tiktok.com/@nomojowo_" target="_blank" rel="noopener noreferrer"
              style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", padding: "0.75rem 1.5rem", background: "#000", color: "white", fontWeight: 600, borderRadius: "9999px", fontSize: "0.85rem", textDecoration: "none" }}>
              🎵 @nomojowo_
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.92)", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }} onClick={() => setLightbox(null)}>
          <div style={{ position: "relative", maxWidth: "800px", width: "100%", maxHeight: "85vh" }}>
            <Image src={lightbox} alt="Fullscreen" width={800} height={600} style={{ width: "100%", height: "auto", maxHeight: "85vh", objectFit: "contain", borderRadius: "1rem" }} />
          </div>
          <button style={{ position: "fixed", top: "1.5rem", right: "1.5rem", background: "rgba(255,255,255,0.1)", border: "none", color: "white", fontSize: "1.5rem", width: "2.5rem", height: "2.5rem", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }} onClick={() => setLightbox(null)}>✕</button>
        </div>
      )}

      <style>{`
        .gallery-hover-overlay {
          position: absolute; inset: 0; background: rgba(59,42,36,0);
          transition: background 0.3s ease;
          display: flex; align-items: center; justify-content: center;
        }
        .gallery-item:hover .gallery-hover-overlay { background: rgba(59,42,36,0.25); }
        @media (max-width: 768px) {
          .gallery-grid { display: none !important; }
          .gallery-mobile { display: grid !important; }
        }
      `}</style>
    </section>
  );
}
