"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";
import { MARQUEE_ITEMS } from "@/lib/content";

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

const LOOKBOOK_CARDS = [
  {
    id: "look-1",
    title: "260 GSM Oversized T-Shirt",
    sku: "GM-TS-101",
    price: "From LKR 1,850 / pc",
    moq: "MOQ 18",
    href: "/catalog/heavyweight-oversized-charcoal-tee",
    image: "/images/products/casual-1.png",
    alt: "Heavyweight oversized charcoal crewneck cotton T-shirt paired with relaxed straight-leg denim jeans",
  },
  {
    id: "look-2",
    title: "Slate Utility Cargo Pants",
    sku: "GM-PT-301",
    price: "From LKR 3,800 / pc",
    moq: "MOQ 12",
    href: "/catalog/slate-tapered-utility-cargo-pants",
    image: "/images/products/casual-2.png",
    alt: "Crisp pearl-white boxy cotton T-shirt paired with tapered slate-grey utility cargo pants",
  },
  {
    id: "look-3",
    title: "380 GSM Pullover Hoodie",
    sku: "GM-HF-401",
    price: "From LKR 4,450 / pc",
    moq: "MOQ 12",
    href: "/catalog/ash-silver-heavyweight-pullover-hoodie",
    image: "/images/products/casual-3.png",
    alt: "Washed ash-silver heavyweight pullover hoodie styled with dark indigo slim-straight denim jeans",
  },
] as const;

const HEADLINE_WORDS = [
  "Refined",
  "Wholesale",
  "Fashion,",
];

export function HeroBanner() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [activeLook, setActiveLook] = useState(0);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const leftCardY = useTransform(scrollYProgress, [0, 1], [0, -26]);
  const centerCardY = useTransform(scrollYProgress, [0, 1], [0, 28]);
  const rightCardY = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const orbScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  const currentLook = LOOKBOOK_CARDS[activeLook];

  return (
    <section
      ref={sectionRef}
      className="dark-surface bg-obsidian-banner relative flex min-h-[86svh] flex-col justify-between overflow-hidden pt-20 text-white sm:pt-24 lg:min-h-[90svh]"
    >
      {/* Subtle silver grid texture */}
      <div
        aria-hidden="true"
        className="bg-banner-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_85%_75%_at_50%_30%,black_25%,transparent_85%)]"
      />

      {/* Ambient animated platinum aurora */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { scale: orbScale }}
        className="animate-float-orb pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[640px] -translate-x-1/2 rounded-full blur-3xl sm:h-[540px] sm:w-[980px]"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(190, 202, 224, 0.22) 0%, rgba(71, 83, 107, 0.14) 38%, rgba(14, 18, 27, 0) 70%)",
          }}
        />
      </motion.div>

      {/* Orbital silver hairline rings */}
      {!prefersReduced && (
        <>
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, rotate: -12 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={{ duration: 1.4, ease: HERO_EASE }}
            className="pointer-events-none absolute top-16 -right-32 h-[420px] w-[420px] rounded-full border border-silver/10 lg:top-10 lg:right-[6%] lg:h-[620px] lg:w-[620px]"
          />
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.6, delay: 0.2, ease: HERO_EASE }}
            className="pointer-events-none absolute -bottom-32 -left-24 h-72 w-72 rounded-full border border-silver/10 sm:h-96 sm:w-96"
          />
        </>
      )}

      {/* Main Hero Grid */}
      <div className="banner-sheen relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-16">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6">
          {/* Crown Emblem + Eyebrow */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: HERO_EASE }}
            className="mb-6 inline-flex items-center gap-3 rounded-full border border-silver/25 bg-white/[0.06] py-1.5 pr-4 pl-2 backdrop-blur-md"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-obsidian border border-silver/30 p-1">
              <Image
                src="/images/logo-crown.png"
                alt=""
                width={28}
                height={20}
                className="h-auto w-5 object-contain"
              />
            </span>
            <span className="font-mono text-[11px] font-medium tracking-[0.15em] text-silver uppercase">
              Wholesale Fashion House · B2B Direct
            </span>
          </motion.div>

          {/* Word-by-word masked serif H1 */}
          <h1 className="font-display text-[2.65rem] leading-[1.03] font-semibold tracking-[-0.02em] text-white sm:text-6xl xl:text-[4.5rem]">
            <span className="flex flex-wrap gap-x-3 sm:gap-x-4">
              {HEADLINE_WORDS.map((word, idx) => (
                <span key={word} className="inline-block overflow-hidden pb-1">
                  <motion.span
                    initial={prefersReduced ? false : { y: "105%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.72,
                      delay: 0.12 + idx * 0.09,
                      ease: HERO_EASE,
                    }}
                    className="inline-block"
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </span>
            <span className="mt-1 block overflow-hidden pb-1.5">
              <motion.span
                initial={prefersReduced ? false : { y: "105%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4, ease: HERO_EASE }}
                className="text-metallic-silver inline-block font-medium italic"
              >
                Tailored for Modern Boutiques
              </motion.span>
            </span>
          </h1>

          {/* Animated Metallic Rule */}
          <motion.div
            aria-hidden="true"
            initial={prefersReduced ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.55, ease: HERO_EASE }}
            className="mt-6 h-px w-28 origin-left bg-gradient-to-r from-white via-silver/70 to-transparent sm:w-40"
          />

          {/* Subcopy */}
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.5, ease: HERO_EASE }}
            className="mt-5 max-w-xl text-base leading-relaxed text-silver-soft sm:text-lg"
          >
            Curated small-batch apparel crafted for high boutique sell-through.
            Browse studio collections, unlock progressive volume tiers, and
            place your wholesale orders directly with our team on WhatsApp.
          </motion.p>

          {/* Dual Mobile-First CTAs */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.62, ease: HERO_EASE }}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <Link
              href="/catalog"
              className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-white via-[#E5EAF2] to-[#CBD2DF] px-7 py-3 text-sm font-semibold text-obsidian shadow-lg shadow-black/25 transition-all duration-200 hover:brightness-105 active:scale-[0.98]"
            >
              <span>Explore Collection</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>

            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-whatsapp/25 transition-all duration-200 hover:bg-whatsapp-hover active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-4.5 w-4.5" />
              <span>Order on WhatsApp</span>
            </a>
          </motion.div>

          {/* Concise Trust Indicators */}
          <motion.ul
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.74, ease: HERO_EASE }}
            className="mt-8 grid grid-cols-1 gap-2.5 border-t border-white/10 pt-6 text-sm text-silver sm:grid-cols-3 sm:gap-4"
          >
            {[
              "MOQ from 12 pcs",
              "48h Ready Dispatch",
              "Direct WhatsApp Desk",
            ].map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <CheckCircle2
                  className="h-4 w-4 shrink-0 text-[#34D399]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </motion.ul>
        </div>

        {/* Right Interactive 3-Card Editorial Lookbook Showcase */}
        <div className="lg:col-span-6">
          <div className="relative mx-auto max-w-lg lg:max-w-none">
            {/* Desktop Layered Editorial Frame */}
            <div className="hidden sm:grid sm:grid-cols-12 sm:items-end sm:gap-4">
              {/* Card 0 - Primary Hero Look */}
              <motion.div
                style={prefersReduced ? undefined : { y: centerCardY }}
                initial={prefersReduced ? false : { opacity: 0, y: 34, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.85, delay: 0.25, ease: HERO_EASE }}
                className="sm:col-span-6"
              >
                <div
                  onMouseEnter={() => setActiveLook(0)}
                  onClick={() => setActiveLook(0)}
                  className={`group relative aspect-[3/4] overflow-hidden rounded-2xl border bg-gunmetal shadow-2xl shadow-black/45 transition-all duration-300 ${
                    activeLook === 0
                      ? "border-silver/65 ring-1 ring-silver/30"
                      : "border-white/15 opacity-90 hover:opacity-100"
                  }`}
                >
                  <Image
                    src={LOOKBOOK_CARDS[0].image}
                    alt={LOOKBOOK_CARDS[0].alt}
                    fill
                    preload
                    sizes="(max-width: 1024px) 50vw, 28vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/90 via-obsidian/45 to-transparent p-4">
                    <span className="font-mono text-[10px] tracking-[0.14em] text-silver uppercase">
                      {LOOKBOOK_CARDS[0].sku} · {LOOKBOOK_CARDS[0].moq}
                    </span>
                    <p className="font-display text-xl font-semibold text-white leading-tight">
                      {LOOKBOOK_CARDS[0].title}
                    </p>
                    <p className="mt-0.5 text-xs font-medium text-silver">
                      {LOOKBOOK_CARDS[0].price}
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Stacked Right Column: Card 1 & Card 2 */}
              <div className="flex flex-col gap-4 sm:col-span-6">
                <motion.div
                  style={prefersReduced ? undefined : { y: leftCardY }}
                  initial={prefersReduced ? false : { opacity: 0, y: 28, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.85, delay: 0.38, ease: HERO_EASE }}
                  className="grid grid-cols-2 gap-4"
                >
                  {[LOOKBOOK_CARDS[1], LOOKBOOK_CARDS[2]].map((card, i) => {
                    const cardIndex = i + 1;
                    return (
                      <button
                        key={card.id}
                        type="button"
                        onClick={() => setActiveLook(cardIndex)}
                        onMouseEnter={() => setActiveLook(cardIndex)}
                        className={`group relative aspect-[3/4] cursor-pointer overflow-hidden rounded-2xl border bg-gunmetal text-left shadow-xl shadow-black/40 transition-all duration-300 ${
                          activeLook === cardIndex
                            ? "border-silver/70 ring-1 ring-silver/35"
                            : "border-white/15 opacity-85 hover:opacity-100"
                        }`}
                      >
                        <Image
                          src={card.image}
                          alt={card.alt}
                          fill
                          sizes="(max-width: 1024px) 24vw, 15vw"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/85 via-obsidian/30 to-transparent p-2.5">
                          <p className="truncate font-mono text-[10px] text-silver">
                            {card.moq}
                          </p>
                          <p className="truncate text-xs font-semibold text-white">
                            {card.title}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </motion.div>

                {/* Interactive Floating Spotlight Card */}
                <motion.div
                  style={prefersReduced ? undefined : { y: rightCardY }}
                  initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.52, ease: HERO_EASE }}
                  className="rounded-2xl border border-silver/20 bg-white/[0.07] p-4 backdrop-blur-md shadow-xl"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[#34D399] uppercase">
                        <Sparkles className="h-3 w-3" aria-hidden="true" />
                        Featured Look
                      </span>
                      <p className="mt-1 truncate font-display text-xl font-semibold text-white">
                        {currentLook.title}
                      </p>
                      <p className="mt-0.5 text-xs text-silver-soft tabular-nums">
                        {currentLook.sku} · {currentLook.price} · {currentLook.moq} pcs
                      </p>
                    </div>
                    <Link
                      href={currentLook.href}
                      className="inline-flex min-h-[40px] shrink-0 items-center justify-center rounded-xl border border-silver/25 bg-white/10 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-white hover:text-obsidian"
                    >
                      View
                    </Link>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Mobile Editorial Showcase (Compact & Interactive) */}
            <div className="sm:hidden">
              <div className="grid grid-cols-3 gap-2.5">
                {LOOKBOOK_CARDS.map((card, idx) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setActiveLook(idx)}
                    className={`relative aspect-[3/4] cursor-pointer overflow-hidden rounded-xl border transition-all ${
                      activeLook === idx
                        ? "border-silver ring-1 ring-silver/40 scale-[1.02]"
                        : "border-white/15 opacity-75"
                    }`}
                  >
                    <Image
                      src={card.image}
                      alt={card.alt}
                      fill
                      preload={idx === 0}
                      sizes="33vw"
                      className="object-cover object-top"
                    />
                  </button>
                ))}
              </div>
              <Link
                href={currentLook.href}
                className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-silver/20 bg-white/[0.07] px-4 py-3 backdrop-blur-md"
              >
                <div className="min-w-0">
                  <p className="truncate font-display text-lg font-semibold text-white">
                    {currentLook.title}
                  </p>
                  <p className="text-xs text-silver-soft tabular-nums">
                    {currentLook.price} · {currentLook.moq} pcs
                  </p>
                </div>
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-obsidian">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Seamless Marquee Ribbon */}
      <div className="marquee-wrapper relative z-10 overflow-hidden border-t border-silver/15 bg-obsidian/80 py-3.5 backdrop-blur-sm">
        <div className="animate-marquee items-center gap-8 px-4">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="inline-flex shrink-0 items-center gap-8 font-mono text-[11px] font-medium tracking-[0.16em] text-silver uppercase"
            >
              <span>{item}</span>
              <span
                className="h-1 w-1 rounded-full bg-silver/50"
                aria-hidden="true"
              />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
