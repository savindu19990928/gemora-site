import Link from "next/link";
import Image from "next/image";
import { Clock, Mail, MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { CATEGORIES } from "@/lib/products";
import { FacebookIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  return (
    <footer className="dark-surface relative bg-obsidian text-silver-soft">
      {/* Metallic silver top edge rule */}
      <div
        aria-hidden="true"
        className="h-px w-full bg-gradient-to-r from-transparent via-silver/50 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {/* Brand Column */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center"
              aria-label="Gemora Home"
            >
              <Image
                src="/images/logo-full.png"
                alt="Gemora"
                width={148}
                height={62}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-silver-soft">
              {SITE_CONFIG.description}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Gemora on WhatsApp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-whatsapp text-white transition-colors hover:bg-whatsapp-hover"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
              </a>
              <a
                href={SITE_CONFIG.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Gemora on Facebook"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-silver/25 bg-white/[0.06] text-silver transition-colors hover:border-silver/60 hover:text-white"
              >
                <FacebookIcon className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div>
            <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-silver uppercase">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/catalog", label: "Wholesale Catalog" },
                { href: "/wholesale", label: "Wholesale Guide & Terms" },
                { href: "/about", label: "About Us & Vision" },
                { href: "/contact", label: "Contact Wholesale Desk" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories Column */}
          <div>
            <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-silver uppercase">
              Categories
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <Link
                    href={`/catalog?category=${category.slug}`}
                    className="inline-block transition-colors hover:text-white"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Wholesale Desk Column */}
          <div>
            <h2 className="font-mono text-xs font-semibold tracking-[0.16em] text-silver uppercase">
              Direct Wholesale Desk
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 transition-colors hover:text-white"
                >
                  <WhatsAppIcon className="mt-0.5 h-4 w-4 shrink-0 text-[#34D399]" />
                  <span>{SITE_CONFIG.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="flex items-start gap-2.5 transition-colors hover:text-white"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-silver" aria-hidden="true" />
                  <span className="break-all">{SITE_CONFIG.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-silver" aria-hidden="true" />
                <span>{SITE_CONFIG.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-silver" aria-hidden="true" />
                <span>{SITE_CONFIG.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Channel Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center">
          <p className="text-silver-soft">
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.legalName}. All rights reserved.
          </p>
          <div className="inline-flex items-center gap-2 rounded-full border border-silver/20 bg-white/[0.05] px-3.5 py-1.5 text-silver">
            <span className="h-1.5 w-1.5 rounded-full bg-[#34D399]" aria-hidden="true" />
            <span>Wholesale Orders Exclusively via WhatsApp</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
