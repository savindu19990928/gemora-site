"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, ShoppingBag, X } from "lucide-react";
import { SITE_CONFIG } from "@/lib/site-config";
import { useInquiryBag } from "@/components/providers/AppProviders";
import { FacebookIcon, WhatsAppIcon } from "@/components/icons/BrandIcons";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/catalog", label: "Catalog" },
  { href: "/wholesale", label: "Wholesale" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const { items, openBag } = useInquiryBag();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    if (mobileOpen) {
      setMobileOpen(false);
    }
  }

  useLayoutEffect(() => {
    return () => setMobileOpen(false);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`dark-surface fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? "border-b border-silver/15 bg-obsidian/95 shadow-lg shadow-black/20 backdrop-blur-md"
            : "border-b border-white/10 bg-obsidian/88 backdrop-blur-md"
        }`}
        style={{ paddingTop: "env(safe-area-inset-top)" }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-[72px] sm:px-6 lg:px-8">
          {/* Brand Logo */}
          <Link
            href="/"
            className="inline-flex shrink-0 items-center py-1 transition-opacity hover:opacity-90"
            aria-label="Gemora Wholesale Clothing Home"
          >
            <Image
              src="/images/logo-full.png"
              alt="Gemora"
              width={140}
              height={59}
              preload
              className="h-9 w-auto object-contain sm:h-10"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative inline-flex items-center px-4 py-2 text-sm font-medium transition-colors ${
                    active ? "text-white" : "text-silver-soft hover:text-white"
                  }`}
                >
                  {link.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-3 bottom-0.5 h-px bg-gradient-to-r from-transparent via-silver to-transparent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Group */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Wholesale Inquiry Bag Button */}
            <button
              type="button"
              onClick={openBag}
              aria-label={`Open wholesale inquiry bag (${items.length} ${
                items.length === 1 ? "style" : "styles"
              })`}
              className="relative inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-silver/20 bg-white/[0.06] text-white transition-colors hover:border-silver/45 hover:bg-white/[0.12] sm:w-auto sm:gap-2 sm:px-3.5"
            >
              <ShoppingBag className="h-4.5 w-4.5 text-silver" aria-hidden="true" />
              <span className="hidden text-xs font-semibold tracking-wide sm:inline">
                Bag
              </span>
              <span
                aria-live="polite"
                className={`inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1 text-[11px] font-bold tabular-nums transition-colors ${
                  items.length > 0
                    ? "bg-white text-obsidian"
                    : "bg-white/15 text-silver"
                } absolute -top-1 -right-1 sm:static`}
              >
                {items.length}
              </span>
            </button>

            {/* Desktop Direct WhatsApp CTA */}
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-[42px] items-center gap-2 rounded-xl bg-whatsapp px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-whatsapp-hover md:inline-flex"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>WhatsApp Order</span>
            </a>

            {/* Mobile Hamburger Menu */}
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-silver/20 bg-white/[0.06] text-white transition-colors hover:bg-white/[0.12] lg:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
          >
            {/* Backdrop */}
            <motion.button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="absolute inset-0 cursor-pointer bg-black/65 backdrop-blur-xs"
            />

            {/* Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              className="dark-surface absolute inset-y-0 right-0 flex w-[84vw] max-w-sm flex-col border-l border-silver/15 bg-obsidian text-white shadow-2xl"
              style={{
                paddingTop: "env(safe-area-inset-top)",
                paddingBottom: "env(safe-area-inset-bottom)",
              }}
            >
              <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
                <Image
                  src="/images/logo-full.png"
                  alt="Gemora"
                  width={126}
                  height={53}
                  className="h-8 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-silver/20 bg-white/[0.06] text-white hover:bg-white/[0.12]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-4 py-6">
                <ul className="space-y-1.5">
                  {NAV_LINKS.map((link) => {
                    const active = isActive(link.href);
                    return (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          onNavigate={() => setMobileOpen(false)}
                          className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 text-base font-medium transition-colors ${
                            active
                              ? "border border-silver/30 bg-white/[0.1] text-white"
                              : "text-silver-soft hover:bg-white/[0.06] hover:text-white"
                          }`}
                        >
                          <span>{link.label}</span>
                          {active && (
                            <span
                              className="h-1.5 w-1.5 rounded-full bg-silver"
                              aria-hidden="true"
                            />
                          )}
                        </Link>
                      </li>
                    );
                  })}
                </ul>

                <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
                  <a
                    href={buildGeneralWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-5 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
                  >
                    <WhatsAppIcon className="h-4.5 w-4.5" />
                    <span>Chat & Order on WhatsApp</span>
                  </a>

                  <a
                    href={SITE_CONFIG.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl border border-silver/25 bg-white/[0.05] px-5 text-sm font-medium text-silver transition-colors hover:bg-white/[0.1] hover:text-white"
                  >
                    <FacebookIcon className="h-4 w-4" />
                    <span>Visit Our Facebook Page</span>
                  </a>
                </div>
              </nav>

              <div className="border-t border-white/10 px-5 py-4 text-xs text-silver-soft">
                <p className="font-medium text-silver">{SITE_CONFIG.whatsappDisplay}</p>
                <p className="mt-1">{SITE_CONFIG.hours}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
