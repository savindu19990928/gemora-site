import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Layers,
  ShieldCheck,
  Target,
} from "lucide-react";
import { PageBanner } from "@/components/banners/PageBanner";
import {
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/Reveal";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { PRODUCT_IMAGES } from "@/lib/products";
import {
  BRAND_STORY,
  CORE_VALUES,
  CRAFTSMANSHIP_STEPS,
  OUR_MISSION,
  OUR_VISION,
} from "@/lib/content";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "About Us, Vision & Mission",
  description:
    "Discover Gemora's story, our vision and mission for independent fashion retailers, core brand values, and 3-point wholesale garment quality assurance.",
};

const VALUE_ICONS = [Layers, Award, ShieldCheck, HeartHandshake] as const;

export default function AboutPage() {
  return (
    <>
      <PageBanner
        variant="editorial"
        eyebrow="Brand Heritage & Philosophy"
        title="The House of Gemora"
        highlightWord="Gemora"
        subtitle="Crafted to empower boutique founders with architectural silhouettes, reliable dye-lot quality, and direct human wholesale support."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About Us" },
        ]}
        badges={["Wholesale Atelier", "Boutique-First", "3-Point Quality Audited"]}
      />

      {/* Our Story Split Editorial */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-7">
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-steel uppercase">
              {BRAND_STORY.eyebrow}
            </span>
            <h2 className="mt-2 font-display text-3xl leading-[1.1] font-semibold text-ink sm:text-4xl lg:text-5xl">
              {BRAND_STORY.headline}
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {BRAND_STORY.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-[65ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            <blockquote className="mt-8 rounded-2xl border-l-4 border-obsidian bg-mist/75 px-6 py-5 font-display text-xl leading-snug text-ink italic sm:text-2xl">
              “{BRAND_STORY.quote}”
            </blockquote>

            <ul className="mt-7 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {BRAND_STORY.highlights.map((item) => (
                <li
                  key={item}
                  className="inline-flex items-center gap-2 text-sm font-medium text-ink"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-whatsapp"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.14} className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-border-subtle bg-[#EAECEF] shadow-md">
                <Image
                  src={PRODUCT_IMAGES.teeJeans.src}
                  alt={PRODUCT_IMAGES.teeJeans.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="relative mt-8 aspect-[3/4] overflow-hidden rounded-2xl border border-border-subtle bg-[#EAECEF] shadow-md">
                <Image
                  src={PRODUCT_IMAGES.hoodieJeans.src}
                  alt={PRODUCT_IMAGES.hoodieJeans.alt}
                  fill
                  sizes="(max-width: 1024px) 50vw, 22vw"
                  className="object-cover object-top"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Our Vision & Our Mission Architectural Cards */}
      <section className="border-y border-border-subtle bg-mist/70 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {/* Vision — Deep Obsidian Metallic Card */}
            <Reveal>
              <div className="dark-surface bg-obsidian-banner relative flex h-full flex-col overflow-hidden rounded-3xl border border-silver/25 p-7 text-white shadow-xl sm:p-10">
                <div
                  aria-hidden="true"
                  className="bg-banner-grid pointer-events-none absolute inset-0 opacity-35"
                />
                <div className="relative z-10">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-silver/30 bg-white/[0.08] text-silver">
                    <Compass className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="mt-6 block font-mono text-xs font-semibold tracking-[0.16em] text-silver uppercase">
                    {OUR_VISION.eyebrow}
                  </span>
                  <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-white sm:text-4xl">
                    {OUR_VISION.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-silver-soft sm:text-base">
                    {OUR_VISION.statement}
                  </p>

                  <div className="mt-8 space-y-4 border-t border-white/10 pt-6">
                    {OUR_VISION.pillars.map((pillar) => (
                      <div key={pillar.title}>
                        <h3 className="text-sm font-semibold text-white">
                          {pillar.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-silver-soft sm:text-sm">
                          {pillar.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Mission — Crisp Alabaster Surface Card */}
            <Reveal delay={0.12}>
              <div className="flex h-full flex-col rounded-3xl border border-border-strong bg-surface p-7 shadow-sm sm:p-10">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-mist text-obsidian">
                  <Target className="h-6 w-6" aria-hidden="true" />
                </div>
                <span className="mt-6 block font-mono text-xs font-semibold tracking-[0.16em] text-steel uppercase">
                  {OUR_MISSION.eyebrow}
                </span>
                <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-ink sm:text-4xl">
                  {OUR_MISSION.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {OUR_MISSION.statement}
                </p>

                <div className="mt-8 space-y-4 border-t border-border-subtle pt-6">
                  {OUR_MISSION.commitments.map((item) => (
                    <div key={item.title}>
                      <h3 className="text-sm font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold tracking-[0.16em] text-steel uppercase">
            What Guides Us
          </span>
          <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">
            Our Core Values
          </h2>
        </Reveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_VALUES.map((value, idx) => {
            const Icon = VALUE_ICONS[idx] ?? Layers;
            return (
              <StaggerItem key={value.title}>
                <div className="flex h-full flex-col rounded-3xl border border-border-subtle bg-surface p-6 shadow-xs transition-all hover:border-border-strong hover:shadow-md">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-mist text-obsidian">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                    {value.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {value.description}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </section>

      {/* Craftsmanship & 3-Point QC */}
      <section className="border-t border-border-subtle bg-mist/65 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-steel uppercase">
              Quality Assurance
            </span>
            <h2 className="mt-2 font-display text-3xl font-semibold text-ink sm:text-4xl lg:text-5xl">
              Craftsmanship & 3-Point QC
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              Every Gemora wholesale pack moves through four audited atelier
              checkpoints before leaving our dispatch floor.
            </p>
          </Reveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {CRAFTSMANSHIP_STEPS.map((item) => (
              <StaggerItem key={item.step}>
                <div className="flex h-full flex-col rounded-3xl border border-border-subtle bg-surface p-6">
                  <span className="font-mono text-xs font-bold tracking-[0.18em] text-steel">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <Reveal delay={0.12} className="mt-14 rounded-3xl border border-silver/30 bg-obsidian px-6 py-10 text-center text-white sm:px-10">
            <h3 className="font-display text-3xl font-semibold sm:text-4xl">
              Partner With Gemora This Season
            </h3>
            <p className="mx-auto mt-3 max-w-xl text-sm text-silver-soft sm:text-base">
              Reach out on WhatsApp to introduce your boutique, request swatch
              clips, or review our newest wholesale lookbook.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-whatsapp px-7 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
              >
                <WhatsAppIcon className="h-4.5 w-4.5" />
                <span>Message Us on WhatsApp</span>
              </a>
              <Link
                href="/catalog"
                className="group inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-silver/30 bg-white/[0.08] px-7 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-obsidian"
              >
                <span>Browse Wholesale Styles</span>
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
