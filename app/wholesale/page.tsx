import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Layers,
  MessageCircle,
  PackageCheck,
  ShoppingBag,
} from "lucide-react";
import { PageBanner } from "@/components/banners/PageBanner";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/Reveal";
import { FaqAccordion } from "@/components/wholesale/FaqAccordion";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import {
  FAQS,
  SIZE_PACK_GUIDE,
  WHOLESALE_STEPS,
  WHOLESALE_TIERS,
} from "@/lib/content";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Wholesale Guide & Terms",
  description:
    "Learn how Gemora wholesale ordering works via WhatsApp. Review buyer tiers, MOQ rules, size pack ratios, dispatch times, and frequently asked questions.",
};

const STEP_ICONS = [Layers, ShoppingBag, MessageCircle] as const;

export default function WholesalePage() {
  return (
    <>
      <PageBanner
        eyebrow="B2B Ordering Guide"
        title="Wholesale Partnership & Ordering"
        highlightWord="Partnership"
        subtitle="Transparent volume tiers, approachable pack minimums, and human-guided WhatsApp fulfillment built for modern fashion boutiques."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Wholesale Guide" },
        ]}
        badges={["Low MOQ", "Tiered Discounts", "48h Ready Dispatch"]}
      />

      {/* Wholesale Buyer Tiers */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold tracking-[0.16em] text-steel uppercase">
            Volume Programs
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">
            Wholesale Buyer Tiers
          </h2>
          <p className="mt-3 text-sm text-ink-muted sm:text-base">
            Scale at your own pace. Every tier unlocks dedicated WhatsApp
            merchandising care and steamed retail-ready packing.
          </p>
        </Reveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {WHOLESALE_TIERS.map((tier) => (
            <StaggerItem key={tier.name}>
              <div
                className={`flex h-full flex-col rounded-3xl border p-7 sm:p-8 ${
                  tier.featured
                    ? "dark-surface bg-obsidian-banner border-silver/35 text-white shadow-2xl"
                    : "border-border-subtle bg-surface text-ink shadow-xs"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 font-mono text-[11px] font-semibold uppercase ${
                      tier.featured
                        ? "bg-white/12 text-silver"
                        : "bg-mist text-steel"
                    }`}
                  >
                    {tier.range}
                  </span>
                  <span
                    className={`text-xs font-semibold ${
                      tier.featured ? "text-[#34D399]" : "text-whatsapp"
                    }`}
                  >
                    {tier.discount}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-3xl font-semibold">
                  {tier.name}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    tier.featured ? "text-silver-soft" : "text-ink-muted"
                  }`}
                >
                  {tier.description}
                </p>

                <ul className="mt-6 flex-1 space-y-3 border-t border-current/10 pt-6">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-sm leading-snug"
                    >
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${
                          tier.featured ? "text-[#34D399]" : "text-whatsapp"
                        }`}
                        aria-hidden="true"
                      />
                      <span
                        className={
                          tier.featured ? "text-silver" : "text-ink"
                        }
                      >
                        {feat}
                      </span>
                    </li>
                  ))}
                </ul>

                <a
                  href={buildGeneralWhatsAppUrl(
                    `Hello Gemora Wholesale Team,\n\nI'm interested in the ${tier.name} tier (${tier.range}). Please share available stock and line sheet details.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-8 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-semibold transition-colors ${
                    tier.featured
                      ? "bg-whatsapp text-white hover:bg-whatsapp-hover"
                      : "bg-obsidian text-white hover:bg-gunmetal"
                  }`}
                >
                  <WhatsAppIcon className="h-4.5 w-4.5" />
                  <span>Inquire for {tier.name}</span>
                </a>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* WhatsApp Ordering Process */}
      <section className="border-y border-border-subtle bg-mist/70 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-steel uppercase">
              Direct Process
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
              From Catalog to Courier in 3 Steps
            </h2>
          </Reveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WHOLESALE_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx] ?? Layers;
              return (
                <StaggerItem key={item.step}>
                  <div className="flex h-full flex-col rounded-3xl border border-border-subtle bg-surface p-7">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-obsidian text-silver">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-3xl font-semibold text-border-strong tabular-nums">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* Standard Size Pack Ratios */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <Reveal className="max-w-2xl">
          <span className="font-mono text-xs font-semibold tracking-[0.16em] text-steel uppercase">
            Sizing & Packing
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl">
            Standard Size Pack Ratios
          </h2>
          <p className="mt-2 text-sm text-ink-muted sm:text-base">
            Every wholesale pack is pre-graded for balanced retail sell-through.
            Custom size curves are available on orders of 36+ pieces per style.
          </p>
        </Reveal>

        {/* Desktop Table */}
        <Reveal delay={0.1} className="mt-8 hidden overflow-hidden rounded-3xl border border-border-subtle bg-surface shadow-xs md:block">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border-subtle bg-mist/75 font-mono text-[11px] font-semibold tracking-[0.12em] text-steel uppercase">
              <tr>
                <th className="px-6 py-4">Pack Type</th>
                <th className="px-6 py-4">Size Ratio</th>
                <th className="px-6 py-4">Best Suited For</th>
                <th className="px-6 py-4">Typical MOQ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle">
              {SIZE_PACK_GUIDE.map((row) => (
                <tr key={row.packType} className="hover:bg-pearl/70">
                  <td className="px-6 py-4 font-semibold text-ink">
                    {row.packType}
                  </td>
                  <td className="px-6 py-4 font-mono text-xs text-steel">
                    {row.ratio}
                  </td>
                  <td className="px-6 py-4 text-ink-muted">{row.bestFor}</td>
                  <td className="px-6 py-4 font-medium tabular-nums text-ink">
                    {row.typicalMoq}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        {/* Mobile Cards */}
        <div className="mt-8 space-y-4 md:hidden">
          {SIZE_PACK_GUIDE.map((row) => (
            <div
              key={row.packType}
              className="rounded-2xl border border-border-subtle bg-surface p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-sm font-semibold text-ink">{row.packType}</h3>
                <PackageCheck
                  className="h-4 w-4 shrink-0 text-steel"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-2 font-mono text-xs text-steel">{row.ratio}</p>
              <p className="mt-2 text-xs text-ink-muted">{row.bestFor}</p>
              <p className="mt-2 text-xs font-semibold text-ink tabular-nums">
                MOQ: {row.typicalMoq}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="border-t border-border-subtle bg-mist/65 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 text-center">
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-steel uppercase">
              Buyer Support
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <FaqAccordion items={FAQS} />
          </Reveal>

          <Reveal delay={0.15} className="mt-12 rounded-3xl bg-obsidian px-6 py-10 text-center text-white sm:px-10">
            <h3 className="font-display text-3xl font-semibold sm:text-4xl">
              Need a Custom Wholesale Quote?
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm text-silver-soft">
              Our merchandising team responds quickly on WhatsApp with current
              stock, freight estimates, and seasonal lookbook sheets.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={buildGeneralWhatsAppUrl(
                  "Hello Gemora Wholesale Team,\n\nI'd like to request your seasonal wholesale line sheet and ask about custom packing options."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-whatsapp px-7 text-sm font-semibold text-white hover:bg-whatsapp-hover"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                <span>Request Line Sheet on WhatsApp</span>
              </a>
              <Link
                href="/catalog"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-silver/30 bg-white/[0.08] px-7 text-sm font-semibold text-white hover:bg-white hover:text-obsidian"
              >
                <span>Open Catalog</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
