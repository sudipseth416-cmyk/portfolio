import type { Metadata } from "next";
import { Instrument_Serif, JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import CursorGlow from "@/components/CursorGlow";
import ThreeBackground from "@/components/ThreeBackground";
import LenisScroll from "@/components/LenisScroll";
import CommandPalette from "@/components/CommandPalette";
import ChatWidget from "@/components/ChatWidget";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Sudip Seth | Full-Stack Developer & AI Enthusiast Portfolio",
  description: "Explore the futuristic developer portfolio of Sudip Seth. Showcasing projects in Data Science, Machine Learning, and Python logic structures with interactive experiences.",
  keywords: ["Sudip Seth", "Portfolio", "Data Science", "Machine Learning", "Python Developer", "AI Enthusiast"],
  authors: [{ name: "Sudip Seth" }],
  openGraph: {
    title: "Sudip Seth | Full-Stack Developer Portfolio",
    description: "Explore the futuristic developer portfolio of Sudip Seth. Showcasing projects in Data Science, Machine Learning, and Python.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${syne.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <body className="relative bg-[#030712] font-sans antialiased text-white selection:bg-cyan-500/30 selection:text-white">
        {/* Smooth scroll initializer */}
        <LenisScroll />

        {/* Global interactive backgrounds and overlays */}
        <ThreeBackground />
        <CursorGlow />
        <CommandPalette />
        <ChatWidget />

        {/* Header navigation */}
        <Navbar />

        {/* Main Content Area */}
        <main className="relative min-h-screen w-full flex flex-col justify-start">
          {children}
        </main>
      </body>
    </html>
  );
}
