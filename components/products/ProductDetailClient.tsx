"use client";

import { useEffect, useLayoutEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Copy,
  Maximize2,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
  X,
} from "lucide-react";
import { getActiveTier, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/site-config";
import {
  buildProductOrderMessage,
  buildProductOrderWhatsAppUrl,
} from "@/lib/whatsapp";
import { useInquiryBag } from "@/components/providers/AppProviders";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";

interface ProductDetailClientProps {
  product: Product;
}

export function ProductDetailClient({ product }: ProductDetailClientProps) {
  const { addItem } = useInquiryBag();

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? "Standard"
  );
  const [quantity, setQuantity] = useState(product.moq);
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<string>("fabric");

  const activeImage = product.images[activeImageIdx] ?? product.images[0];
  const activeTier = getActiveTier(product.tiers, quantity);
  const totalPacks = Math.round(quantity / product.packSize);
  const subtotal = activeTier.unitPrice * quantity;

  const basePacks = Math.round(product.moq / product.packSize);
  const quickPackOptions = [
    { packs: basePacks, qty: product.moq },
    { packs: basePacks * 2, qty: product.moq * 2 },
    { packs: basePacks * 4, qty: product.moq * 4 },
  ];

  // Reset transient lightbox overlay when hidden by Next.js <Activity>
  useLayoutEffect(() => {
    return () => setLightboxOpen(false);
  }, []);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxOpen(false);
      if (e.key === "ArrowRight") {
        setActiveImageIdx((i) => (i + 1) % product.images.length);
      }
      if (e.key === "ArrowLeft") {
        setActiveImageIdx(
          (i) => (i - 1 + product.images.length) % product.images.length
        );
      }
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxOpen, product.images.length]);

  const goPrev = () => {
    setActiveImageIdx(
      (i) => (i - 1 + product.images.length) % product.images.length
    );
  };

  const goNext = () => {
    setActiveImageIdx((i) => (i + 1) % product.images.length);
  };

  const orderParams = {
    sku: product.sku,
    name: product.name,
    color: selectedColor,
    quantity,
    packSize: product.packSize,
    packRatio: product.packRatio,
    tiers: product.tiers,
    note,
  };

  const whatsappUrl = buildProductOrderWhatsAppUrl(orderParams);

  const handleAddToBag = (openDrawer = false) => {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        sku: product.sku,
        name: product.name,
        image: product.images[0].src,
        color: selectedColor,
        quantity,
        packSize: product.packSize,
        moq: product.moq,
        tiers: product.tiers,
      },
      openDrawer
    );
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildProductOrderMessage(orderParams));
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const specSections = [
    {
      id: "fabric",
      title: "Fabric & Craftsmanship",
      content: `${product.fabric}. Care instructions: ${product.care}. Individually finished with reinforced stitching, clean interior binding, and steam-pressed before packing.`,
    },
    {
      id: "ratio",
      title: "Standard Size Pack Ratio",
      content: `Each wholesale pack contains ${product.packSize} pieces graded as ${product.packRatio}. Custom size ratios are available on orders of 36+ pieces per style via WhatsApp.`,
    },
    {
      id: "shipping",
      title: "Dispatch & Shipping Lead Time",
      content: `${product.dispatchTime} for confirmed orders. Local courier and international air/sea freight quotes are shared directly via WhatsApp prior to invoice confirmation.`,
    },
    {
      id: "private-label",
      title: "Private Label & Bulk Customization",
      content:
        "Custom woven neck labels, brand hangtags, and bespoke colorway dyeing can be arranged starting from 120–200 pieces depending on silhouette. Ask our WhatsApp merchandising desk for lead times.",
    },
  ];

  return (
    <div className="pb-24 lg:pb-0">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Multi-Image Studio Gallery */}
          <div className="lg:col-span-6">
            <div className="lg:sticky lg:top-24">
              {/* Primary 3:4 Gallery Stage */}
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-3xl border border-border-subtle bg-[#EAECEF] shadow-sm">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeImage.src + activeImageIdx}
                    initial={{ opacity: 0.25, scale: 1.015 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.25 }}
                    transition={{ duration: 0.28 }}
                    className="relative h-full w-full"
                  >
                    <Image
                      src={activeImage.src}
                      alt={activeImage.alt}
                      fill
                      preload={activeImageIdx === 0}
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Prev / Next Gallery Arrows */}
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous product photo"
                  className="absolute top-1/2 left-3 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-silver/40 bg-white/90 text-obsidian shadow-md backdrop-blur-xs transition-colors hover:bg-white"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next product photo"
                  className="absolute top-1/2 right-3 inline-flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-silver/40 bg-white/90 text-obsidian shadow-md backdrop-blur-xs transition-colors hover:bg-white"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>

                {/* Top Right Counter & Zoom Button */}
                <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
                  <span className="rounded-full bg-obsidian/80 px-3 py-1.5 font-mono text-[11px] font-medium text-white backdrop-blur-xs tabular-nums">
                    {activeImageIdx + 1} / {product.images.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open full-screen photo view"
                    className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/90 text-obsidian shadow-sm backdrop-blur-xs transition-colors hover:bg-white"
                  >
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {/* Bottom Caption */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-obsidian/70 via-obsidian/20 to-transparent px-4 pt-10 pb-3.5">
                  <p className="text-xs font-medium text-white">
                    {activeImage.caption}
                  </p>
                </div>
              </div>

              {/* Thumbnail Strip */}
              <div
                className="no-scrollbar mt-3.5 flex gap-2.5 overflow-x-auto pb-1"
                role="group"
                aria-label="Product photo thumbnails"
              >
                {product.images.map((img, idx) => {
                  const selected = idx === activeImageIdx;
                  return (
                    <button
                      key={`${img.src}-${idx}`}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      aria-label={`View photo ${idx + 1}: ${img.caption}`}
                      aria-pressed={selected}
                      className={`relative aspect-[3/4] w-[72px] shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 bg-[#EAECEF] transition-all sm:w-20 ${selected
                        ? "border-obsidian ring-2 ring-obsidian/15"
                        : "border-transparent opacity-70 hover:opacity-100"
                        }`}
                    >
                      <Image
                        src={img.src}
                        alt=""
                        fill
                        sizes="80px"
                        className="object-cover object-top"
                      />
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-ink-muted">
                Note: Multiple curated studio lookbook photos illustrate drape,
                silhouette, and capsule coordination for wholesale preview.
              </p>
            </div>
          </div>

          {/* Right Column: Wholesale Configuration & WhatsApp Order Desk */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-border-subtle bg-surface p-5 shadow-sm sm:p-8">
              {/* Top Meta Badges */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-mist px-3 py-1 font-mono text-[11px] font-semibold text-steel uppercase">
                  {product.sku}
                </span>
                <span className="rounded-full border border-emerald-200 bg-whatsapp-tint px-3 py-1 text-xs font-semibold text-whatsapp">
                  {product.stockStatus}
                </span>
                {product.badge && (
                  <span className="rounded-full bg-obsidian px-3 py-1 text-xs font-semibold text-white">
                    {product.badge}
                  </span>
                )}
              </div>

              <h2 className="mt-4 font-display text-3xl leading-tight font-semibold text-ink sm:text-4xl">
                {product.name}
              </h2>
              <p className="mt-2 text-base font-medium text-steel">
                {product.tagline}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                {product.description}
              </p>

              {/* Tiered Wholesale Pricing Grid */}
              <div className="mt-6">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-steel uppercase">
                    Progressive Wholesale Tiers
                  </span>
                  <span className="text-xs text-ink-muted">
                    Pack of {product.packSize} pcs
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {product.tiers.map((tier) => {
                    const isActive = tier.minQty === activeTier.minQty;
                    const rangeLabel = tier.maxQty
                      ? `${tier.minQty}–${tier.maxQty} pcs`
                      : `${tier.minQty}+ pcs`;
                    return (
                      <button
                        key={tier.minQty}
                        type="button"
                        onClick={() => setQuantity(tier.minQty)}
                        className={`cursor-pointer rounded-2xl border p-3 text-left transition-all sm:p-4 ${isActive
                          ? "border-obsidian bg-obsidian text-white shadow-md"
                          : "border-border-subtle bg-pearl text-ink hover:border-border-strong"
                          }`}
                      >
                        <span
                          className={`block font-mono text-[11px] tabular-nums ${isActive ? "text-silver" : "text-ink-muted"
                            }`}
                        >
                          {rangeLabel}
                        </span>
                        <span className="mt-1 block text-lg font-bold tabular-nums sm:text-xl">
                          {formatPrice(tier.unitPrice)}
                        </span>
                        <span
                          className={`text-[11px] ${isActive ? "text-silver-soft" : "text-ink-muted"
                            }`}
                        >
                          per piece
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Colorway Selector */}
              <div className="mt-6">
                <span className="mb-2.5 block font-mono text-[11px] font-semibold tracking-[0.14em] text-steel uppercase">
                  Colorway:{" "}
                  <span className="font-sans font-semibold text-ink normal-case">
                    {selectedColor}
                  </span>
                </span>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => {
                    const active = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color.name)}
                        aria-pressed={active}
                        className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-all ${active
                          ? "border-obsidian bg-obsidian/5 text-obsidian ring-1 ring-obsidian"
                          : "border-border-subtle bg-white text-ink-muted hover:border-border-strong hover:text-ink"
                          }`}
                      >
                        <span
                          className="h-4 w-4 rounded-full border border-border-strong"
                          style={{ backgroundColor: color.hex }}
                          aria-hidden="true"
                        />
                        <span>{color.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Pack & Quantity Calculator */}
              <div className="mt-6 rounded-2xl border border-border-subtle bg-mist/60 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="block font-mono text-[11px] font-semibold tracking-[0.14em] text-steel uppercase">
                      Quantity ({product.packSize} pcs / pack)
                    </span>
                    <span className="text-xs text-ink-muted">
                      Minimum order: {product.moq} pcs ({basePacks} packs)
                    </span>
                  </div>

                  {/* Stepper */}
                  <div className="inline-flex items-center rounded-xl border border-border-strong bg-white">
                    <button
                      type="button"
                      onClick={() =>
                        setQuantity((q) => Math.max(product.moq, q - product.packSize))
                      }
                      disabled={quantity <= product.moq}
                      aria-label="Remove one pack"
                      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-mist disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <div className="min-w-[84px] px-2 text-center">
                      <span className="block text-sm font-bold tabular-nums text-ink">
                        {quantity} pcs
                      </span>
                      <span className="block text-[10px] text-ink-muted tabular-nums">
                        {totalPacks} {totalPacks === 1 ? "pack" : "packs"}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + product.packSize)}
                      aria-label="Add one pack"
                      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-ink transition-colors hover:bg-mist"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                {/* Quick Pack Chips */}
                <div className="mt-3 flex flex-wrap gap-2">
                  {quickPackOptions.map((opt) => (
                    <button
                      key={opt.qty}
                      type="button"
                      onClick={() => setQuantity(opt.qty)}
                      className={`min-h-[34px] cursor-pointer rounded-lg border px-3 text-xs font-semibold tabular-nums transition-colors ${quantity === opt.qty
                        ? "border-obsidian bg-obsidian text-white"
                        : "border-border-subtle bg-white text-ink-muted hover:border-border-strong hover:text-ink"
                        }`}
                    >
                      {opt.packs} Packs ({opt.qty} pcs)
                    </button>
                  ))}
                </div>

                {/* Live Subtotal Summary */}
                <div className="mt-4 flex items-baseline justify-between border-t border-border-subtle pt-3">
                  <span className="text-xs font-medium text-ink-muted">
                    Est. Wholesale Subtotal ({formatPrice(activeTier.unitPrice)} / pc)
                  </span>
                  <span className="font-display text-2xl font-bold tabular-nums text-ink">
                    {formatPrice(subtotal)}
                  </span>
                </div>
              </div>

              {/* Optional Note */}
              <div className="mt-4">
                <label
                  htmlFor="product-order-note"
                  className="mb-1.5 block text-xs font-medium text-ink-muted"
                >
                  Optional Order Note (e.g., preferred delivery window or custom ratio)
                </label>
                <input
                  id="product-order-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Add notes to include in your WhatsApp message..."
                  className="min-h-[44px] w-full rounded-xl border border-border-subtle bg-pearl px-3.5 text-sm text-ink placeholder:text-ink-muted/70 focus:border-steel focus:bg-white focus:outline-none"
                />
              </div>

              {/* Primary WhatsApp & Bag Actions */}
              <div className="mt-5 space-y-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[52px] w-full items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-6 text-sm font-semibold text-white shadow-lg shadow-whatsapp/20 transition-all hover:bg-whatsapp-hover active:scale-[0.99]"
                >
                  <WhatsAppIcon className="h-5 w-5" />
                  <span>Order This Style on WhatsApp</span>
                </a>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <button
                    type="button"
                    onClick={() => handleAddToBag(true)}
                    className="flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-obsidian bg-obsidian px-4 text-xs font-semibold text-white transition-colors hover:bg-gunmetal"
                  >
                    {addedFeedback ? (
                      <>
                        <Check className="h-4 w-4 text-[#34D399]" aria-hidden="true" />
                        <span>Added to Inquiry Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                        <span>Add to Wholesale Bag</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleCopy}
                    className="flex min-h-[46px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-border-strong bg-white px-4 text-xs font-semibold text-ink transition-colors hover:bg-mist"
                  >
                    {copied ? (
                      <>
                        <Check className="h-4 w-4 text-whatsapp" aria-hidden="true" />
                        <span>Details Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4 text-steel" aria-hidden="true" />
                        <span>Copy Inquiry Details</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Wholesale Reassurance Strip */}
              <div className="mt-6 grid grid-cols-1 gap-3 border-t border-border-subtle pt-5 sm:grid-cols-3">
                <div className="flex items-center gap-2 text-xs text-ink-muted">
                  <Truck className="h-4 w-4 shrink-0 text-steel" aria-hidden="true" />
                  <span>{product.dispatchTime}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-ink-muted">
                  <Package className="h-4 w-4 shrink-0 text-steel" aria-hidden="true" />
                  <span>Steamed & Individually Sleeved</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-ink-muted">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-steel" aria-hidden="true" />
                  <span>3-Point Quality Audited</span>
                </div>
              </div>

              {/* Product Specification Accordions */}
              <div className="mt-6 divide-y divide-border-subtle border-y border-border-subtle">
                {specSections.map((section) => {
                  const isOpen = openAccordion === section.id;
                  return (
                    <div key={section.id}>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenAccordion(isOpen ? "" : section.id)
                        }
                        aria-expanded={isOpen}
                        aria-controls={`spec-${section.id}`}
                        className="flex min-h-[50px] w-full cursor-pointer items-center justify-between gap-4 py-3 text-left text-sm font-semibold text-ink transition-colors hover:text-steel"
                      >
                        <span>{section.title}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-steel transition-transform duration-200 ${isOpen ? "rotate-180" : ""
                            }`}
                          aria-hidden="true"
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            id={`spec-${section.id}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden"
                          >
                            <p className="pb-4 text-sm leading-relaxed text-ink-muted">
                              {section.content}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Order Bar */}
      <div
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-white/95 px-4 py-3 shadow-[0_-8px_24px_rgba(14,18,27,0.08)] backdrop-blur-md lg:hidden"
        style={{ paddingBottom: "calc(0.75rem + env(safe-area-inset-bottom))" }}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-bold tabular-nums text-ink">
              {formatPrice(activeTier.unitPrice)}{" "}
              <span className="text-xs font-normal text-ink-muted">/ pc</span>
            </p>
            <p className="truncate text-[11px] text-ink-muted tabular-nums">
              {quantity} pcs · Est. {formatPrice(subtotal)}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => handleAddToBag(false)}
              aria-label="Add to wholesale inquiry bag"
              className="inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-xl border border-obsidian bg-pearl text-obsidian transition-colors hover:bg-mist"
            >
              {addedFeedback ? (
                <Check className="h-5 w-5 text-whatsapp" aria-hidden="true" />
              ) : (
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-whatsapp px-4 text-xs font-semibold text-white shadow-sm hover:bg-whatsapp-hover"
            >
              <WhatsAppIcon className="h-4.5 w-4.5" />
              <span>WhatsApp Order</span>
            </a>
          </div>
        </div>
      </div>

      {/* Full-Screen Accessible Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-obsidian/94 p-4 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${product.name} full-screen photo gallery`}
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close full-screen photo view"
              className="absolute top-4 right-4 z-10 inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="absolute left-4 z-10 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronLeft className="h-6 w-6" aria-hidden="true" />
            </button>

            <div className="relative flex max-h-[88svh] w-full max-w-2xl flex-col items-center">
              <div className="relative aspect-[3/4] max-h-[78svh] w-auto overflow-hidden rounded-2xl bg-[#EAECEF]">
                <Image
                  src={activeImage.src}
                  alt={activeImage.alt}
                  width={864}
                  height={1152}
                  className="h-full max-h-[78svh] w-auto object-contain"
                />
              </div>
              <p className="mt-3 text-center text-sm text-silver">
                {activeImageIdx + 1} / {product.images.length} —{" "}
                {activeImage.caption}
              </p>
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="absolute right-4 z-10 inline-flex h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
            >
              <ChevronRight className="h-6 w-6" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
