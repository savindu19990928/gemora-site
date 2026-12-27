"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { RotateCcw, Search, SlidersHorizontal, X } from "lucide-react";
import {
  CATEGORIES,
  PRODUCTS,
  getStartingPrice,
  type CategorySlug,
} from "@/lib/products";
import { ProductCard } from "@/components/products/ProductCard";

type SortOption = "featured" | "price-asc" | "moq-asc" | "newest";

export function CatalogClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const paramCat = searchParams.get("category");
  const validParamCat = CATEGORIES.some((c) => c.slug === paramCat)
    ? (paramCat as CategorySlug)
    : "all";

  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("featured");
  const [readyOnly, setReadyOnly] = useState(false);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const selectedCategory: CategorySlug | "all" = validParamCat;

  const setCategory = (slug: CategorySlug | "all") => {
    const nextParams = new URLSearchParams(searchParams.toString());
    if (slug === "all") {
      nextParams.delete("category");
    } else {
      nextParams.set("category", slug);
    }
    const qs = nextParams.toString();
    router.replace(qs ? `/catalog?${qs}` : "/catalog", { scroll: false });
  };

  const resetFilters = () => {
    setQuery("");
    setSortBy("featured");
    setReadyOnly(false);
    setCategory("all");
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const list = PRODUCTS.filter((product) => {
      if (selectedCategory !== "all" && product.category !== selectedCategory) {
        return false;
      }
      if (readyOnly && product.stockStatus !== "Ready Stock") {
        return false;
      }
      if (q) {
        const haystack = [
          product.name,
          product.sku,
          product.categoryLabel,
          product.tagline,
          product.fabric,
          ...product.colors.map((c) => c.name),
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorted = [...list];
    switch (sortBy) {
      case "price-asc":
        sorted.sort((a, b) => getStartingPrice(a) - getStartingPrice(b));
        break;
      case "moq-asc":
        sorted.sort(
          (a, b) => a.moq - b.moq || getStartingPrice(a) - getStartingPrice(b)
        );
        break;
      case "newest":
        sorted.sort((a, b) => Number(Boolean(b.isNew)) - Number(Boolean(a.isNew)));
        break;
      default:
        sorted.sort(
          (a, b) =>
            Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
            Number(Boolean(b.isBestSeller)) - Number(Boolean(a.isBestSeller))
        );
    }
    return sorted;
  }, [query, selectedCategory, readyOnly, sortBy]);

  const hasActiveFilters =
    query.trim() !== "" ||
    selectedCategory !== "all" ||
    readyOnly ||
    sortBy !== "featured";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      {/* Sticky Filter Bar */}
      <div className="sticky top-[64px] z-20 -mx-4 mb-8 border-y border-border-subtle bg-pearl/95 px-4 py-3.5 backdrop-blur-md sm:top-[72px] sm:mx-0 sm:rounded-2xl sm:border sm:px-5 sm:shadow-sm">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Input + Mobile Filter Toggle */}
          <div className="flex items-center gap-2.5 lg:w-80">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search style, SKU, fabric..."
                aria-label="Search wholesale catalog"
                className="min-h-[44px] w-full rounded-xl border border-border-subtle bg-white py-2 pr-9 pl-10 text-sm text-ink placeholder:text-ink-muted/75 focus:border-steel focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer rounded-md p-1 text-ink-muted hover:text-ink"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen((v) => !v)}
              aria-expanded={mobileFiltersOpen}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border border-border-subtle bg-white px-3.5 text-xs font-semibold text-ink lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4 text-steel" aria-hidden="true" />
              <span>Filter</span>
            </button>
          </div>

          {/* Desktop Controls */}
          <div className="hidden items-center gap-3 lg:flex">
            <button
              type="button"
              onClick={() => setReadyOnly((v) => !v)}
              aria-pressed={readyOnly}
              className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border px-3.5 text-xs font-semibold transition-colors ${
                readyOnly
                  ? "border-whatsapp bg-whatsapp-tint text-whatsapp"
                  : "border-border-subtle bg-white text-ink hover:border-border-strong"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  readyOnly ? "bg-whatsapp" : "bg-border-strong"
                }`}
                aria-hidden="true"
              />
              Ready Stock Only
            </button>

            <div className="flex items-center gap-2">
              <label
                htmlFor="catalog-sort-desktop"
                className="text-xs font-medium text-ink-muted"
              >
                Sort:
              </label>
              <select
                id="catalog-sort-desktop"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="min-h-[42px] cursor-pointer rounded-xl border border-border-subtle bg-white px-3 text-xs font-semibold text-ink focus:border-steel focus:outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Lowest Price</option>
                <option value="moq-asc">Lowest MOQ</option>
                <option value="newest">New Arrivals</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile Expandable Sort / Ready Stock Drawer */}
        <AnimatePresence initial={false}>
          {mobileFiltersOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden lg:hidden"
            >
              <div className="mt-3 flex flex-col gap-2.5 border-t border-border-subtle pt-3 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => setReadyOnly((v) => !v)}
                  aria-pressed={readyOnly}
                  className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-4 text-xs font-semibold transition-colors ${
                    readyOnly
                      ? "border-whatsapp bg-whatsapp-tint text-whatsapp"
                      : "border-border-subtle bg-white text-ink"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      readyOnly ? "bg-whatsapp" : "bg-border-strong"
                    }`}
                    aria-hidden="true"
                  />
                  Ready Stock Only
                </button>

                <div className="flex items-center gap-2">
                  <label
                    htmlFor="catalog-sort-mobile"
                    className="shrink-0 text-xs font-medium text-ink-muted"
                  >
                    Sort by:
                  </label>
                  <select
                    id="catalog-sort-mobile"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="min-h-[44px] flex-1 cursor-pointer rounded-xl border border-border-subtle bg-white px-3 text-xs font-semibold text-ink focus:border-steel focus:outline-none"
                  >
                    <option value="featured">Featured</option>
                    <option value="price-asc">Lowest Price</option>
                    <option value="moq-asc">Lowest MOQ</option>
                    <option value="newest">New Arrivals</option>
                  </select>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Scrollable Category Pills */}
        <div
          className="no-scrollbar mt-3 flex items-center gap-2 overflow-x-auto pb-0.5"
          role="group"
          aria-label="Filter by wholesale category"
        >
          <button
            type="button"
            onClick={() => setCategory("all")}
            aria-pressed={selectedCategory === "all"}
            className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center rounded-full border px-4 text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === "all"
                ? "border-obsidian bg-obsidian text-white"
                : "border-border-subtle bg-white text-ink-muted hover:border-border-strong hover:text-ink"
            }`}
          >
            All Styles ({PRODUCTS.length})
          </button>

          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.slug;
            return (
              <button
                key={cat.slug}
                type="button"
                onClick={() => setCategory(cat.slug)}
                aria-pressed={active}
                className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center rounded-full border px-4 text-xs font-semibold whitespace-nowrap transition-colors ${
                  active
                    ? "border-obsidian bg-obsidian text-white"
                    : "border-border-subtle bg-white text-ink-muted hover:border-border-strong hover:text-ink"
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-ink-muted" aria-live="polite">
          Showing{" "}
          <span className="font-semibold text-ink tabular-nums">
            {filteredProducts.length}
          </span>{" "}
          {filteredProducts.length === 1 ? "wholesale style" : "wholesale styles"}
          {selectedCategory !== "all" && (
            <>
              {" "}
              in{" "}
              <span className="font-semibold text-ink">
                {CATEGORIES.find((c) => c.slug === selectedCategory)?.name}
              </span>
            </>
          )}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-steel underline-offset-4 hover:text-obsidian hover:underline"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Filters
          </button>
        )}
      </div>

      {/* Product Grid or Empty State */}
      {filteredProducts.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border-strong bg-surface px-6 py-20 text-center">
          <p className="font-display text-3xl font-semibold text-ink">
            No matching styles found
          </p>
          <p className="mt-2 max-w-md text-sm text-ink-muted">
            Try clearing your search keyword or switching to another wholesale
            category to view all available Gemora pieces.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl bg-obsidian px-6 text-sm font-semibold text-white transition-colors hover:bg-gunmetal"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Show All Wholesale Styles
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
