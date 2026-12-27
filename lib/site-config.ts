export const SITE_CONFIG = {
  name: "Gemora",
  legalName: "Gemora Wholesale Clothing",
  tagline: "Wholesale Fashion Atelier",
  description:
    "Contemporary wholesale apparel house supplying independent boutiques, department stores, and curated fashion retailers with small-batch tailored collections and direct WhatsApp ordering.",
  facebookUrl: "https://www.facebook.com/p/Gemora-61565827621390/",
  /**
   * Dummy WhatsApp Business number (digits only with country code).
   * Replace with Gemora's live WhatsApp number before launch.
   */
  whatsappNumber: "94770000000",
  whatsappDisplay: "+94 77 000 0000",
  email: "inquiry@gemoraclothing.lk",
  /**
   * Placeholder showroom address — update with official location.
   */
  address: "No. 48, Fashion Trade Arcade, Colombo 03, Sri Lanka",
  hours: "Mon – Sat: 9:00 AM – 6:30 PM (IST)",
  currency: "LKR",
  currencySymbol: "LKR ",
  copyrightYear: 2026,
  defaultNotice: "Sample wholesale pricing & inventory shown for catalog preview.",
} as const;

export function formatPrice(amount: number): string {
  return `${SITE_CONFIG.currencySymbol}${Math.round(amount).toLocaleString("en-US")}`;
}
