import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import "react-day-picker/style.css";
import "./globals.css";

const display = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-display" });
const body = Figtree({ subsets: ["latin"], variable: "--font-body" });

export const metadata: Metadata = {
  title: "La Marcelina Cabañas | Laguna de Lobos",
  description:
    "Cabañas con parrilla individual y pileta en Laguna de Lobos, Buenos Aires. Consultá tus fechas por WhatsApp.",
};

export const viewport: Viewport = { themeColor: "#f2c14e" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
