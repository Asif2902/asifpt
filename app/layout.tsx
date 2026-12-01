import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import "./globals.css";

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
    // The intro script sets a data attribute on <html> before hydration, so React must not compare it.
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=swap"
          rel="stylesheet"
        />
      </head>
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
