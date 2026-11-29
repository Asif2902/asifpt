import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Asif Iqbal — Founder & Principal Engineer",
  description:
    "Asif Iqbal designs and builds decentralized trading infrastructure, smart contracts, and AI agent systems. AchSwap, on Arc Mainnet, is the flagship.",
  openGraph: {
    title: "Asif Iqbal — Founder & Principal Engineer",
    description:
      "Protocol engineering, from routing engines and smart contracts to agent payment systems. AchSwap is the flagship.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500&family=Inter:wght@400;500;600&family=Newsreader:opsz,wght@6..72,500;6..72,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <a className="skip" href="#work">
          Skip to work
        </a>
        <Nav />
        {children}
      </body>
    </html>
  );
}
