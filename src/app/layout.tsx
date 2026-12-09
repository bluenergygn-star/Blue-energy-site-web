import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const figtree = localFont({
  src: [
    { path: "../fonts/figtree-latin-500-normal.woff2", weight: "500" },
    { path: "../fonts/figtree-latin-600-normal.woff2", weight: "600" },
    { path: "../fonts/figtree-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-figtree",
  display: "swap",
});

const inter = localFont({
  src: [
    { path: "../fonts/inter-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/inter-latin-500-normal.woff2", weight: "500" },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "blue energy · Livraison de gaz domestique à Conakry",
  description:
    "Bouteilles de gaz de 6 kg et 12,5 kg livrées à Conakry, pesées devant vous, détendeur contrôlé à chaque passage. Commandez dans l'application ou sur WhatsApp.",
  icons: { icon: "/img/favicon.svg" },
  openGraph: {
    title: "blue energy · Votre gaz, livré à votre porte",
    description: "Livré. Pesé. Sécurisé. Livraison de gaz domestique à Conakry.",
    type: "website",
    locale: "fr_GN",
  },
};

export const viewport: Viewport = { themeColor: "#0B4FBF", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${figtree.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
