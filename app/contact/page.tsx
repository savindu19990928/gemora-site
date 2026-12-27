import type { Metadata } from "next";
import { Clock, ExternalLink, Mail, MapPin, ShieldCheck } from "lucide-react";
import { PageBanner } from "@/components/banners/PageBanner";
import { WhatsAppContactForm } from "@/components/contact/WhatsAppContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { FacebookIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { SITE_CONFIG } from "@/lib/site-config";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Wholesale Desk",
  description:
    "Connect directly with Gemora's wholesale desk on WhatsApp for orders, line sheets, fabric videos, shipping quotes, and boutique partnerships.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner
        variant="emerald"
        eyebrow="Direct B2B Desk"
        title="Connect With Our Wholesale Desk"
        highlightWord="Wholesale Desk"
        subtitle="Build a quick inquiry below or message our team straight on WhatsApp for stock availability, sample packs, and seasonal line sheets."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
        badges={["Fast WhatsApp Replies", "Mon–Sat Support", "Global Dispatch"]}
      />

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Inquiry Builder Form */}
          <Reveal className="lg:col-span-7">
            <WhatsAppContactForm />
          </Reveal>

          {/* Right: Direct Channels & Reassurance */}
          <Reveal delay={0.12} className="space-y-5 lg:col-span-5">
            {/* Primary WhatsApp Card */}
            <div className="dark-surface bg-obsidian-banner rounded-3xl border border-silver/25 p-6 text-white shadow-lg sm:p-7">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-whatsapp text-white">
                  <WhatsAppIcon className="h-6 w-6" />
                </span>
                <div>
                  <span className="font-mono text-[10px] tracking-[0.15em] text-[#34D399] uppercase">
                    Primary Order Channel
                  </span>
                  <h2 className="font-display text-2xl font-semibold">
                    WhatsApp Hotline
                  </h2>
                </div>
              </div>
              <p className="mt-4 text-lg font-semibold tabular-nums text-white">
                {SITE_CONFIG.whatsappDisplay}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-silver-soft">
                Send screenshots, SKUs, or your complete Wholesale Inquiry Bag
                for immediate stock verification and freight quotes.
              </p>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                <span>Start WhatsApp Chat Now</span>
              </a>
            </div>

            {/* Official Facebook Page Card */}
            <a
              href={SITE_CONFIG.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start justify-between gap-4 rounded-3xl border border-border-subtle bg-surface p-6 transition-all hover:border-border-strong hover:shadow-md"
            >
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-mist text-obsidian">
                  <FacebookIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-ink">
                    Official Facebook Page
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    Follow Gemora for new drop previews, seasonal highlights,
                    and wholesale restock announcements.
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-steel group-hover:text-obsidian">
                    Visit Facebook Page
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </a>

            {/* Email, Address & Hours Card */}
            <div className="space-y-4 rounded-3xl border border-border-subtle bg-surface p-6">
              <div className="flex items-start gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mist text-steel">
                  <Mail className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-xs font-semibold tracking-wider text-steel uppercase">
                    Wholesale Email
                  </h3>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="mt-0.5 block break-all text-sm font-medium text-ink hover:text-steel"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-border-subtle pt-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mist text-steel">
                  <MapPin className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-steel uppercase">
                    Showroom Location
                  </h3>
                  <p className="mt-0.5 text-sm text-ink">{SITE_CONFIG.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 border-t border-border-subtle pt-4">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-mist text-steel">
                  <Clock className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="text-xs font-semibold tracking-wider text-steel uppercase">
                    Business Hours
                  </h3>
                  <p className="mt-0.5 text-sm text-ink">{SITE_CONFIG.hours}</p>
                </div>
              </div>
            </div>

            {/* Why We Order via WhatsApp */}
            <div className="rounded-3xl border border-emerald-200/80 bg-whatsapp-tint p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-whatsapp"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-emerald-950">
                    Why We Order Exclusively via WhatsApp
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-emerald-900">
                    Wholesale fashion moves quickly. Ordering directly on
                    WhatsApp lets our specialists verify real-time pack stock,
                    share unedited fabric drape clips, calculate fair multi-pack
                    shipping, and confirm custom size ratios before you ever
                    send payment.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
