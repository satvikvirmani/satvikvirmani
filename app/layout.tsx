import type { Metadata, Viewport } from "next";
import { Archivo_Black, Instrument_Serif, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Footer from "./components/shell/Footer";
import Nav from "./components/shell/Nav";
import Providers from "./components/shell/Providers";
import { baseUrl } from "./sitemap";

const display = Archivo_Black({ subsets: ["latin"], weight: "400", variable: "--font-display" });
const body = Space_Grotesk({ subsets: ["latin"], variable: "--font-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
// Only Liberty’s Lament uses it, so it is not preloaded on every page.
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--font-serif", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  // Dark Reader and extensions built on it skip pages that carry this tag.
  other: { "darkreader-lock": "true" },
  title: "Satvik Virmani · Mostly engineer. Sometimes writer. Always curious.",
  description:
    "Portfolio of Satvik Virmani: ML and software engineer at NIT Kurukshetra. Skip2Smooth, myScheduler, Wingy, Commit Contract, myShelf, and a few poems.",
  openGraph: {
    title: "Satvik Virmani",
    description: "Mostly engineer. Sometimes writer. Always curious.",
    images: [{ url: "/og?title=Mostly%20engineer.%20Sometimes%20writer.%20Always%20curious." }],
    type: "website",
  },
  twitter: { card: "summary_large_image", creator: "@satvikvirmani" },
};

export const viewport: Viewport = {
  // The design is light only: tell browsers and dark-mode extensions not to repaint it.
  colorScheme: "only light",
  themeColor: [
    { media: "(max-width: 900px)", color: "#F7F4EE" },
    { color: "#F2EDE4" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <Providers />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
