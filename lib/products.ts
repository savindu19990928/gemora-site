export type CategorySlug =
  | "t-shirts"
  | "jeans"
  | "pants-cargos"
  | "hoodies-fleece"
  | "polos-casual";

export interface ProductImage {
  src: string;
  alt: string;
  caption: string;
}

export interface PriceTier {
  minQty: number;
  maxQty: number | null;
  unitPrice: number;
}

export interface ColorSwatch {
  name: string;
  hex: string;
}

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortTitle: string;
  description: string;
  coverImage: string;
  moqHint: string;
  itemCount: number;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  category: CategorySlug;
  categoryLabel: string;
  tagline: string;
  description: string;
  images: ProductImage[];
  moq: number;
  packSize: number;
  packRatio: string;
  tiers: PriceTier[];
  colors: ColorSwatch[];
  fabric: string;
  care: string;
  dispatchTime: string;
  stockStatus: "Ready Stock" | "Low Stock" | "Made to Order";
  badge?: "Best Seller" | "New Arrival" | "Boutique Favorite" | "High Margin";
  featured?: boolean;
  isNew?: boolean;
  isBestSeller?: boolean;
}

/**
 * Shared pool of 5 generated studio casualwear photographs.
 * Every product gallery combines 4–5 images from this collection so
 * buyers can preview fit, fabric drape, colorways, and everyday styling.
 */
export const PRODUCT_IMAGES = {
  teeJeans: {
    src: "/images/products/casual-1.png",
    alt: "Heavyweight oversized charcoal crewneck cotton T-shirt paired with relaxed light-wash straight-leg denim jeans",
    caption: "Heavyweight Tee & Straight-Leg Denim Fit",
  },
  teeCargo: {
    src: "/images/products/casual-2.png",
    alt: "Crisp pearl-white boxy cotton T-shirt paired with tapered slate-grey utility cargo pants",
    caption: "Boxy Essential Tee & Slate Utility Cargos",
  },
  hoodieJeans: {
    src: "/images/products/casual-3.png",
    alt: "Washed ash-silver heavyweight pullover hoodie styled with dark indigo slim-straight denim jeans",
    caption: "Heavyweight Fleece Hoodie & Indigo Denim",
  },
  poloChinos: {
    src: "/images/products/casual-4.png",
    alt: "Steel-blue relaxed cotton piqué polo shirt paired with matte-black relaxed chino pants",
    caption: "Relaxed Piqué Polo & Everyday Chino Pants",
  },
  sweatshirtJoggers: {
    src: "/images/products/casual-5.png",
    alt: "Heather-silver heavyweight crewneck sweatshirt paired with charcoal tapered fleece jogger pants",
    caption: "Loopback Crewneck & Tapered Fleece Joggers",
  },
} as const;

export const CATEGORIES: CategoryInfo[] = [
  {
    slug: "t-shirts",
    name: "T-Shirts & Tees",
    shortTitle: "T-Shirts",
    description:
      "Heavyweight boxy tees, drop-shoulder streetwear blanks, and everyday combed cotton crewnecks.",
    coverImage: PRODUCT_IMAGES.teeJeans.src,
    moqHint: "MOQ 18 pcs",
    itemCount: 3,
  },
  {
    slug: "jeans",
    name: "Denim & Jeans",
    shortTitle: "Jeans",
    description:
      "Straight-leg vintage washes, dark indigo slim-tapered cuts, and relaxed carpenter denim.",
    coverImage: PRODUCT_IMAGES.hoodieJeans.src,
    moqHint: "MOQ 12 pcs",
    itemCount: 3,
  },
  {
    slug: "pants-cargos",
    name: "Pants & Cargos",
    shortTitle: "Pants",
    description:
      "Multi-pocket cotton twill cargos, relaxed everyday chinos, and durable street-ready trousers.",
    coverImage: PRODUCT_IMAGES.teeCargo.src,
    moqHint: "MOQ 12 pcs",
    itemCount: 2,
  },
  {
    slug: "hoodies-fleece",
    name: "Hoodies & Fleece",
    shortTitle: "Hoodies",
    description:
      "380 GSM brushed fleece pullover hoodies, loopback crewnecks, and tapered jogger pants.",
    coverImage: PRODUCT_IMAGES.sweatshirtJoggers.src,
    moqHint: "MOQ 12 pcs",
    itemCount: 2,
  },
  {
    slug: "polos-casual",
    name: "Polos & Casual Tops",
    shortTitle: "Polos",
    description:
      "Breathable cotton piqué polos and everyday casual knit tops built for year-round turnover.",
    coverImage: PRODUCT_IMAGES.poloChinos.src,
    moqHint: "MOQ 18 pcs",
    itemCount: 2,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "gem-001",
    slug: "heavyweight-oversized-charcoal-tee",
    sku: "GM-TS-101",
    name: "260 GSM Heavyweight Oversized T-Shirt",
    category: "t-shirts",
    categoryLabel: "T-Shirts & Tees",
    tagline: "Boxy drop-shoulder cotton crewneck with thick ribbed collar.",
    description:
      "Our highest-turning wholesale basic crafted from 100% combed ring-spun 260 GSM cotton jersey. Pre-shrunk for consistent sizing, finished with a 1.2-inch high-density ribbed neckband that holds shape wash after wash—ready to sell plain or screen-printed.",
    images: [
      PRODUCT_IMAGES.teeJeans,
      PRODUCT_IMAGES.teeCargo,
      PRODUCT_IMAGES.hoodieJeans,
      PRODUCT_IMAGES.sweatshirtJoggers,
      PRODUCT_IMAGES.poloChinos,
    ],
    moq: 18,
    packSize: 6,
    packRatio: "S(1) · M(2) · L(2) · XL(1)",
    tiers: [
      { minQty: 18, maxQty: 35, unitPrice: 2350 },
      { minQty: 36, maxQty: 71, unitPrice: 2100 },
      { minQty: 72, maxQty: null, unitPrice: 1850 },
    ],
    colors: [
      { name: "Washed Charcoal", hex: "#2A2E37" },
      { name: "Pearl White", hex: "#F0F2F5" },
      { name: "Slate Mist", hex: "#7C8699" },
      { name: "Jet Black", hex: "#11141B" },
    ],
    fabric: "260 GSM 100% Combed Ring-Spun Cotton (Pre-Shrunk)",
    care: "Machine wash cold inside out; tumble dry low",
    dispatchTime: "Ships within 48 hrs",
    stockStatus: "Ready Stock",
    badge: "Best Seller",
    featured: true,
    isBestSeller: true,
  },
  {
    id: "gem-002",
    slug: "essential-boxy-white-cotton-tee",
    sku: "GM-TS-104",
    name: "Essential Boxy Cotton Crewneck Tee",
    category: "t-shirts",
    categoryLabel: "T-Shirts & Tees",
    tagline: "Crisp everyday 230 GSM cotton tee cut with a clean modern fit.",
    description:
      "A reliable core basic for every casualwear store. Knitted from breathable 230 GSM jersey with twin-needle sleeve and hem stitching, zero-torque side seams, and tear-away size tags for fast shop merchandising or custom relabeling.",
    images: [
      PRODUCT_IMAGES.teeCargo,
      PRODUCT_IMAGES.teeJeans,
      PRODUCT_IMAGES.poloChinos,
      PRODUCT_IMAGES.sweatshirtJoggers,
    ],
    moq: 18,
    packSize: 6,
    packRatio: "S(1) · M(2) · L(2) · XL(1)",
    tiers: [
      { minQty: 18, maxQty: 35, unitPrice: 1950 },
      { minQty: 36, maxQty: 71, unitPrice: 1750 },
      { minQty: 72, maxQty: null, unitPrice: 1550 },
    ],
    colors: [
      { name: "Crisp White", hex: "#F4F6F9" },
      { name: "Ash Grey", hex: "#AEB5C2" },
      { name: "Obsidian Black", hex: "#141821" },
    ],
    fabric: "230 GSM 100% Combed Cotton Jersey",
    care: "Machine wash cold; low heat dry",
    dispatchTime: "Ships within 48 hrs",
    stockStatus: "Ready Stock",
    badge: "High Margin",
    featured: true,
    isNew: true,
  },
  {
    id: "gem-003",
    slug: "vintage-wash-straight-leg-jeans",
    sku: "GM-JN-201",
    name: "Vintage Wash Straight-Leg Denim Jeans",
    category: "jeans",
    categoryLabel: "Denim & Jeans",
    tagline: "Relaxed straight-leg 13.5 oz denim in effortless light-blue stone wash.",
    description:
      "Classic five-pocket straight-leg jeans built for everyday comfort and strong retail sell-through. Cut from durable 13.5 oz non-stretch cotton denim with enzyme stone-wash fading, heavy-duty metal rivets, and YKK brass zip fly.",
    images: [
      PRODUCT_IMAGES.teeJeans,
      PRODUCT_IMAGES.hoodieJeans,
      PRODUCT_IMAGES.teeCargo,
      PRODUCT_IMAGES.poloChinos,
      PRODUCT_IMAGES.sweatshirtJoggers,
    ],
    moq: 12,
    packSize: 6,
    packRatio: "30(1) · 32(2) · 34(2) · 36(1)",
    tiers: [
      { minQty: 12, maxQty: 23, unitPrice: 5250 },
      { minQty: 24, maxQty: 47, unitPrice: 4650 },
      { minQty: 48, maxQty: null, unitPrice: 4150 },
    ],
    colors: [
      { name: "Light Vintage Blue", hex: "#8EA9C4" },
      { name: "Mid Stone Blue", hex: "#5A7696" },
      { name: "Washed Charcoal", hex: "#3B424F" },
    ],
    fabric: "13.5 oz 100% Cotton Enzyme-Washed Denim",
    care: "Machine wash cold separately; hang dry",
    dispatchTime: "Ships within 48 hrs",
    stockStatus: "Ready Stock",
    badge: "Best Seller",
    featured: true,
    isBestSeller: true,
  },
  {
    id: "gem-004",
    slug: "dark-indigo-slim-straight-jeans",
    sku: "GM-JN-205",
    name: "Dark Indigo Slim-Straight Denim Jeans",
    category: "jeans",
    categoryLabel: "Denim & Jeans",
    tagline: "Clean dark-rinse everyday denim with 2% comfort stretch.",
    description:
      "Our most versatile denim cut—slim through the thigh with a clean straight leg opening that pairs smoothly with tees, hoodies, or polos. Woven with 98% cotton and 2% elastane for all-day movement without knee bagging.",
    images: [
      PRODUCT_IMAGES.hoodieJeans,
      PRODUCT_IMAGES.teeJeans,
      PRODUCT_IMAGES.poloChinos,
      PRODUCT_IMAGES.teeCargo,
    ],
    moq: 12,
    packSize: 6,
    packRatio: "30(1) · 32(2) · 34(2) · 36(1)",
    tiers: [
      { minQty: 12, maxQty: 23, unitPrice: 5050 },
      { minQty: 24, maxQty: 47, unitPrice: 4450 },
      { minQty: 48, maxQty: null, unitPrice: 4000 },
    ],
    colors: [
      { name: "Raw Dark Indigo", hex: "#233047" },
      { name: "Midnight Black", hex: "#151922" },
      { name: "Steel Wash", hex: "#5D697D" },
    ],
    fabric: "12.5 oz Comfort-Stretch Denim (98% Cotton / 2% Elastane)",
    care: "Wash cold inside out to preserve indigo depth",
    dispatchTime: "Ships within 48 hrs",
    stockStatus: "Ready Stock",
    badge: "Boutique Favorite",
    featured: true,
    isBestSeller: true,
  },
  {
    id: "gem-005",
    slug: "slate-tapered-utility-cargo-pants",
    sku: "GM-PT-301",
    name: "Slate Tapered Utility Cargo Pants",
    category: "pants-cargos",
    categoryLabel: "Pants & Cargos",
    tagline: "Multi-pocket cotton ripstop cargos with articulated knees and clean taper.",
    description:
      "Street-ready cargo pants engineered for fast weekly restocks. Built from tough 280 GSM cotton twill with bellowed side cargo pockets, reinforced bar-tack stitching, and a subtly tapered cuff that sits cleanly over sneakers.",
    images: [
      PRODUCT_IMAGES.teeCargo,
      PRODUCT_IMAGES.sweatshirtJoggers,
      PRODUCT_IMAGES.teeJeans,
      PRODUCT_IMAGES.hoodieJeans,
      PRODUCT_IMAGES.poloChinos,
    ],
    moq: 12,
    packSize: 6,
    packRatio: "30(1) · 32(2) · 34(2) · 36(1)",
    tiers: [
      { minQty: 12, maxQty: 23, unitPrice: 4750 },
      { minQty: 24, maxQty: 47, unitPrice: 4250 },
      { minQty: 48, maxQty: null, unitPrice: 3800 },
    ],
    colors: [
      { name: "Slate Grey", hex: "#5D6675" },
      { name: "Charcoal Black", hex: "#1B1F28" },
      { name: "Stone Khaki", hex: "#B7B2A5" },
    ],
    fabric: "280 GSM Brushed Cotton Ripstop Twill",
    care: "Machine wash cold; tumble dry low",
    dispatchTime: "Ships within 48 hrs",
    stockStatus: "Ready Stock",
    badge: "Best Seller",
    featured: true,
    isBestSeller: true,
  },
  {
    id: "gem-006",
    slug: "relaxed-twill-everyday-chino-pants",
    sku: "GM-PT-306",
    name: "Relaxed Twill Everyday Chino Pants",
    category: "pants-cargos",
    categoryLabel: "Pants & Cargos",
    tagline: "Soft enzyme-washed cotton twill pants for daily casual wear.",
    description:
      "Clean, go-anywhere relaxed chinos cut with comfortable thigh room and a crisp straight hem. Peached cotton-spandex twill feels broken-in from day one, making it a staple repeat seller alongside our T-shirts and polos.",
    images: [
      PRODUCT_IMAGES.poloChinos,
      PRODUCT_IMAGES.teeCargo,
      PRODUCT_IMAGES.teeJeans,
      PRODUCT_IMAGES.hoodieJeans,
    ],
    moq: 12,
    packSize: 6,
    packRatio: "30(1) · 32(2) · 34(2) · 36(1)",
    tiers: [
      { minQty: 12, maxQty: 23, unitPrice: 4350 },
      { minQty: 24, maxQty: 47, unitPrice: 3850 },
      { minQty: 48, maxQty: null, unitPrice: 3450 },
    ],
    colors: [
      { name: "Matte Black", hex: "#151820" },
      { name: "Cool Slate", hex: "#4D5768" },
      { name: "Sandstone", hex: "#C8C2B6" },
    ],
    fabric: "270 GSM Peached Cotton-Stretch Twill (97% Cotton / 3% Spandex)",
    care: "Machine wash warm; light steam or low tumble",
    dispatchTime: "Ships within 48 hrs",
    stockStatus: "Ready Stock",
    badge: "Boutique Favorite",
    featured: true,
    isNew: true,
  },
  {
    id: "gem-007",
    slug: "ash-silver-heavyweight-pullover-hoodie",
    sku: "GM-HF-401",
    name: "380 GSM Ash-Silver Pullover Hoodie",
    category: "hoodies-fleece",
    categoryLabel: "Hoodies & Fleece",
    tagline: "Double-lined hood and plush brushed fleece with zero-drawstring clean front.",
    description:
      "A heavyweight streetwear staple built for high retail margins. Crafted from 380 GSM cotton-rich brushed fleece with a structured double-layer hood, roomy kangaroo pocket, and thick 2x2 ribbed cuffs and hem.",
    images: [
      PRODUCT_IMAGES.hoodieJeans,
      PRODUCT_IMAGES.sweatshirtJoggers,
      PRODUCT_IMAGES.teeJeans,
      PRODUCT_IMAGES.teeCargo,
      PRODUCT_IMAGES.poloChinos,
    ],
    moq: 12,
    packSize: 6,
    packRatio: "S(1) · M(2) · L(2) · XL(1)",
    tiers: [
      { minQty: 12, maxQty: 23, unitPrice: 5650 },
      { minQty: 24, maxQty: 47, unitPrice: 5050 },
      { minQty: 48, maxQty: null, unitPrice: 4450 },
    ],
    colors: [
      { name: "Washed Ash Silver", hex: "#B5BCC8" },
      { name: "Obsidian Black", hex: "#141821" },
      { name: "Graphite Slate", hex: "#434C5E" },
    ],
    fabric: "380 GSM Brushed Cotton Fleece (85% Cotton / 15% Poly)",
    care: "Cold gentle wash inside out; dry flat",
    dispatchTime: "Ships within 48 hrs",
    stockStatus: "Ready Stock",
    badge: "Best Seller",
    featured: true,
    isBestSeller: true,
  },
  {
    id: "gem-008",
    slug: "heather-crewneck-sweatshirt-jogger-pack",
    sku: "GM-HF-406",
    name: "Loopback Crewneck & Fleece Jogger Set",
    category: "hoodies-fleece",
    categoryLabel: "Hoodies & Fleece",
    tagline: "340 GSM everyday crewneck paired with tapered charcoal fleece joggers.",
    description:
      "Sell together as a coordinated casual set or merchandise separately on your racks. Soft French-terry loopback crewneck and matching elasticated-waist joggers feature deep zippered side pockets and anti-pill finishing.",
    images: [
      PRODUCT_IMAGES.sweatshirtJoggers,
      PRODUCT_IMAGES.hoodieJeans,
      PRODUCT_IMAGES.teeCargo,
      PRODUCT_IMAGES.teeJeans,
    ],
    moq: 12,
    packSize: 6,
    packRatio: "S(1) · M(2) · L(2) · XL(1)",
    tiers: [
      { minQty: 12, maxQty: 23, unitPrice: 6450 },
      { minQty: 24, maxQty: 47, unitPrice: 5750 },
      { minQty: 48, maxQty: null, unitPrice: 5200 },
    ],
    colors: [
      { name: "Heather Silver / Charcoal", hex: "#9AA3B2" },
      { name: "All Black", hex: "#151922" },
      { name: "Steel Mist / Slate", hex: "#59657B" },
    ],
    fabric: "340 GSM Combed Cotton Loopback French Terry",
    care: "Machine wash cold; tumble dry low",
    dispatchTime: "Ships within 3–5 business days",
    stockStatus: "Low Stock",
    badge: "High Margin",
    featured: true,
    isNew: true,
  },
  {
    id: "gem-009",
    slug: "steel-blue-relaxed-pique-polo",
    sku: "GM-PC-501",
    name: "Steel-Blue Relaxed Cotton Piqué Polo",
    category: "polos-casual",
    categoryLabel: "Polos & Casual Tops",
    tagline: "Breathable 220 GSM honeycomb piqué polo with clean tonal buttons.",
    description:
      "An effortless everyday upgrade over a standard tee. Cut in a relaxed modern fit from breathable combed cotton piqué with a flat-knit collar that resists curling, side hem vents, and subtle tonal two-button placket.",
    images: [
      PRODUCT_IMAGES.poloChinos,
      PRODUCT_IMAGES.teeJeans,
      PRODUCT_IMAGES.teeCargo,
      PRODUCT_IMAGES.hoodieJeans,
      PRODUCT_IMAGES.sweatshirtJoggers,
    ],
    moq: 18,
    packSize: 6,
    packRatio: "S(1) · M(2) · L(2) · XL(1)",
    tiers: [
      { minQty: 18, maxQty: 35, unitPrice: 3100 },
      { minQty: 36, maxQty: 71, unitPrice: 2750 },
      { minQty: 72, maxQty: null, unitPrice: 2450 },
    ],
    colors: [
      { name: "Steel Blue", hex: "#647B96" },
      { name: "Pearl White", hex: "#EFF2F6" },
      { name: "Obsidian", hex: "#171C26" },
    ],
    fabric: "220 GSM 100% Combed Cotton Honeycomb Piqué",
    care: "Machine wash cold; hang dry",
    dispatchTime: "Ships within 48 hrs",
    stockStatus: "Ready Stock",
    badge: "Boutique Favorite",
    featured: true,
    isBestSeller: true,
  },
  {
    id: "gem-010",
    slug: "washed-drop-shoulder-street-tee",
    sku: "GM-TS-112",
    name: "Garment-Dyed Drop-Shoulder Street Tee",
    category: "t-shirts",
    categoryLabel: "T-Shirts & Tees",
    tagline: "Pigment-washed vintage hand-feel tee built for streetwear racks.",
    description:
      "Soft pigment-washed 245 GSM cotton gives each piece subtle high-low seam character right out of the polybag. Wide sleeves and relaxed torso length make it an instant favorite for youth and casual fashion shops.",
    images: [
      PRODUCT_IMAGES.teeJeans,
      PRODUCT_IMAGES.sweatshirtJoggers,
      PRODUCT_IMAGES.teeCargo,
      PRODUCT_IMAGES.hoodieJeans,
    ],
    moq: 18,
    packSize: 6,
    packRatio: "S(2) · M(2) · L(1) · XL(1)",
    tiers: [
      { minQty: 18, maxQty: 35, unitPrice: 2500 },
      { minQty: 36, maxQty: 71, unitPrice: 2250 },
      { minQty: 72, maxQty: null, unitPrice: 1950 },
    ],
    colors: [
      { name: "Faded Charcoal", hex: "#3A3F4A" },
      { name: "Washed Slate", hex: "#687386" },
      { name: "Cloud Grey", hex: "#C8CDD6" },
    ],
    fabric: "245 GSM Pigment-Dyed Ring-Spun Cotton",
    care: "Wash cold separately with mild detergent",
    dispatchTime: "Ships within 48 hrs",
    stockStatus: "Ready Stock",
    badge: "New Arrival",
    featured: false,
    isNew: true,
  },
  {
    id: "gem-011",
    slug: "baggy-carpenter-denim-jeans",
    sku: "GM-JN-214",
    name: "Baggy Carpenter Straight Denim Jeans",
    category: "jeans",
    categoryLabel: "Denim & Jeans",
    tagline: "Wide-leg utility denim with hammer loop and reinforced pocket stitching.",
    description:
      "Trend-driven baggy fit crafted in rigid 14 oz cotton denim. Features contrast workwear triple-stitching, rear utility tool pocket, and relaxed leg drape designed to pair effortlessly with oversized tees and hoodies.",
    images: [
      PRODUCT_IMAGES.teeJeans,
      PRODUCT_IMAGES.teeCargo,
      PRODUCT_IMAGES.hoodieJeans,
      PRODUCT_IMAGES.sweatshirtJoggers,
    ],
    moq: 12,
    packSize: 6,
    packRatio: "30(1) · 32(2) · 34(2) · 36(1)",
    tiers: [
      { minQty: 12, maxQty: 23, unitPrice: 5750 },
      { minQty: 24, maxQty: 47, unitPrice: 5150 },
      { minQty: 48, maxQty: null, unitPrice: 4600 },
    ],
    colors: [
      { name: "Vintage Ice Wash", hex: "#9BB2C9" },
      { name: "Washed Black", hex: "#232730" },
    ],
    fabric: "14 oz Heavyweight 100% Cotton Non-Stretch Denim",
    care: "Machine wash cold; line dry",
    dispatchTime: "Ships within 5–7 business days",
    stockStatus: "Made to Order",
    badge: "New Arrival",
    featured: false,
    isNew: true,
  },
  {
    id: "gem-012",
    slug: "heavy-knit-everyday-waffle-polo",
    sku: "GM-PC-508",
    name: "Textured Everyday Knit Casual Polo",
    category: "polos-casual",
    categoryLabel: "Polos & Casual Tops",
    tagline: "Soft breathable cotton-knit polo with open collar and relaxed drape.",
    description:
      "A clean casual top that bridges classic tees and weekend wear. Lightweight textured cotton knit stays cool in warm climates while keeping crisp shoulder structure straight from the wholesale pack.",
    images: [
      PRODUCT_IMAGES.poloChinos,
      PRODUCT_IMAGES.sweatshirtJoggers,
      PRODUCT_IMAGES.teeJeans,
      PRODUCT_IMAGES.teeCargo,
    ],
    moq: 18,
    packSize: 6,
    packRatio: "S(1) · M(2) · L(2) · XL(1)",
    tiers: [
      { minQty: 18, maxQty: 35, unitPrice: 3350 },
      { minQty: 36, maxQty: 71, unitPrice: 2950 },
      { minQty: 72, maxQty: null, unitPrice: 2650 },
    ],
    colors: [
      { name: "Mist Steel", hex: "#7689A0" },
      { name: "Silver Grey", hex: "#BFC6D2" },
      { name: "Carbon Black", hex: "#161A24" },
    ],
    fabric: "240 GSM Breathable Combed Cotton Micro-Knit",
    care: "Cold gentle wash; dry flat",
    dispatchTime: "Ships within 48 hrs",
    stockStatus: "Ready Stock",
    featured: false,
    isBestSeller: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  );
  const others = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category !== product.category
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function getActiveTier(
  tiers: PriceTier[],
  quantity: number
): PriceTier {
  const sorted = [...tiers].sort((a, b) => a.minQty - b.minQty);
  let active = sorted[0];
  for (const tier of sorted) {
    if (quantity >= tier.minQty) {
      active = tier;
    }
  }
  return active;
}

export function getStartingPrice(product: Product): number {
  return Math.min(...product.tiers.map((t) => t.unitPrice));
}

export function getCategoryBySlug(slug: string): CategoryInfo | undefined {
  return CATEGORIES.find((c) => c.slug === slug);
}
