"use client";

import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const prefersReduced = useReducedMotion();

  // Hide on mobile product detail pages so it never overlaps the sticky order bar
  const isProductDetail =
    pathname.startsWith("/catalog/") && pathname !== "/catalog/";

  return (
    <motion.a
      href={buildGeneralWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Gemora wholesale team on WhatsApp"
      initial={prefersReduced ? false : { opacity: 0, scale: 0.85, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.45, delay: 0.8 }}
      className={`fixed right-5 bottom-5 z-30 min-h-[48px] items-center gap-2.5 rounded-full bg-whatsapp px-4 py-3 text-sm font-semibold text-white shadow-xl shadow-obsidian/25 ring-2 ring-white/80 transition-all duration-200 hover:bg-whatsapp-hover hover:shadow-2xl active:scale-95 ${
        isProductDetail ? "hidden lg:inline-flex" : "inline-flex"
      }`}
      style={{ marginBottom: "env(safe-area-inset-bottom)" }}
    >
      <WhatsAppIcon className="h-5 w-5" />
      <span className="hidden sm:inline">Order on WhatsApp</span>
    </motion.a>
  );
}
