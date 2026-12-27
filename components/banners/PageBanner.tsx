"use client";

import { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ChevronRight } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageBannerProps {
  eyebrow: string;
  title: string;
  highlightWord?: string;
  subtitle: string;
  breadcrumbs: BreadcrumbItem[];
  badges?: string[];
  compact?: boolean;
  variant?: "default" | "editorial" | "emerald";
}

const BANNER_EASE = [0.22, 1, 0.36, 1] as const;

export function PageBanner({
  eyebrow,
  title,
  highlightWord,
  subtitle,
  breadcrumbs,
  badges = [],
  compact = false,
  variant = "default",
}: PageBannerProps) {
  const bannerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: bannerRef,
    offset: ["start start", "end start"],
  });

  const crownY = useTransform(scrollYProgress, [0, 1], [0, 42]);
  const orbY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.82]);

  const orbColor =
    variant === "emerald"
      ? "rgba(18, 140, 90, 0.22)"
      : variant === "editorial"
        ? "rgba(195, 206, 224, 0.24)"
        : "rgba(148, 163, 194, 0.22)";

  // Split title cleanly so highlightWord renders in metallic silver gradient
  const titleParts = (() => {
    if (!highlightWord) return { before: title, highlight: "", after: "" };
    const idx = title.toLowerCase().indexOf(highlightWord.toLowerCase());
    if (idx === -1) return { before: title, highlight: "", after: "" };
    return {
      before: title.slice(0, idx),
      highlight: title.slice(idx, idx + highlightWord.length),
      after: title.slice(idx + highlightWord.length),
    };
  })();

  return (
    <section
      ref={bannerRef}
      className={`dark-surface bg-obsidian-banner banner-sheen relative w-full overflow-hidden border-b border-white/10 text-white ${
        compact
          ? "pt-24 pb-10 sm:pt-28 sm:pb-12"
          : "pt-28 pb-14 sm:pt-32 sm:pb-20 lg:pt-36 lg:pb-24"
      }`}
    >
      {/* Architectural silver hairline grid fading softly toward bottom */}
      <div
        aria-hidden="true"
        className="bg-banner-grid pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_75%_70%_at_50%_20%,black_25%,transparent_85%)]"
      />

      {/* Ambient radial light orb with subtle scroll drift */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: orbY }}
        className="animate-float-orb pointer-events-none absolute -top-24 left-1/2 h-[340px] w-[520px] -translate-x-1/2 rounded-full blur-3xl sm:h-[420px] sm:w-[760px]"
        initial={false}
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background: `radial-gradient(circle, ${orbColor} 0%, rgba(14,18,27,0) 70%)`,
          }}
        />
      </motion.div>

      {/* Subtle architectural orbital ring */}
      {!prefersReduced && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: BANNER_EASE }}
          className="pointer-events-none absolute -right-24 -bottom-28 h-72 w-72 rounded-full border border-silver/10 sm:h-96 sm:w-96 lg:right-[6%] lg:-bottom-36"
        />
      )}

      {/* Subtle floating Gemora crown watermark */}
      <motion.div
        aria-hidden="true"
        style={prefersReduced ? undefined : { y: crownY }}
        initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 0.08, scale: 1 }}
        transition={{ duration: 1.0, delay: 0.15, ease: BANNER_EASE }}
        className="pointer-events-none absolute top-1/2 right-4 hidden -translate-y-1/2 select-none sm:block md:right-10 lg:right-16"
      >
        <Image
          src="/images/logo-crown.png"
          alt=""
          width={320}
          height={232}
          className="h-auto w-44 brightness-150 grayscale sm:w-56 lg:w-72"
        />
      </motion.div>

      {/* Main Content */}
      <motion.div
        style={prefersReduced ? undefined : { opacity: contentOpacity }}
        className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        {/* Breadcrumbs */}
        <motion.nav
          aria-label="Breadcrumb"
          initial={prefersReduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: BANNER_EASE }}
          className="mb-5 flex flex-wrap items-center gap-1.5 text-xs font-medium tracking-wide text-silver-soft sm:text-[13px]"
        >
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight className="h-3.5 w-3.5 text-silver/45" aria-hidden="true" />
                )}
                {crumb.href && !isLast ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-white"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span
                    className={isLast ? "text-silver" : ""}
                    aria-current={isLast ? "page" : undefined}
                  >
                    {crumb.label}
                  </span>
                )}
              </span>
            );
          })}
        </motion.nav>

        {/* Eyebrow Pill */}
        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: BANNER_EASE }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-silver/20 bg-white/[0.06] px-3.5 py-1.5 backdrop-blur-sm"
        >
          <span
            className={`h-1.5 w-1.5 rounded-full ${
              variant === "emerald" ? "bg-[#34D399]" : "bg-silver"
            }`}
            aria-hidden="true"
          />
          <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-silver uppercase">
            {eyebrow}
          </span>
        </motion.div>

        {/* Kinetic Serif Display Headline */}
        <div className="overflow-hidden">
          <motion.h1
            initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.72, delay: 0.14, ease: BANNER_EASE }}
            className={`font-display max-w-4xl font-semibold tracking-[-0.015em] text-white ${
              compact
                ? "text-3xl leading-[1.1] sm:text-4xl lg:text-5xl"
                : "text-[2.25rem] leading-[1.06] sm:text-5xl lg:text-[4rem]"
            }`}
          >
            {titleParts.before}
            {titleParts.highlight && (
              <span className="text-metallic-silver italic font-medium">
                {titleParts.highlight}
              </span>
            )}
            {titleParts.after}
          </motion.h1>
        </div>

        {/* Animated Brushed Silver Hairline */}
        <motion.div
          aria-hidden="true"
          initial={prefersReduced ? false : { scaleX: 0, opacity: 0.4 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.85, delay: 0.28, ease: BANNER_EASE }}
          className="mt-5 h-px w-24 origin-left bg-gradient-to-r from-white/90 via-silver/70 to-transparent sm:w-36"
        />

        {/* Subtitle */}
        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease: BANNER_EASE }}
          className={`mt-4 max-w-2xl leading-relaxed text-silver-soft ${
            compact ? "text-sm sm:text-base" : "text-base sm:text-lg"
          }`}
        >
          {subtitle}
        </motion.p>

        {/* Animated Highlight Badges */}
        {badges.length > 0 && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.4, ease: BANNER_EASE }}
            className="mt-6 flex flex-wrap gap-2.5"
          >
            {badges.map((badge, idx) => (
              <motion.span
                key={badge}
                initial={prefersReduced ? false : { opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.4,
                  delay: 0.42 + idx * 0.06,
                  ease: BANNER_EASE,
                }}
                className="inline-flex items-center rounded-full border border-silver/20 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-silver backdrop-blur-xs"
              >
                {badge}
              </motion.span>
            ))}
          </motion.div>
        )}
      </motion.div>

      {/* Crisp metallic bottom horizon line */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-silver/45 to-transparent"
      />
    </section>
  );
}
