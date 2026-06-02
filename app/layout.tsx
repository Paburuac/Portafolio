import type { Metadata } from "next";
import { Orbitron, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import HudGrid from "@/components/HudGrid";

const orbitron = Orbitron({
  subsets: ["latin"],
  weight: ["400", "600", "700", "900"],
  variable: "--font-orbitron",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Portfolio — JARVIS",
  description: "Portafolio personal — Analista Programador Full Stack",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${orbitron.variable} ${jetbrainsMono.variable}`}>
      <body
        style={{ backgroundColor: "#0a0f1e", color: "#a8d8f0", fontFamily: "var(--font-jetbrains), monospace" }}
        className="min-h-screen"
      >
        <HudGrid />
        <Navbar />
        <main className="relative z-10 pt-14">{children}</main>
      </body>
    </html>
  );
}
