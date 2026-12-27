import { SITE_CONFIG, formatPrice } from "./site-config";
import type { PriceTier } from "./products";
import { getActiveTier } from "./products";

function toWaUrl(message: string): string {
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;
}

export function buildGeneralWhatsAppUrl(
  customMessage?: string
): string {
  const text =
    customMessage ??
    `Hello ${SITE_CONFIG.name} Wholesale Team,\n\nI would like to browse your latest seasonal line sheet and discuss wholesale pricing and availability.`;
  return toWaUrl(text);
}

export interface ProductOrderParams {
  sku: string;
  name: string;
  color: string;
  quantity: number;
  packSize: number;
  packRatio: string;
  tiers: PriceTier[];
  note?: string;
}

export function buildProductOrderMessage(params: ProductOrderParams): string {
  const tier = getActiveTier(params.tiers, params.quantity);
  const packs = Math.round(params.quantity / params.packSize);
  const subtotal = tier.unitPrice * params.quantity;

  const lines = [
    `Hello ${SITE_CONFIG.name} Wholesale Team,`,
    ``,
    `I would like to place a wholesale order inquiry for:`,
    `• Style: ${params.name}`,
    `• SKU: ${params.sku}`,
    `• Colorway: ${params.color}`,
    `• Quantity: ${params.quantity} pcs (${packs} ${packs === 1 ? "pack" : "packs"} of ${params.packSize})`,
    `• Size Ratio: ${params.packRatio}`,
    `• Tier Price: ${formatPrice(tier.unitPrice)} / pc`,
    `• Est. Subtotal: ${formatPrice(subtotal)}`,
  ];

  if (params.note && params.note.trim().length > 0) {
    lines.push(`• Notes: ${params.note.trim()}`);
  }

  lines.push(
    ``,
    `Please confirm current stock availability, shipping cost, and payment details. Thank you!`
  );

  return lines.join("\n");
}

export function buildProductOrderWhatsAppUrl(
  params: ProductOrderParams
): string {
  return toWaUrl(buildProductOrderMessage(params));
}

export interface BulkBagItemInput {
  sku: string;
  name: string;
  color: string;
  quantity: number;
  packSize: number;
  tiers: PriceTier[];
}

export interface BulkBagMessageParams {
  items: BulkBagItemInput[];
  storeName?: string;
  city?: string;
}

export function buildBulkBagMessage(params: BulkBagMessageParams): string {
  if (params.items.length === 0) {
    return `Hello ${SITE_CONFIG.name} Wholesale Team, I would like to request your latest wholesale catalog and order terms.`;
  }

  let totalPieces = 0;
  let grandTotal = 0;

  const itemLines = params.items.map((item, idx) => {
    const tier = getActiveTier(item.tiers, item.quantity);
    const subtotal = tier.unitPrice * item.quantity;
    const packs = Math.round(item.quantity / item.packSize);
    totalPieces += item.quantity;
    grandTotal += subtotal;
    return `${idx + 1}. ${item.name} (${item.sku})\n   Color: ${item.color} | Qty: ${item.quantity} pcs (${packs} packs) | ${formatPrice(tier.unitPrice)}/pc = ${formatPrice(subtotal)}`;
  });

  const lines = [
    `Hello ${SITE_CONFIG.name} Wholesale Team,`,
    ``,
    `Here is my wholesale inquiry list:`,
    ``,
    ...itemLines,
    ``,
    `Total Quantity: ${totalPieces} pcs`,
    `Estimated Total: ${formatPrice(grandTotal)}`,
  ];

  if (params.storeName?.trim()) {
    lines.push(`Boutique / Company: ${params.storeName.trim()}`);
  }
  if (params.city?.trim()) {
    lines.push(`Delivery City / Country: ${params.city.trim()}`);
  }

  lines.push(
    ``,
    `Please share final stock confirmation, lead time, freight quote, and invoice details. Thank you!`
  );

  return lines.join("\n");
}

export function buildBulkBagWhatsAppUrl(
  params: BulkBagMessageParams
): string {
  return toWaUrl(buildBulkBagMessage(params));
}

export interface ContactInquiryParams {
  name: string;
  businessName: string;
  location: string;
  categories: string[];
  volume: string;
  message?: string;
}

export function buildContactInquiryMessage(
  params: ContactInquiryParams
): string {
  const lines = [
    `Hello ${SITE_CONFIG.name} Wholesale Desk,`,
    ``,
    `New Wholesale Buyer Inquiry:`,
    `• Name: ${params.name.trim()}`,
    `• Boutique / Company: ${params.businessName.trim()}`,
    `• City / Country: ${params.location.trim()}`,
    `• Est. Order Volume: ${params.volume}`,
  ];

  if (params.categories.length > 0) {
    lines.push(`• Categories of Interest: ${params.categories.join(", ")}`);
  }

  if (params.message?.trim()) {
    lines.push(``, `Message:`, params.message.trim());
  }

  lines.push(``, `Looking forward to hearing from your team.`);
  return lines.join("\n");
}

export function buildContactInquiryWhatsAppUrl(
  params: ContactInquiryParams
): string {
  return toWaUrl(buildContactInquiryMessage(params));
}
