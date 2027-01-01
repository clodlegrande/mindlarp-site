import type { Metadata, Viewport } from 'next';
import { Newsreader, Instrument_Serif, Geist, JetBrains_Mono } from 'next/font/google';
import type { ReactNode } from 'react';
import { AppearFallback } from '@/components/AppearFallback';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { CookieConsent } from '@/components/CookieConsent';
import './globals.css';
import './editorial.css';
import './meadow.css';

const book = Newsreader({ subsets: ['latin'], variable: '--book', weight: ['300','400'] });

const inter = Geist({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

const instrumentSerif = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: 'italic',
  variable: '--font-instrument-serif',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

const FAVICON_DATA_URI =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='white'%3E%3Cg transform='rotate(-30 12 12)'%3E%3Ccircle cx='7.3' cy='3.2' r='1.45'/%3E%3Crect x='5.5' y='4.7' width='3.6' height='14.6' rx='1.8'/%3E%3Crect x='14.9' y='4.7' width='3.6' height='14.6' rx='1.8'/%3E%3Ccircle cx='16.7' cy='20.8' r='1.45'/%3E%3C/g%3E%3C/svg%3E";

export const metadata: Metadata = {
  metadataBase: new URL('https://mindlarp.com'),
  title: {
    default: 'MindLarp — Larp 1 & Larp 1 Coder',
    template: '%s | MindLarp',
  },
  description:
    'MindLarp unifies frontier reasoning in Larp 1 with repository-scale engineering in Larp 1 Coder—available in chat and via API.',
  openGraph: {
    title: 'MindLarp — Larp 1 & Larp 1 Coder',
    description:
      'MindLarp unifies frontier reasoning in Larp 1 with repository-scale engineering in Larp 1 Coder—available in chat and via API.',
    url: '/',
    siteName: 'MindLarp',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
  },
  icons: {
    icon: FAVICON_DATA_URI,
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${book.variable} ${inter.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable}`}
      style={{ background: '#000000', color: '#ffffff' }}
    >
      <body style={{ background: '#000', color: '#fff' }}>
        <div className="grain" aria-hidden="true" />

        <div className="page">
          <Header />
          {children}
          <Footer />
        </div>

        <AppearFallback />
        <CookieConsent />
      </body>
    </html>
  );
}
