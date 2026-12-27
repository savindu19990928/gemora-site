"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Copy,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from "lucide-react";
import { useInquiryBag } from "@/components/providers/AppProviders";
import { getActiveTier } from "@/lib/products";
import { formatPrice } from "@/lib/site-config";
import {
  buildBulkBagMessage,
  buildBulkBagWhatsAppUrl,
} from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";

export function InquiryBagDrawer() {
  const {
    items,
    isOpen,
    closeBag,
    updateQuantity,
    removeItem,
    clearBag,
    totalPieces,
    estimatedTotal,
  } = useInquiryBag();

  const [storeName, setStoreName] = useState("");
  const [city, setCity] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeBag();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeBag]);

  const handleCopy = async () => {
    const text = buildBulkBagMessage({
      items,
      storeName,
      city,
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const whatsappUrl = buildBulkBagWhatsAppUrl({
    items,
    storeName,
    city,
  });

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Wholesale Inquiry Bag"
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Close wholesale inquiry bag"
            onClick={closeBag}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="absolute inset-0 cursor-pointer bg-obsidian/65 backdrop-blur-xs"
          />

          {/* Slide-Over Panel */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="relative flex h-full w-full max-w-md flex-col bg-surface text-ink shadow-2xl"
            style={{
              paddingTop: "env(safe-area-inset-top)",
              paddingBottom: "env(safe-area-inset-bottom)",
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-obsidian text-white">
                  <ShoppingBag className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="font-display text-xl leading-none font-semibold text-ink">
                    Inquiry Bag
                  </h2>
                  <p className="mt-0.5 text-xs text-ink-muted tabular-nums">
                    {items.length} {items.length === 1 ? "style" : "styles"} ·{" "}
                    {totalPieces} pcs
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closeBag}
                aria-label="Close wholesale inquiry bag"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-border-subtle text-ink-muted transition-colors hover:border-border-strong hover:text-ink"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-mist text-steel">
                    <ShoppingBag className="h-7 w-7" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-semibold text-ink">
                    Your wholesale bag is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-ink-muted">
                    Add styles and pack quantities from the catalog to send one
                    organized bulk order inquiry directly to our WhatsApp desk.
                  </p>
                  <Link
                    href="/catalog"
                    onNavigate={closeBag}
                    className="mt-6 inline-flex min-h-[46px] items-center justify-center rounded-xl bg-obsidian px-6 text-sm font-semibold text-white transition-colors hover:bg-gunmetal"
                  >
                    Browse Wholesale Catalog
                  </Link>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-ink-muted uppercase">
                      Selected Packs
                    </span>
                    <button
                      type="button"
                      onClick={clearBag}
                      className="cursor-pointer text-xs font-medium text-ink-muted underline-offset-4 hover:text-ink hover:underline"
                    >
                      Clear all
                    </button>
                  </div>

                  <ul className="space-y-3.5">
                    {items.map((item) => {
                      const tier = getActiveTier(item.tiers, item.quantity);
                      const packs = Math.round(item.quantity / item.packSize);
                      const lineTotal = tier.unitPrice * item.quantity;

                      return (
                        <li
                          key={item.key}
                          className="flex gap-3.5 rounded-2xl border border-border-subtle bg-pearl/70 p-3"
                        >
                          <Link
                            href={`/catalog/${item.slug}`}
                            onNavigate={closeBag}
                            className="relative h-24 w-[72px] shrink-0 overflow-hidden rounded-xl bg-mist"
                          >
                            <Image
                              src={item.image}
                              alt={item.name}
                              fill
                              sizes="72px"
                              className="object-cover object-top"
                            />
                          </Link>

                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div>
                              <div className="flex items-start justify-between gap-2">
                                <Link
                                  href={`/catalog/${item.slug}`}
                                  onNavigate={closeBag}
                                  className="truncate text-sm font-semibold text-ink hover:text-steel"
                                >
                                  {item.name}
                                </Link>
                                <button
                                  type="button"
                                  onClick={() => removeItem(item.key)}
                                  aria-label={`Remove ${item.name} in ${item.color}`}
                                  className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-white hover:text-red-600"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>
                              <p className="mt-0.5 font-mono text-[11px] text-ink-muted">
                                {item.sku} · {item.color}
                              </p>
                            </div>

                            <div className="mt-2.5 flex items-center justify-between gap-2">
                              {/* Pack Stepper */}
                              <div className="inline-flex items-center rounded-lg border border-border-subtle bg-white">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(
                                      item.key,
                                      Math.max(item.moq, item.quantity - item.packSize)
                                    )
                                  }
                                  disabled={item.quantity <= item.moq}
                                  aria-label={`Decrease quantity for ${item.name}`}
                                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-mist disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                                <span className="min-w-[54px] px-1 text-center text-xs font-semibold tabular-nums text-ink">
                                  {item.quantity} pcs
                                </span>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateQuantity(
                                      item.key,
                                      item.quantity + item.packSize
                                    )
                                  }
                                  aria-label={`Increase quantity for ${item.name}`}
                                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-mist"
                                >
                                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>

                              <div className="text-right">
                                <p className="text-xs font-bold tabular-nums text-ink">
                                  {formatPrice(lineTotal)}
                                </p>
                                <p className="text-[10px] text-ink-muted tabular-nums">
                                  {formatPrice(tier.unitPrice)}/pc · {packs}p
                                </p>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Optional Buyer Context Fields */}
                  <div className="mt-5 space-y-3 rounded-2xl border border-border-subtle bg-mist/60 p-4">
                    <p className="font-mono text-[10px] font-semibold tracking-[0.14em] text-steel uppercase">
                      Optional Details for Faster Quote
                    </p>
                    <div>
                      <label
                        htmlFor="bag-store-name"
                        className="mb-1 block text-xs font-medium text-ink"
                      >
                        Boutique / Store Name
                      </label>
                      <input
                        id="bag-store-name"
                        type="text"
                        value={storeName}
                        onChange={(e) => setStoreName(e.target.value)}
                        placeholder="e.g. Atelier Nine Boutique"
                        className="w-full rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-steel focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="bag-city"
                        className="mb-1 block text-xs font-medium text-ink"
                      >
                        Delivery City & Country
                      </label>
                      <input
                        id="bag-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="e.g. Colombo, Sri Lanka"
                        className="w-full rounded-xl border border-border-subtle bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-steel focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Totals & WhatsApp Launch */}
            {items.length > 0 && (
              <div className="border-t border-border-subtle bg-surface px-5 py-4 shadow-[0_-6px_24px_rgba(14,18,27,0.06)]">
                <div className="mb-3.5 flex items-baseline justify-between">
                  <div>
                    <p className="text-xs font-medium text-ink-muted">
                      Estimated Wholesale Total
                    </p>
                    <p className="text-[11px] text-ink-muted tabular-nums">
                      {totalPieces} pieces across {items.length}{" "}
                      {items.length === 1 ? "line item" : "line items"} (excl.
                      freight)
                    </p>
                  </div>
                  <p className="font-display text-2xl font-bold tabular-nums text-ink">
                    {formatPrice(estimatedTotal)}
                  </p>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-5 text-sm font-semibold text-white shadow-md shadow-whatsapp/20 transition-colors hover:bg-whatsapp-hover"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Send Bulk Order on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopy}
                  className="mt-2.5 flex min-h-[42px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-border-subtle bg-pearl px-4 text-xs font-semibold text-ink transition-colors hover:border-border-strong hover:bg-mist"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-whatsapp" aria-hidden="true" />
                      <span>Order List Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-steel" aria-hidden="true" />
                      <span>Copy Formatted Order List</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
