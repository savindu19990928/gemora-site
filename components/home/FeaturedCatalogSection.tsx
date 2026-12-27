"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/lib/products";
import { ProductCard } from "@/components/products/ProductCard";

type FeaturedTab = "featured" | "new" | "bestsellers" | "ready";

const TABS: { id: FeaturedTab; label: string }[] = [
  { id: "featured", label: "All Featured" },
  { id: "new", label: "New Arrivals" },
  { id: "bestsellers", label: "Best Sellers" },
  { id: "ready", label: "Ready Stock" },
];

export function FeaturedCatalogSection() {
  const [activeTab, setActiveTab] = useState<FeaturedTab>("featured");

  const visibleProducts = useMemo(() => {
    switch (activeTab) {
      case "new":
        return PRODUCTS.filter((p) => p.isNew).slice(0, 8);
      case "bestsellers":
        return PRODUCTS.filter((p) => p.isBestSeller).slice(0, 8);
      case "ready":
        return PRODUCTS.filter((p) => p.stockStatus === "Ready Stock").slice(
          0,
          8
        );
      default:
        return PRODUCTS.filter((p) => p.featured).slice(0, 8);
    }
  }, [activeTab]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="font-mono text-xs font-semibold tracking-[0.16em] text-steel uppercase">
            Curated Wholesale Edit
          </span>
          <h2 className="mt-2 font-display text-3xl leading-tight font-semibold text-ink sm:text-4xl lg:text-5xl">
            Featured Boutique Styles
          </h2>
          <p className="mt-2 max-w-xl text-sm text-ink-muted sm:text-base">
            Every style offers progressive volume pricing and 4–5 studio photos.
            Select packs directly to inquire on WhatsApp.
          </p>
        </div>

        {/* Filter Tabs with smooth sliding pill */}
        <div
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-2xl border border-border-subtle bg-mist p-1.5"
          role="tablist"
          aria-label="Filter featured wholesale products"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-[38px] shrink-0 cursor-pointer rounded-xl px-4 text-xs font-semibold whitespace-nowrap transition-colors ${active ? "text-white" : "text-ink-muted hover:text-ink"
                  }`}
              >
                {active && (
                  <motion.span
                    layoutId="featured-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-obsidian shadow-xs"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Responsive Product Grid */}
      <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {visibleProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* View All Link */}
      <div className="mt-12 text-center">
        <Link
          href="/catalog"
          className="group inline-flex min-h-[50px] items-center justify-center gap-2 rounded-xl bg-obsidian px-8 text-sm font-semibold text-white shadow-md transition-all hover:bg-gunmetal active:scale-[0.98]"
        >
          <span>View All {PRODUCTS.length} Wholesale Styles</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>
    </section>
  );
}
