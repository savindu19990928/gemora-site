import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Plus_Jakarta_Sans,
  JetBrains_Mono,
} from "next/font/google";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-config";
import { AppProviders } from "@/components/providers/AppProviders";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { InquiryBagDrawer } from "@/components/bag/InquiryBagDrawer";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display-gf",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans-gf",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-gf",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0E121B",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.name} Wholesale Clothing`,
  },
  description:
    "Refined wholesale women's fashion for modern boutiques and retailers. Explore curated tailored co-ords, satin dresses, outerwear, and resortwear with low MOQs and direct WhatsApp ordering.",
  keywords: [
    "Gemora",
    "wholesale clothing",
    "boutique apparel supplier",
    "women's wholesale fashion",
    "bulk clothing WhatsApp order",
    "tailored co-ords wholesale",
  ],
  openGraph: {
    type: "website",
    siteName: `${SITE_CONFIG.name} Wholesale Clothing`,
    title: `${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`,
    description:
      "Curated wholesale apparel collections with progressive tiered pricing, low MOQ packs, and direct WhatsApp order coordination.",
    images: [
      {
        url: "/images/logo-full.png",
        width: 1256,
        height: 531,
        alt: "Gemora Wholesale Clothing",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-dvh flex flex-col bg-pearl text-ink font-sans antialiased">
        <AppProviders>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-obsidian focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <InquiryBagDrawer />
          <FloatingWhatsApp />
        </AppProviders>
      </body>
    </html>
  );
}
