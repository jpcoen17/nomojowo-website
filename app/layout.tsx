import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOMOJOWO — Modern Javanese Comfort Dining Yogyakarta",
  description:
    "Nomojowo hadir sebagai ruang di mana generasi muda dapat merasakan cita rasa autentik Jawa dalam suasana yang modern, nyaman, dan Instagrammable. Bukan sekadar restoran — ini adalah tempat untuk berkumpul, berbagi cerita, dan menciptakan kenangan indah.",
  keywords: [
    "Nomojowo",
    "restoran Yogyakarta",
    "kuliner Jawa",
    "nongkrong Jogja",
    "cafe Yogyakarta",
    "meeting room Jogja",
  ],
  openGraph: {
    title: "NOMOJOWO — Modern Javanese Comfort Dining",
    description: "Kehangatan Jawa di setiap suapan. Modern comfort food with Javanese soul.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
