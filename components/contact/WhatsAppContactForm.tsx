"use client";

import { useState, type FormEvent } from "react";
import { Check, Copy, AlertCircle } from "lucide-react";
import { CATEGORIES } from "@/lib/products";
import {
  buildContactInquiryMessage,
  buildContactInquiryWhatsAppUrl,
} from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/icons/BrandIcons";

const VOLUME_OPTIONS = [
  "12–25 pcs (Starter Test)",
  "25–50 pcs (Boutique Edit)",
  "50–150 pcs (Multi-Store)",
  "150+ pcs (Distributor / Private Label)",
] as const;

export function WhatsAppContactForm() {
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [location, setLocation] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([
    CATEGORIES[0].name,
  ]);
  const [volume, setVolume] = useState<string>(VOLUME_OPTIONS[0]);
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const toggleCategory = (catName: string) => {
    setSelectedCategories((prev) =>
      prev.includes(catName)
        ? prev.filter((item) => item !== catName)
        : [...prev, catName]
    );
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!name.trim()) nextErrors.name = "Please enter your full name.";
    if (!businessName.trim()) {
      nextErrors.businessName = "Please enter your boutique or company name.";
    }
    if (!location.trim()) {
      nextErrors.location = "Please share your delivery city and country.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const inquiryPayload = {
    name,
    businessName,
    location,
    categories: selectedCategories,
    volume,
    message,
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const url = buildContactInquiryWhatsAppUrl(inquiryPayload);
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(
        buildContactInquiryMessage(inquiryPayload)
      );
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const errorCount = Object.keys(errors).length;

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-border-subtle bg-surface p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6">
        <span className="font-mono text-[11px] font-semibold tracking-[0.15em] text-steel uppercase">
          WhatsApp Inquiry Builder
        </span>
        <h2 className="mt-1.5 font-display text-3xl font-semibold text-ink">
          Request Line Sheet & Wholesale Quote
        </h2>
        <p className="mt-1.5 text-sm text-ink-muted">
          Complete the quick details below to generate a structured WhatsApp
          message for our merchandising desk.
        </p>
      </div>

      {errorCount > 0 && (
        <div
          role="alert"
          className="mb-6 flex items-start gap-2.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600" aria-hidden="true" />
          <p>
            Please fix the {errorCount}{" "}
            {errorCount === 1 ? "highlighted field" : "highlighted fields"}{" "}
            below before opening WhatsApp.
          </p>
        </div>
      )}

      <div className="space-y-5">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-xs font-semibold text-ink"
            >
              Your Name <span className="text-red-600">*</span>
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors((prev) => ({ ...prev, name: "" }));
              }}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              placeholder="e.g. Amaya Perera"
              className={`min-h-[46px] w-full rounded-xl border bg-pearl px-3.5 text-sm text-ink placeholder:text-ink-muted/70 focus:bg-white focus:outline-none ${errors.name
                ? "border-red-400 focus:border-red-600"
                : "border-border-subtle focus:border-steel"
                }`}
            />
            {errors.name && (
              <p id="contact-name-error" className="mt-1 text-xs text-red-700">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-business"
              className="mb-1.5 block text-xs font-semibold text-ink"
            >
              Boutique / Company Name <span className="text-red-600">*</span>
            </label>
            <input
              id="contact-business"
              type="text"
              required
              value={businessName}
              onChange={(e) => {
                setBusinessName(e.target.value);
                if (errors.businessName)
                  setErrors((prev) => ({ ...prev, businessName: "" }));
              }}
              aria-invalid={Boolean(errors.businessName)}
              aria-describedby={
                errors.businessName ? "contact-business-error" : undefined
              }
              placeholder="e.g. Atelier Nine"
              className={`min-h-[46px] w-full rounded-xl border bg-pearl px-3.5 text-sm text-ink placeholder:text-ink-muted/70 focus:bg-white focus:outline-none ${errors.businessName
                ? "border-red-400 focus:border-red-600"
                : "border-border-subtle focus:border-steel"
                }`}
            />
            {errors.businessName && (
              <p id="contact-business-error" className="mt-1 text-xs text-red-700">
                {errors.businessName}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-location"
              className="mb-1.5 block text-xs font-semibold text-ink"
            >
              City & Country <span className="text-red-600">*</span>
            </label>
            <input
              id="contact-location"
              type="text"
              required
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                if (errors.location)
                  setErrors((prev) => ({ ...prev, location: "" }));
              }}
              aria-invalid={Boolean(errors.location)}
              aria-describedby={
                errors.location ? "contact-location-error" : undefined
              }
              placeholder="e.g. Colombo, Sri Lanka"
              className={`min-h-[46px] w-full rounded-xl border bg-pearl px-3.5 text-sm text-ink placeholder:text-ink-muted/70 focus:bg-white focus:outline-none ${errors.location
                ? "border-red-400 focus:border-red-600"
                : "border-border-subtle focus:border-steel"
                }`}
            />
            {errors.location && (
              <p id="contact-location-error" className="mt-1 text-xs text-red-700">
                {errors.location}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-volume"
              className="mb-1.5 block text-xs font-semibold text-ink"
            >
              Estimated Order Volume
            </label>
            <select
              id="contact-volume"
              value={volume}
              onChange={(e) => setVolume(e.target.value)}
              className="min-h-[46px] w-full cursor-pointer rounded-xl border border-border-subtle bg-pearl px-3.5 text-sm font-medium text-ink focus:border-steel focus:bg-white focus:outline-none"
            >
              {VOLUME_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Interested Categories Chips */}
        <div>
          <span className="mb-2 block text-xs font-semibold text-ink">
            Categories of Interest
          </span>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Interested wholesale categories">
            {CATEGORIES.map((cat) => {
              const selected = selectedCategories.includes(cat.name);
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => toggleCategory(cat.name)}
                  aria-pressed={selected}
                  className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border px-3.5 text-xs font-semibold transition-colors ${selected
                    ? "border-obsidian bg-obsidian text-white"
                    : "border-border-subtle bg-pearl text-ink-muted hover:border-border-strong hover:text-ink"
                    }`}
                >
                  {selected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                  <span>{cat.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Optional Requirements Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="mb-1.5 block text-xs font-semibold text-ink"
          >
            Message / Special Requirements
          </label>
          <textarea
            id="contact-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Share target delivery dates, preferred fabrics, sample requests, or private-label questions..."
            className="w-full rounded-xl border border-border-subtle bg-pearl px-3.5 py-3 text-sm text-ink placeholder:text-ink-muted/70 focus:border-steel focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-whatsapp px-6 text-sm font-semibold text-white shadow-lg shadow-whatsapp/20 transition-all hover:bg-whatsapp-hover active:scale-[0.99]"
        >
          <WhatsAppIcon className="h-5 w-5" />
          <span>Send Wholesale Inquiry on WhatsApp</span>
        </button>

        {/* Confirmation Banner + Copy Fallback */}
        {submittedUrl && (
          <div
            role="status"
            className="rounded-2xl border border-emerald-200 bg-whatsapp-tint p-4 text-sm text-emerald-950"
          >
            <p className="font-semibold">
              Your WhatsApp inquiry is ready!
            </p>
            <p className="mt-1 text-xs leading-relaxed text-emerald-900">
              If WhatsApp did not open automatically, use the direct link or
              copy the formatted message below.
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-whatsapp px-4 text-xs font-semibold text-white hover:bg-whatsapp-hover"
              >
                <WhatsAppIcon className="h-4 w-4" />
                Open WhatsApp Chat
              </a>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-xl border border-emerald-300 bg-white px-4 text-xs font-semibold text-emerald-950 hover:bg-emerald-50"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-whatsapp" aria-hidden="true" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    Copy Message Text
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </form>
  );
}
