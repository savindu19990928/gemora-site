export const MARQUEE_ITEMS = [
  "Low MOQ from 12 Pieces",
  "Direct WhatsApp Ordering Desk",
  "48-Hour Ready-Stock Dispatch",
  "Tiered Volume Pricing",
  "3-Point Quality Audited",
  "Worldwide Courier Coordination",
  "Custom Private-Label Options",
  "Retail-Ready Steamed Packing",
] as const;

export const METRICS = [
  {
    value: 280,
    suffix: "+",
    label: "Active Boutique Partners",
    detail: "Independent stores & stockists served",
  },
  {
    value: 12,
    suffix: " pcs",
    label: "Accessible Starting MOQ",
    detail: "Low entry barrier per curated style",
  },
  {
    value: 48,
    suffix: " hrs",
    label: "Ready-Stock Dispatch",
    detail: "Packed & handed over after confirmation",
  },
  {
    value: 99.2,
    suffix: "%",
    decimals: 1,
    label: "QC Pass Standard",
    detail: "3-point garment audit prior to shipping",
  },
] as const;

export const BRAND_STORY = {
  eyebrow: "Our Heritage & Story",
  headline: "Built to Give Modern Boutiques Runway-Grade Tailoring Without Mass-Market Risk",
  paragraphs: [
    "Gemora began with a simple observation inside independent retail rooms: boutique owners were forced to choose between overpriced luxury distributors with rigid seasonal commitments or inconsistent bulk suppliers lacking polish and drape.",
    "We built Gemora as a dedicated wholesale fashion atelier bridging that gap. Every silhouette—from our double-breasted slate linen suiting to liquid satin evening midis—is patterned in-house, woven from thoughtfully sourced mills, and cut in agile small batches so our retail partners stay ahead of trends without tying up capital.",
    "Rather than hiding behind slow ticket portals, we conduct every wholesale order directly on WhatsApp. Buyers speak with real merchandisers who share fabric videos, exact garment measurements, live stock counts, and fast dispatch scheduling in minutes.",
  ],
  quote:
    "Great wholesale fashion should feel effortless to curate, reassuring to wear, and genuinely profitable for every boutique rack it graces.",
  highlights: [
    "Small-batch audited tailoring",
    "Consistent dye-lot & sizing standards",
    "Human WhatsApp merchandising support",
    "Transparent tiered wholesale pricing",
  ],
} as const;

export const OUR_VISION = {
  eyebrow: "Our Vision",
  title: "To Become the Most Trusted Agile Wholesale House for Independent Fashion Retailers",
  statement:
    "We envision a retail landscape where boutique founders worldwide can stock architectural, enduring garments with the speed, clarity, and margin protection traditionally reserved for global fashion houses.",
  pillars: [
    {
      title: "Elevated Accessibility",
      description:
        "Democratizing refined textile quality and tailored silhouettes through approachable minimum order quantities.",
    },
    {
      title: "Zero-Waste Agility",
      description:
        "Producing responsive small-batch capsules that minimize overstock while keeping high-velocity best sellers replenished.",
    },
    {
      title: "Enduring Partnerships",
      description:
        "Growing alongside our retail buyers season after season through honest lead times and repeat quality consistency.",
    },
  ],
} as const;

export const OUR_MISSION = {
  eyebrow: "Our Mission",
  title: "Delivering Retail-Ready Craftsmanship & Instant Human Ordering Every Single Day",
  statement:
    "Our mission is to design versatile, high-margin apparel, enforce rigorous 3-point quality control on every pack, and make wholesale procurement as natural and immediate as sending a WhatsApp message.",
  commitments: [
    {
      title: "Mill-to-Rack Integrity",
      description:
        "Verifying fabric weight, seam tension, drape, and finish before any style earns the Gemora wholesale SKU.",
    },
    {
      title: "Margin-First Pricing",
      description:
        "Structuring transparent volume tiers so solo boutiques and multi-store groups both achieve healthy retail markups.",
    },
    {
      title: "Direct WhatsApp Care",
      description:
        "Replacing friction-heavy checkouts with responsive specialists who confirm stock, sizes, and freight quotes in real time.",
    },
  ],
} as const;

export const CORE_VALUES = [
  {
    title: "Architectural Tailoring",
    description:
      "Clean shoulder lines, balanced proportions, and generous seam allowances ensure every garment hangs with quiet authority.",
  },
  {
    title: "Boutique-First Margins",
    description:
      "Progressive tiered pricing rewards growth without forcing unrealistic warehouse-scale commitments upfront.",
  },
  {
    title: "Low-MOQ Agility",
    description:
      "Test new palettes and silhouettes starting from 12 pieces per style, then reorder winning runs within 48 hours on ready stock.",
  },
  {
    title: "Direct Human Service",
    description:
      "No automated dead ends. Our wholesale coordinators share live swatch clips, packing photos, and tracking updates via WhatsApp.",
  },
] as const;

export const CRAFTSMANSHIP_STEPS = [
  {
    step: "01",
    title: "Mill-Direct Fabric Selection",
    description:
      "We evaluate GSM weight, hand-feel, breathability, and pilling resistance across linen blends, liquid satins, peached twill, and combed cotton poplin.",
  },
  {
    step: "02",
    title: "Graded Pattern Architecture",
    description:
      "Each style is fit-tested across our XS–XL pack ratio so proportions remain true across every size in the wholesale assortment.",
  },
  {
    step: "03",
    title: "Small-Batch Precision Tailoring",
    description:
      "Experienced line teams cut and assemble audited batches featuring French seams, lined jackets, crisp pleating, and reinforced stress points.",
  },
  {
    step: "04",
    title: "3-Point QC & Steamed Packing",
    description:
      "Every garment passes measurement, stitching, and stain inspection before being steamed, individually sleeved, and labeled for instant retail display.",
  },
] as const;

export const WHOLESALE_STEPS = [
  {
    step: "01",
    title: "Curate Your Assortment",
    description:
      "Browse our studio catalog by category, filter ready-stock pieces, inspect multi-angle styling photos, and review tiered unit pricing.",
  },
  {
    step: "02",
    title: "Build Your Inquiry Bag",
    description:
      "Choose your preferred colorways and pack quantities directly on any product page, or add multiple styles to your Wholesale Inquiry Bag.",
  },
  {
    step: "03",
    title: "Confirm & Dispatch via WhatsApp",
    description:
      "Tap once to launch WhatsApp with your itemized order pre-filled. Our team confirms stock, freight, and invoice details so your parcel ships fast.",
  },
] as const;

export const WHOLESALE_TIERS = [
  {
    name: "Boutique Starter",
    range: "12 – 49 pcs",
    discount: "Base Wholesale",
    description:
      "Ideal for emerging online boutiques, concept pop-ups, and retailers testing new seasonal silhouettes.",
    features: [
      "Mix sizes using standard 6-piece packs",
      "Direct WhatsApp merchandising support",
      "Ready-stock dispatch within 48 hours",
      "High-resolution lookbook imagery included",
    ],
    featured: false,
  },
  {
    name: "Multi-Store Partner",
    range: "50 – 199 pcs",
    discount: "Up to 12% Off",
    description:
      "Tailored for established fashion stores, multi-branch boutiques, and high-turnover e-commerce sellers.",
    features: [
      "Priority stock reservation on new drops",
      "Tier 2 & Tier 3 unit savings automatically unlocked",
      "Custom mixed color-pack coordination",
      "Dedicated account coordinator on WhatsApp",
    ],
    featured: true,
  },
  {
    name: "Regional Distributor",
    range: "200+ pcs",
    discount: "Custom Quote",
    description:
      "Designed for regional apparel wholesalers, department buyers, and private-label brand partnerships.",
    features: [
      "Custom woven neck labels & hangtags available",
      "Negotiated air/sea freight consolidation",
      "Dedicated pre-season capsule previews",
      "Custom color dyeing & made-to-order runs",
    ],
    featured: false,
  },
] as const;

export const SIZE_PACK_GUIDE = [
  {
    packType: "Standard Tailored Pack (6 pcs)",
    ratio: "S (1) · M (2) · L (2) · XL (1)",
    bestFor: "Blazer sets, trench coats, everyday poplin edits",
    typicalMoq: "12 pcs (2 packs)",
  },
  {
    packType: "Occasion / Evening Pack (6 pcs)",
    ratio: "XS (1) · S (2) · M (2) · L (1)",
    bestFor: "Liquid satin midi dresses & pleated palazzo jumpsuits",
    typicalMoq: "12 pcs (2 packs)",
  },
  {
    packType: "High-Turn Resort Pack (6 pcs)",
    ratio: "S (2) · M (2) · L (1) · XL (1)",
    bestFor: "Cotton-poplin resort sets & seasonal capsule restocks",
    typicalMoq: "18 pcs (3 packs)",
  },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "Every Gemora pack arrives steamed, accurately sized, and ready to hit our studio floor. The slate linen blazer set sold out twice within ten days of our WhatsApp reorder.",
    author: "Amaya Perera",
    role: "Founder & Buyer",
    store: "Atelier Nine Boutique",
    city: "Colombo",
  },
  {
    quote:
      "Ordering over WhatsApp is refreshingly fast. Their team sends natural-light fabric videos in minutes, checks stock honestly, and quotes freight before we commit.",
    author: "Nadia Rahman",
    role: "Merchandising Director",
    store: "Silver Thread Edit",
    city: "Kuala Lumpur",
  },
  {
    quote:
      "Starting at 12 pieces allowed us to test three dress silhouettes without overextending budget. Our boutique margins jumped noticeably compared to older distributors.",
    author: "Hannah Mitchell",
    role: "Owner",
    store: "Linen & Loom Collective",
    city: "Melbourne",
  },
] as const;

export const FAQS = [
  {
    question: "How do I place a wholesale order with Gemora?",
    answer:
      "All orders are confirmed personally via WhatsApp to ensure accurate stock counts, live fabric previews, and the best shipping rates. Simply browse the catalog, select your colorway and pack quantities, and tap 'Order on WhatsApp' or send your complete list from the Wholesale Inquiry Bag.",
  },
  {
    question: "What is your minimum order quantity (MOQ)?",
    answer:
      "Most styles start at an approachable MOQ of 12 pieces (2 packs of 6) per style and colorway. Select resortwear essentials begin at 18 pieces (3 packs of 6). Contact our WhatsApp desk if you need a curated starter mix for a new boutique launch.",
  },
  {
    question: "Can I order a sample pack before placing a bulk order?",
    answer:
      "Yes! Prospective retail partners can request single-piece quality evaluation samples via WhatsApp. Sample charges are adjusted against your first confirmed wholesale order of 36 pieces or more.",
  },
  {
    question: "How do your tiered wholesale discounts work?",
    answer:
      "Each product displays 3 progressive price tiers directly on its detail page (for example 12–23 pcs, 24–47 pcs, and 48+ pcs). Our quantity calculator automatically updates your unit price and subtotal before generating your WhatsApp order message.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We do not collect card details through this catalog site. After confirming availability and final freight via WhatsApp, we issue a formal invoice supporting bank wire transfer, local bank deposit, and approved business payment links.",
  },
  {
    question: "How fast do you dispatch ready-stock wholesale orders?",
    answer:
      "In-stock styles are steamed, inspected, packed, and handed to our courier partners within 48 business hours after payment confirmation. Made-to-order runs typically ship in 5–7 business days.",
  },
  {
    question: "Can I customize size ratios or request private-label hangtags?",
    answer:
      "Yes. Custom size ratios are available on orders of 36+ pieces per style, and private-label woven neck labels or custom brand hangtags are available starting from 120–200 pieces depending on the garment.",
  },
  {
    question: "What if an item arrives damaged or defective?",
    answer:
      "Every parcel undergoes a 3-point quality audit before dispatch. In the rare event of a manufacturing defect or transit issue, share photos on WhatsApp within 5 days of delivery for prompt replacement or credit adjustment on your next shipment.",
  },
] as const;
