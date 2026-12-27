import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";
import { buildGeneralWhatsAppUrl } from "@/lib/whatsapp";

export default function NotFound() {
  return (
    <section className="dark-surface bg-obsidian-banner flex min-h-[75svh] items-center justify-center px-4 pt-24 pb-16 text-center text-white">
      <div className="mx-auto max-w-lg">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-silver/30 bg-white/[0.06] p-2.5">
          <Image
            src="/images/logo-crown.png"
            alt="Gemora"
            width={48}
            height={44}
            className="h-auto w-10 object-contain"
          />
        </div>
        <p className="font-mono text-xs font-semibold tracking-[0.2em] text-silver uppercase">
          404 · Page Not Found
        </p>
        <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
          This style has moved off the rack
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-silver-soft sm:text-base">
          The page or style link you requested is unavailable. Explore our live
          wholesale collection or message our WhatsApp team for assistance.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/catalog"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-white px-6 text-sm font-semibold text-obsidian transition-colors hover:bg-silver"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Catalog</span>
          </Link>
          <a
            href={buildGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-whatsapp px-6 text-sm font-semibold text-white transition-colors hover:bg-whatsapp-hover"
          >
            <WhatsAppIcon className="h-4.5 w-4.5" />
            <span>Ask on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
