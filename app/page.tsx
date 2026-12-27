import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Layers,
  MessageCircle,
  Quote,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { HeroBanner } from "@/components/banners/HeroBanner";
import { FeaturedCatalogSection } from "@/components/home/FeaturedCatalogSection";
import {
  CountUpMetric,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/motion/Reveal";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { CATEGORIES, PRODUCT_IMAGES } from "@/lib/products";
import {
  BRAND_STORY,
  METRICS,
  TESTIMONIALS,
  WHOLESALE_STEPS,
} from "@/lib/content";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

const STEP_ICONS = [Layers, ShoppingBag, MessageCircle] as const;

const LOOKBOOK_GALLERY = [
  {
    src: PRODUCT_IMAGES.teeJeans.src,
    alt: PRODUCT_IMAGES.teeJeans.alt,
    label: "T-Shirts & Denim",
    title: "260 GSM Oversized Tee & Straight Jeans",
    href: "/catalog/heavyweight-oversized-charcoal-tee",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: PRODUCT_IMAGES.teeCargo.src,
    alt: PRODUCT_IMAGES.teeCargo.alt,
    label: "Pants & Cargos",
    title: "Slate Utility Cargo Pants",
    href: "/catalog/slate-tapered-utility-cargo-pants",
    span: "",
  },
  {
    src: PRODUCT_IMAGES.hoodieJeans.src,
    alt: PRODUCT_IMAGES.hoodieJeans.alt,
    label: "Hoodies & Denim",
    title: "380 GSM Ash-Silver Hoodie",
    href: "/catalog/ash-silver-heavyweight-pullover-hoodie",
    span: "",
  },
  {
    src: PRODUCT_IMAGES.poloChinos.src,
    alt: PRODUCT_IMAGES.poloChinos.alt,
    label: "Polos & Chinos",
    title: "Steel-Blue Piqué Polo",
    href: "/catalog/steel-blue-relaxed-pique-polo",
    span: "",
  },
  {
    src: PRODUCT_IMAGES.sweatshirtJoggers.src,
    alt: PRODUCT_IMAGES.sweatshirtJoggers.alt,
    label: "Fleece & Joggers",
    title: "Crewneck & Jogger Set",
    href: "/catalog/heather-crewneck-sweatshirt-jogger-pack",
    span: "",
  },
] as const;

export default function HomePage() {
  return (
    <>
      {/* 1. Flagship Animated Hero Banner */}
      <HeroBanner />

      {/* 2. Shop by Wholesale Category */}
      <section className="border-b border-border-subtle bg-mist/65 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="font-mono text-xs font-semibold tracking-[0.16em] text-steel uppercase">
                Seasonal Collections
              </span>
              <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-ink sm:text-4xl lg:text-5xl">
                Shop by Category
              </h2>
            </div>
            <Link
              href="/catalog"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-steel transition-colors hover:text-obsidian"
            >
              <span>Browse Full Wholesale Catalog</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Reveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {CATEGORIES.map((category) => (
              <StaggerItem key={category.slug}>
                <Link
                  href={`/catalog?category=${category.slug}`}
                  className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-2xl border border-border-subtle bg-[#EAECEF] shadow-xs transition-all duration-300 hover:border-border-strong hover:shadow-xl hover:shadow-obsidian/10"
                >
                  <Image
                    src={category.coverImage}
                    alt={category.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/88 via-obsidian/28 to-transparent transition-opacity duration-300 group-hover:from-obsidian/94"
                  />
                  <div className="relative z-10 p-4 text-white">
                    <span className="inline-flex rounded-full border border-white/25 bg-white/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-silver uppercase backdrop-blur-xs">
                      {category.moqHint}
                    </span>
                    <h3 className="mt-2 font-display text-2xl leading-tight font-semibold">
                      {category.name}
                    </h3>
                    <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-silver group-hover:text-white">
                      Explore {category.itemCount} styles
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 3. Featured Interactive Wholesale Product Grid */}
      <FeaturedCatalogSection />

      {/* 4. How Wholesale Ordering Works */}
      <section className="border-y border-border-subtle bg-mist/70 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-steel uppercase">
              Effortless B2B Procurement
            </span>
            <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-ink sm:text-4xl lg:text-5xl">
              How Wholesale Ordering Works
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
              No complicated checkout portals or automated waiting rooms. Build
              your assortment online and finalize stock, pricing, and shipping
              directly with our specialists on WhatsApp.
            </p>
          </Reveal>

          <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {WHOLESALE_STEPS.map((item, idx) => {
              const Icon = STEP_ICONS[idx] ?? Layers;
              return (
                <StaggerItem key={item.step}>
                  <div className="flex h-full flex-col rounded-3xl border border-border-subtle bg-surface p-7 shadow-xs transition-all duration-300 hover:border-border-strong hover:shadow-lg">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-obsidian text-silver shadow-sm">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="font-display text-4xl font-semibold text-border-strong tabular-nums">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-2xl font-semibold text-ink">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>

          <Reveal delay={0.15} className="mt-10 flex flex-wrap justify-center gap-3">
            <Link
              href="/wholesale"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl border border-obsidian bg-white px-6 text-sm font-semibold text-obsidian transition-colors hover:bg-obsidian hover:text-white"
            >
              Read Full Wholesale Guide
            </Link>
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-whatsapp px-6 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-4.5 w-4.5" />
              <span>Speak With Our Desk</span>
            </a>
          </Reveal>
        </div>
      </section>

      {/* 5. About Gemora Preview + Animated Metrics */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl border border-border-subtle bg-[#EAECEF] shadow-xl">
                <Image
                  src={PRODUCT_IMAGES.hoodieJeans.src}
                  alt={PRODUCT_IMAGES.hoodieJeans.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="dark-surface absolute -right-2 -bottom-4 max-w-[230px] rounded-2xl border border-silver/25 bg-obsidian p-4 text-white shadow-2xl sm:-right-6 sm:p-5">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-silver uppercase">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  Boutique Standard
                </span>
                <p className="mt-1.5 font-display text-lg leading-snug font-medium italic">
                  “Precision tailoring, honest wholesale pricing.”
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.12} className="lg:col-span-7">
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-steel uppercase">
              {BRAND_STORY.eyebrow}
            </span>
            <h2 className="mt-2 font-display text-3xl leading-[1.1] font-semibold text-ink sm:text-4xl lg:text-5xl">
              {BRAND_STORY.headline}
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
              {BRAND_STORY.paragraphs[0]}
            </p>
            <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
              {BRAND_STORY.paragraphs[1]}
            </p>

            {/* Animated Metrics Strip */}
            <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5">
              {METRICS.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-2xl border border-border-subtle bg-mist/60 p-4 sm:p-5"
                >
                  <p className="font-display text-3xl font-bold text-ink sm:text-4xl">
                    <CountUpMetric
                      value={metric.value}
                      suffix={metric.suffix}
                      decimals={"decimals" in metric ? metric.decimals : 0}
                    />
                  </p>
                  <p className="mt-1 text-xs font-semibold text-ink sm:text-sm">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 text-[11px] text-ink-muted">
                    {metric.detail}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="group inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-obsidian px-7 text-sm font-semibold text-white transition-colors hover:bg-gunmetal"
              >
                <span>Discover Our Vision & Mission</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6. Editorial Studio Lookbook Strip */}
      <section className="border-t border-border-subtle bg-mist/65 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="font-mono text-xs font-semibold tracking-[0.16em] text-steel uppercase">
                Studio Campaign
              </span>
              <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-ink sm:text-4xl lg:text-5xl">
                The Five Signature Silhouettes
              </h2>
            </div>
            <p className="max-w-md text-sm text-ink-muted">
              A cohesive silver, slate, pearl, and obsidian palette engineered
              to merchandise effortlessly together on your retail floor.
            </p>
          </Reveal>

          <StaggerContainer className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4 md:auto-rows-[280px] lg:auto-rows-[340px]">
            {LOOKBOOK_GALLERY.map((look) => (
              <StaggerItem key={look.title} className={look.span}>
                <Link
                  href={look.href}
                  className="group relative block h-full min-h-[340px] w-full overflow-hidden rounded-3xl border border-border-subtle bg-[#EAECEF] md:min-h-0"
                >
                  <Image
                    src={look.src}
                    alt={look.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 40vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-obsidian/85 via-obsidian/15 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <span className="font-mono text-[10px] tracking-[0.15em] text-silver uppercase">
                      {look.label}
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-semibold">
                      {look.title}
                    </h3>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* 7. Boutique Partner Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold tracking-[0.16em] text-steel uppercase">
            Retail Partner Feedback
          </span>
          <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-ink sm:text-4xl lg:text-5xl">
            Trusted by Boutique Buyers
          </h2>
        </Reveal>

        <StaggerContainer className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <StaggerItem key={item.author}>
              <figure className="flex h-full flex-col justify-between rounded-3xl border border-border-subtle bg-surface p-7 shadow-xs">
                <div>
                  <Quote
                    className="h-7 w-7 text-border-strong"
                    aria-hidden="true"
                  />
                  <blockquote className="mt-4 font-display text-xl leading-relaxed text-ink">
                    “{item.quote}”
                  </blockquote>
                </div>
                <figcaption className="mt-6 border-t border-border-subtle pt-4">
                  <p className="text-sm font-semibold text-ink">{item.author}</p>
                  <p className="text-xs text-ink-muted">
                    {item.role} · {item.store}, {item.city}
                  </p>
                </figcaption>
              </figure>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </section>

      {/* 8. Obsidian Line-Sheet CTA Banner */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        <Reveal>
          <div className="dark-surface bg-obsidian-banner banner-sheen relative overflow-hidden rounded-[2rem] border border-silver/20 px-6 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-16">
            <div
              aria-hidden="true"
              className="bg-banner-grid pointer-events-none absolute inset-0 opacity-45"
            />
            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-silver/25 bg-white/[0.06] px-3.5 py-1 font-mono text-[11px] tracking-[0.15em] text-silver uppercase">
                Seasonal Line Sheet Ready
              </span>
              <h2 className="mt-4 font-display text-3xl leading-tight font-semibold sm:text-5xl">
                Ready to Stock Gemora in Your{" "}
                <span className="text-metallic-silver italic font-medium">
                  Boutique?
                </span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-silver-soft sm:text-base">
                Message our wholesale desk directly on WhatsApp for live stock
                counts, natural-light fabric clips, tiered pricing sheets, and
                fast freight quotes.
              </p>
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={buildGeneralWhatsAppUrl(
                    "Hello Gemora Wholesale Team,\n\nPlease share your latest seasonal line sheet, wholesale price list, and current ready-stock availability."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-7 text-sm font-semibold text-white shadow-lg shadow-whatsapp/25 transition-colors hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Request Line Sheet on WhatsApp</span>
                </a>
                <Link
                  href="/wholesale"
                  className="inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl border border-silver/30 bg-white/[0.08] px-7 text-sm font-semibold text-white transition-colors hover:bg-white hover:text-obsidian"
                >
                  <span>Explore Wholesale Terms</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
