"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Check, Images, Plus } from "lucide-react";
import { getStartingPrice, type Product } from "@/lib/products";
import { formatPrice } from "@/lib/site-config";
import { useInquiryBag } from "@/components/providers/AppProviders";
import { buildProductOrderWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useInquiryBag();
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const startingPrice = getStartingPrice(product);
  const basePrice = product.tiers[0]?.unitPrice ?? startingPrice;
  const primaryImage = product.images[activeImageIdx] ?? product.images[0];
  const secondaryImage = product.images[1] ?? product.images[0];

  const handleQuickAdd = () => {
    addItem(
      {
        productId: product.id,
        slug: product.slug,
        sku: product.sku,
        name: product.name,
        image: product.images[0].src,
        color: product.colors[0]?.name ?? "Standard",
        quantity: product.moq,
        packSize: product.packSize,
        moq: product.moq,
        tiers: product.tiers,
      },
      false
    );
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1600);
  };

  const quickWhatsAppUrl = buildProductOrderWhatsAppUrl({
    sku: product.sku,
    name: product.name,
    color: product.colors[0]?.name ?? "Standard",
    quantity: product.moq,
    packSize: product.packSize,
    packRatio: product.packRatio,
    tiers: product.tiers,
  });

  const stockBadgeClass =
    product.stockStatus === "Ready Stock"
      ? "bg-white/92 text-obsidian"
      : product.stockStatus === "Low Stock"
        ? "bg-amber-50/95 text-amber-900 border border-amber-200/70"
        : "bg-slate-900/85 text-white";

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-surface transition-all duration-300 hover:border-border-strong hover:shadow-xl hover:shadow-obsidian/[0.06]">
      {/* 3:4 Portrait Image Frame */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EAECEF]">
        <Link
          href={`/catalog/${product.slug}`}
          className="block h-full w-full"
          aria-label={`View wholesale details for ${product.name}`}
        >
          <Image
            src={primaryImage.src}
            alt={primaryImage.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className="object-cover object-top transition-all duration-500 group-hover:scale-[1.03]"
          />
          {/* Subtle secondary look crossfade on desktop hover when showing index 0 */}
          {activeImageIdx === 0 && secondaryImage.src !== primaryImage.src && (
            <Image
              src={secondaryImage.src}
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
              className="hidden object-cover object-top opacity-0 transition-opacity duration-500 group-hover:opacity-100 lg:block"
            />
          )}
        </Link>

        {/* Top Badges */}
        <div className="pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-2">
          <div className="flex flex-col items-start gap-1.5">
            {product.badge && (
              <span className="inline-flex items-center rounded-full bg-obsidian/90 px-2.5 py-1 text-[10px] font-semibold tracking-[0.06em] text-white uppercase backdrop-blur-xs">
                {product.badge}
              </span>
            )}
            <span
              className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-medium backdrop-blur-xs ${stockBadgeClass}`}
            >
              {product.stockStatus}
            </span>
          </div>

          <span className="inline-flex shrink-0 items-center rounded-full border border-silver/40 bg-white/92 px-2.5 py-1 font-mono text-[10px] font-semibold text-obsidian backdrop-blur-xs">
            MOQ {product.moq}
          </span>
        </div>

        {/* Bottom Gallery Count Pill & Mini Switcher Dots */}
        <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 rounded-full bg-obsidian/75 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-xs">
            <Images className="h-3 w-3" aria-hidden="true" />
            {product.images.length} Photos
          </span>

          <div
            className="flex items-center gap-1 rounded-full bg-white/85 px-2 py-1 backdrop-blur-xs"
            role="group"
            aria-label={`Preview photos for ${product.name}`}
          >
            {product.images.slice(0, 5).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveImageIdx(idx)}
                aria-label={`Show photo ${idx + 1} of ${product.images.length}`}
                aria-pressed={activeImageIdx === idx}
                className={`h-2 cursor-pointer rounded-full transition-all ${
                  activeImageIdx === idx
                    ? "w-4 bg-obsidian"
                    : "w-2 bg-steel/35 hover:bg-steel/70"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-medium tracking-wider text-steel uppercase">
            {product.sku}
          </span>
          <span className="text-[11px] font-medium text-ink-muted">
            Pack of {product.packSize}
          </span>
        </div>

        <Link
          href={`/catalog/${product.slug}`}
          className="mt-1.5 font-display text-[1.35rem] leading-snug font-semibold text-ink transition-colors hover:text-steel"
        >
          {product.name}
        </Link>

        {/* Colorway Swatches */}
        <div className="mt-2.5 flex items-center gap-1.5">
          {product.colors.map((color) => (
            <span
              key={color.name}
              title={color.name}
              className="h-3.5 w-3.5 rounded-full border border-border-strong/80 shadow-inner"
              style={{ backgroundColor: color.hex }}
            />
          ))}
          <span className="ml-1 truncate text-[11px] text-ink-muted">
            {product.colors.length} colorways
          </span>
        </div>

        {/* Wholesale Tiered Price */}
        <div className="mt-auto pt-4">
          <div className="flex items-baseline justify-between border-t border-border-subtle pt-3">
            <div>
              <span className="block text-[11px] font-medium text-ink-muted">
                Tiered wholesale
              </span>
              <p className="text-base font-bold tabular-nums text-ink">
                From {formatPrice(startingPrice)}{" "}
                <span className="text-xs font-normal text-ink-muted">/ pc</span>
              </p>
            </div>
            <span className="text-[11px] font-medium tabular-nums text-ink-muted">
              Base {formatPrice(basePrice)}
            </span>
          </div>

          {/* Action Buttons (44px min tap targets) */}
          <div className="mt-3.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={handleQuickAdd}
              className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3 text-xs font-semibold transition-all duration-200 active:scale-[0.98] ${
                justAdded
                  ? "border-whatsapp bg-whatsapp-tint text-whatsapp"
                  : "border-border-strong bg-pearl text-ink hover:border-obsidian hover:bg-obsidian hover:text-white"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add Bag</span>
                </>
              )}
            </button>

            <a
              href={quickWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-whatsapp px-3 text-xs font-semibold text-white transition-colors hover:bg-whatsapp-hover active:scale-[0.98]"
            >
              <WhatsAppIcon className="h-4 w-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}
