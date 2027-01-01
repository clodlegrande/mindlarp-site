import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { origin } from "./siteMetadata";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { CookieConsent } from "@/components/CookieConsent";
import "./globals.css";
import "./editorial.css";
import "./sky.css";

const jetbrainsMono = localFont({
  src: [
    { path: "./fonts/JetBrainsMono-Regular.woff2", weight: "400" },
    { path: "./fonts/JetBrainsMono-Medium.woff2", weight: "500" },
  ],
  preload: false,
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const FAVICON_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cg transform='rotate(-30 12 12)'%3E%3Ccircle cx='7.3' cy='3.2' r='1.45'/%3E%3Crect x='5.5' y='4.7' width='3.6' height='14.6' rx='1.8'/%3E%3Crect x='14.9' y='4.7' width='3.6' height='14.6' rx='1.8'/%3E%3Ccircle cx='16.7' cy='20.8' r='1.45'/%3E%3C/g%3E%3C/svg%3E";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: {
    default: "MindLarp — Larp 1 & Larp 1 Coder",
    template: "%s | MindLarp",
  },
  description:
    "MindLarp unifies frontier reasoning in Larp 1 with repository-scale engineering in Larp 1 Coder—available in chat and via API.",
  twitter: {
    card: "summary_large_image",
  },
  icons: {
    icon: FAVICON_DATA_URI,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${jetbrainsMono.variable}`}
    >
      <body>
        <div className="page">
          <Header />
          {children}
          <Footer />
        </div>

        <CookieConsent />
      </body>
    </html>
  );
}
