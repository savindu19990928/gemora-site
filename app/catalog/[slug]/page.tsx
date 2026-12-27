import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageBanner } from "@/components/banners/PageBanner";
import { ProductDetailClient } from "@/components/products/ProductDetailClient";
import { ProductCard } from "@/components/products/ProductCard";
import {
  PRODUCTS,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/products";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Style Not Found" };
  }
  return {
    title: `${product.name} (${product.sku})`,
    description: `${product.tagline} Wholesale MOQ ${product.moq} pieces with progressive volume tiers and direct WhatsApp ordering.`,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <>
      <PageBanner
        compact
        eyebrow={`${product.categoryLabel} · ${product.sku}`}
        title={product.name}
        subtitle={product.tagline}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Catalog", href: "/catalog" },
          {
            label: product.categoryLabel,
            href: `/catalog?category=${product.category}`,
          },
          { label: product.name },
        ]}
        badges={[
          product.stockStatus,
          `MOQ ${product.moq} pcs`,
          `Pack of ${product.packSize}`,
        ]}
      />

      <ProductDetailClient product={product} />

      {/* Related Wholesale Styles */}
      <section className="border-t border-border-subtle bg-mist/65 py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-semibold tracking-[0.16em] text-steel uppercase">
                Complete the Edit
              </span>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-ink sm:text-4xl">
                Related Wholesale Styles
              </h2>
            </div>
            <Link
              href="/catalog"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-steel hover:text-obsidian"
            >
              <span>View Full Catalog</span>
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">
            {relatedProducts.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
