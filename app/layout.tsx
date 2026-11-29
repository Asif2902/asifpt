import type { Metadata } from "next";
import { Fraunces, Sora, IBM_Plex_Mono } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Sora({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://0xasif.me"),
  title: {
    default: "Asif Iqbal — Founder & Principal Engineer",
    template: "%s — Asif Iqbal",
  },
  description:
    "Asif Iqbal designs and builds trading infrastructure. AchSwap, a live DEX aggregator on Arc Mainnet, is the flagship.",
  openGraph: {
    title: "Asif Iqbal — Founder & Principal Engineer",
    description:
      "Protocol engineering from routing and smart contracts to agent payment systems. AchSwap is the flagship.",
    type: "website",
    url: "https://0xasif.me",
    images: [{ url: "/assets/asif.jpg", width: 200, height: 200, alt: "Asif Iqbal" }],
  },
  twitter: {
    card: "summary",
    creator: "@0xAsif_eth",
    images: ["/assets/asif.jpg"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav />
        <div id="main">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
