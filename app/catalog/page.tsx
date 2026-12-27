import type { Metadata } from "next";
import { Suspense } from "react";
import { PageBanner } from "@/components/banners/PageBanner";
import { CatalogClient } from "@/components/products/CatalogClient";
import { PRODUCTS } from "@/lib/products";

export const metadata: Metadata = {
  title: "Wholesale Catalog",
  description:
    "Browse Gemora's curated wholesale clothing catalog featuring tailored co-ords, liquid satin dresses, structured outerwear, resortwear, and capsule pieces with tiered pricing and WhatsApp ordering.",
};

function CatalogSkeleton() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 h-28 animate-pulse rounded-2xl bg-mist" />
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="overflow-hidden rounded-2xl border border-border-subtle bg-surface"
          >
            <div className="aspect-[3/4] animate-pulse bg-mist" />
            <div className="space-y-3 p-5">
              <div className="h-3 w-20 animate-pulse rounded bg-mist" />
              <div className="h-6 w-3/4 animate-pulse rounded bg-mist" />
              <div className="h-10 w-full animate-pulse rounded-xl bg-mist" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <>
      <PageBanner
        eyebrow="B2B Wholesale Lookbook"
        title="Wholesale Collection"
        highlightWord="Collection"
        subtitle="Explore our audited small-batch styles with multi-angle studio galleries, transparent tiered pricing, and one-tap WhatsApp order confirmation."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Catalog" },
        ]}
        badges={[
          `${PRODUCTS.length} Curated Styles`,
          "MOQ from 12 pcs",
          "WhatsApp Direct Ordering",
        ]}
      />

      <Suspense fallback={<CatalogSkeleton />}>
        <CatalogClient />
      </Suspense>
    </>
  );
}
