export interface GalleryPlate {
  src: string;
  alt: string;
  caption: string;
  aspectClass?: string;
}

export interface CatalogProduct {
  id: string;
  index: string;
  /** Editable placeholder label derived only from garment type or literal printed title. */
  label: string;
  collectionId: "monolith" | "sabr" | "bottoms" | "archive-plate";
  category: "TOPS" | "HOODIES" | "BOTTOMS";
  categoryLabel: string;
  /** Editable price — null until official pricing is supplied. */
  price: string | null;
  /** Editable availability label. */
  status: string;
  /** Editable short editorial description (only visually verified facts by default). */
  description: string;
  /** Primary studio/on-body front view (clean standalone slice or full original sheet). */
  frontImage: string;
  frontAlt: string;
  /** Secondary back view shown smoothly on hover when a real separate back view exists. */
  backImage?: string;
  backAlt?: string;
  /** Natural presentation surface for the photograph. */
  surface: "dark" | "light";
  /** Container aspect ratio matching the real image cleanly. */
  aspectClass: string;
  /** Fit mode inside product card frame. */
  fitMode: "cover" | "contain";
  /** Only show sizes explicitly printed on uploaded asset or editable placeholder list. */
  sizes: string[];
  sizeChart?: { size: string; length: string; waist: string }[];
  specs: string[];
  gallery: GalleryPlate[];
}

export interface CollectionEntry {
  id: "monolith" | "sabr" | "bottoms" | "archive-plate";
  index: string;
  title: string;
  subtitle: string;
  filterCategory: "ALL" | "TOPS" | "HOODIES" | "BOTTOMS";
  previewImage: string;
  previewAlt: string;
  pieceCount: string;
}

export const SITE_CONFIG = {
  brandName: "THE GRIZZLIES",
  markName: "GRIZZZLYY",
  tagline: "ESCAPE THE ORDINARY.",
  pillars: "STREETWEAR × CULTURE × PERFORMANCE.",
  motto: "FAITH • DISCIPLINE • GRIND",
  established: "EST. 2026",
  storeStatus: "CURRENTLY ONLINE STORE",
  delivery: "PAN INDIA DELIVERY",
  location: "KASHMIR | COMING SOON",
  logoSrc: "/images/1798014186464.png",
  instagram: {
    handle: "@grizzzlyy.6900",
    url: "https://www.instagram.com/grizzzlyy.6900/",
    facebook: "Grizzzlyy",
  },
  /** Clearly editable contact fields — update before production launch. */
  contact: {
    email: "hello@example.com (editable)",
    phone: "+91 00000 00000 (editable)",
    location: "Kashmir, India — Online Store",
    hours: "Mon–Sat · Instagram DM",
  },
} as const;

/**
 * Editable apparel catalogue.
 * All product images come exclusively from public/images/ or clean pixel slices
 * saved in public/images/editorial/ (originals remain 100% untouched).
 * No invented prices, names, reviews, or fabricated descriptions.
 */
export const CATALOG_PRODUCTS: CatalogProduct[] = [
  {
    id: "piece-01",
    index: "01",
    label: "Oversized Crewneck — Back Script",
    collectionId: "monolith",
    category: "TOPS",
    categoryLabel: "CREWNECK",
    price: null,
    status: "INQUIRE VIA DM",
    description:
      "Black oversized crewneck photographed on-body with a four-point chest star, sleeve star mark, and arched GRIZZZLYY back graphic.",
    frontImage: "/images/editorial/wa0009-model-front.jpg",
    frontAlt:
      "Masked model front view wearing black oversized crewneck with four-point chest star",
    backImage: "/images/editorial/wa0009-model-back.jpg",
    backAlt:
      "Masked model back view showing arched GRIZZZLYY graphic across the shoulders",
    surface: "dark",
    aspectClass: "aspect-[3/4]",
    fitMode: "cover",
    sizes: ["M", "L", "XL"],
    specs: [
      "Black colorway",
      "Small four-point chest star",
      "Arched GRIZZZLYY back graphic",
      "Sleeve star print",
    ],
    gallery: [
      {
        src: "/images/editorial/wa0009-model-front.jpg",
        alt: "On-body front view",
        caption: "FRONT / ON BODY",
        aspectClass: "aspect-[462/1170]",
      },
      {
        src: "/images/editorial/wa0009-model-back.jpg",
        alt: "On-body back view with GRIZZZLYY script",
        caption: "BACK / GRIZZZLYY",
        aspectClass: "aspect-[420/1170]",
      },
      {
        src: "/images/editorial/wa0009-detail-back.jpg",
        alt: "Macro detail of upper back GRIZZZLYY graphic",
        caption: "DETAIL / BACK SCRIPT",
        aspectClass: "aspect-[386/356]",
      },
      {
        src: "/images/editorial/wa0009-detail-chest.jpg",
        alt: "Macro detail of chest four-point star",
        caption: "DETAIL / CHEST STAR",
        aspectClass: "aspect-[386/343]",
      },
      {
        src: "/images/editorial/wa0009-detail-sleeve.jpg",
        alt: "Macro detail of sleeve star mark",
        caption: "DETAIL / SLEEVE STAR",
        aspectClass: "aspect-[386/453]",
      },
      {
        src: "/images/IMG-20261225-WA0009.jpg",
        alt: "Original full lookbook triptych",
        caption: "ORIGINAL SHEET",
        aspectClass: "aspect-[1280/1170]",
      },
    ],
  },
  {
    id: "piece-02",
    index: "02",
    label: "Oversized Crewneck — صبر",
    collectionId: "sabr",
    category: "TOPS",
    categoryLabel: "CREWNECK",
    price: null,
    status: "INQUIRE VIA DM",
    description:
      "Black oversized crewneck featuring the GRIZZZLYY chest mark, distressed silver Arabic calligraphy (صبر) across the back, and woven cuff star label.",
    frontImage: "/images/editorial/wa0011-flatlay-front.jpg",
    frontAlt: "Studio flat-lay front of black oversized crewneck with GRIZZZLYY chest mark",
    backImage: "/images/editorial/wa0011-flatlay-back.jpg",
    backAlt: "Studio flat-lay back of black oversized crewneck with distressed صبر calligraphy",
    surface: "dark",
    aspectClass: "aspect-[4/4]",
    fitMode: "contain",
    sizes: ["M", "L", "XL"],
    specs: [
      "Black colorway",
      "Chest GRIZZZLYY + vertical star",
      "Distressed back calligraphy (صبر)",
      "Woven cuff star tag",
    ],
    gallery: [
      {
        src: "/images/editorial/wa0011-flatlay-front.jpg",
        alt: "Flat-lay front view",
        caption: "FLAT-LAY / FRONT",
        aspectClass: "aspect-[426/388]",
      },
      {
        src: "/images/editorial/wa0011-flatlay-back.jpg",
        alt: "Flat-lay back view",
        caption: "FLAT-LAY / BACK",
        aspectClass: "aspect-[428/388]",
      },
      {
        src: "/images/editorial/wa0011-model-front.jpg",
        alt: "On-body front view",
        caption: "ON BODY / FRONT",
        aspectClass: "aspect-[424/882]",
      },
      {
        src: "/images/editorial/wa0011-model-back.jpg",
        alt: "On-body back view with صبر calligraphy",
        caption: "ON BODY / BACK",
        aspectClass: "aspect-[426/882]",
      },
      {
        src: "/images/editorial/wa0011-detail-sabr.jpg",
        alt: "Close-up of distressed صبر back print",
        caption: "MACRO / صبر",
        aspectClass: "aspect-[339/404]",
      },
      {
        src: "/images/editorial/wa0011-detail-cuff.jpg",
        alt: "Close-up of woven cuff star label",
        caption: "MACRO / CUFF TAG",
        aspectClass: "aspect-[339/218]",
      },
    ],
  },
  {
    id: "piece-03",
    index: "03",
    label: "Drop Shoulder Hoodie — صبر",
    collectionId: "sabr",
    category: "HOODIES",
    categoryLabel: "HOODIE",
    price: null,
    status: "INQUIRE VIA DM",
    description:
      "Printed studio specifications on the uploaded sheet: 400 GSM, boxy fit, drop shoulder silhouette with front GRIZZLYY mark and back صبر graphic.",
    frontImage: "/images/editorial/wa0008-hoodie-front.jpg",
    frontAlt: "Front view of black boxy fit drop shoulder hoodie with GRIZZLYY wordmark",
    backImage: "/images/editorial/wa0008-hoodie-back.jpg",
    backAlt: "Back view of black drop shoulder hoodie with silver صبر calligraphy",
    surface: "dark",
    aspectClass: "aspect-[4/4.5]",
    fitMode: "contain",
    sizes: ["M", "L", "XL"],
    specs: [
      "400 GSM",
      "Boxy Fit",
      "Drop Shoulder Hoodie",
      "Front GRIZZLYY + four-point stars",
      "Back Arabic calligraphy (صبر)",
    ],
    gallery: [
      {
        src: "/images/editorial/wa0008-hoodie-front.jpg",
        alt: "Hoodie front studio mockup",
        caption: "FRONT",
        aspectClass: "aspect-[626/708]",
      },
      {
        src: "/images/editorial/wa0008-hoodie-back.jpg",
        alt: "Hoodie back studio mockup with صبر graphic",
        caption: "BACK / صبر",
        aspectClass: "aspect-[595/708]",
      },
      {
        src: "/images/IMG-20261225-WA0008.jpg",
        alt: "Full original hoodie specification sheet",
        caption: "ORIGINAL SHEET",
        aspectClass: "aspect-[1280/853]",
      },
    ],
  },
  {
    id: "piece-04",
    index: "04",
    label: "Wide-Leg Graphic Pants",
    collectionId: "bottoms",
    category: "BOTTOMS",
    categoryLabel: "TROUSERS",
    price: null,
    status: "INQUIRE VIA DM",
    description:
      "Black wide-leg trousers with vertical grey katana and blossom artwork along the left leg, drawstring waistband, and rear patch pockets.",
    frontImage: "/images/editorial/wa0010-pants-front.jpg",
    frontAlt: "Isolated front view of black wide-leg pants with vertical katana and blossom graphic",
    backImage: "/images/editorial/wa0010-pants-back.jpg",
    backAlt: "Isolated back view of black wide-leg pants showing rear patch pockets",
    surface: "dark",
    aspectClass: "aspect-[4/4.4]",
    fitMode: "contain",
    sizes: ["M", "L", "XL"],
    specs: [
      "Black colorway",
      "Wide-leg relaxed cut",
      "Vertical katana & blossom graphic",
      "Drawstring waist & rear patch pockets",
    ],
    gallery: [
      {
        src: "/images/editorial/wa0010-pants-front.jpg",
        alt: "Isolated front view of wide-leg pants",
        caption: "FRONT",
        aspectClass: "aspect-[582/636]",
      },
      {
        src: "/images/editorial/wa0010-pants-back.jpg",
        alt: "Isolated back view of wide-leg pants",
        caption: "BACK",
        aspectClass: "aspect-[578/628]",
      },
      {
        src: "/images/editorial/wa0010-model-fit.jpg",
        alt: "Full-fit editorial model wearing katana pants and GRIZZLYY hoodie",
        caption: "ON BODY / FULL FIT",
        aspectClass: "aspect-[582/1280]",
      },
      {
        src: "/images/IMG-20261225-WA0010.jpg",
        alt: "Original composite lookbook sheet",
        caption: "ORIGINAL SHEET",
        aspectClass: "aspect-[1170/1280]",
      },
    ],
  },
  {
    id: "piece-05",
    index: "05",
    label: "Premium Sweatpants",
    collectionId: "bottoms",
    category: "BOTTOMS",
    categoryLabel: "SWEATPANTS",
    price: null,
    status: "PRE ORDERS AVAILABLE",
    description:
      "Details printed directly on the uploaded sheet: 400+ GSM heavy fleece, oversized fit, curved panel seams, and metal-tipped drawstrings in black and heather grey.",
    frontImage: "/images/IMG-20261225-WA0003.jpg",
    frontAlt:
      "Official sweatpants poster showing black and heather grey oversized wide-leg sweatpants with seam close-ups and size chart",
    surface: "dark",
    aspectClass: "aspect-[4/5]",
    fitMode: "contain",
    sizes: ["M", "L", "XL"],
    sizeChart: [
      { size: "M", length: "40.5 IN", waist: "30 / 32" },
      { size: "L", length: "41.5 IN", waist: "32 / 34" },
      { size: "XL", length: "43 IN", waist: "34 / 36" },
    ],
    specs: [
      "400+ GSM Heavy Fleece",
      "Premium Cotton Blend",
      "Oversized Fit",
      "Black & Heather Grey shown",
      "Pre Orders Available",
    ],
    gallery: [
      {
        src: "/images/IMG-20261225-WA0003.jpg",
        alt: "Full sweatpants poster with close-up crops and size table",
        caption: "ORIGINAL SHEET",
        aspectClass: "aspect-[1122/1402]",
      },
    ],
  },
  {
    id: "piece-06",
    index: "06",
    label: "The Relic of Ryomen Hoodie Reborn",
    collectionId: "archive-plate",
    category: "HOODIES",
    categoryLabel: "ZIP HOODIE",
    price: null,
    status: "INQUIRE VIA DM",
    description:
      "Presented with the exact heading and technical specifications printed on the uploaded light-ground catalog sheet (bottom-left mark: GET HOOKED ON QUALITY).",
    frontImage: "/images/IMG-20261225-WA0007.jpg",
    frontAlt:
      "Catalog sheet titled The Relic of Ryomen Hoodie Reborn showing front, back, and sleeve views of a black embroidered zip hoodie",
    surface: "light",
    aspectClass: "aspect-[4/5]",
    fitMode: "contain",
    sizes: ["M", "L", "XL"],
    specs: [
      "Fully Embroidered",
      "450 GSM",
      "500K+ Stitches",
      "Double Side Zipper",
      "Cropped Length",
      "Boxy Fit • Drop Shoulder",
    ],
    gallery: [
      {
        src: "/images/IMG-20261225-WA0007.jpg",
        alt: "Original zip hoodie catalog sheet",
        caption: "ORIGINAL SHEET",
        aspectClass: "aspect-[1024/1280]",
      },
    ],
  },
];

export const COLLECTIONS_INDEX: CollectionEntry[] = [
  {
    id: "monolith",
    index: "01",
    title: "BACK SCRIPT SERIES",
    subtitle: "GRIZZZLYY arched back mark & four-point star details.",
    filterCategory: "TOPS",
    previewImage: "/images/editorial/wa0009-model-back.jpg",
    previewAlt: "Back view of oversized black crewneck with GRIZZZLYY script",
    pieceCount: "01 PIECE",
  },
  {
    id: "sabr",
    index: "02",
    title: "صبر CALLIGRAPHY",
    subtitle: "Distressed silver Arabic script across crewneck & hoodie silhouettes.",
    filterCategory: "TOPS",
    previewImage: "/images/editorial/wa0011-flatlay-back.jpg",
    previewAlt: "Back flat-lay of black crewneck featuring صبر calligraphy",
    pieceCount: "02 PIECES",
  },
  {
    id: "bottoms",
    index: "03",
    title: "BOTTOM SILHOUETTES",
    subtitle: "Wide-leg katana graphic pants & 400+ GSM fleece sweatpants.",
    filterCategory: "BOTTOMS",
    previewImage: "/images/editorial/wa0010-pants-front.jpg",
    previewAlt: "Isolated front view of black wide-leg katana graphic pants",
    pieceCount: "02 PIECES",
  },
  {
    id: "archive-plate",
    index: "04",
    title: "ZIP ARCHIVE PLATE",
    subtitle: "The Relic of Ryomen Hoodie Reborn — 450 GSM embroidered sheet.",
    filterCategory: "HOODIES",
    previewImage: "/images/IMG-20261225-WA0007.jpg",
    previewAlt: "Zip hoodie catalog sheet",
    pieceCount: "01 PIECE",
  },
];

/**
 * Strictly non-apparel line — NEVER rendered inside clothing product grids.
 */
export const FRAGRANCE_LINE = {
  eyebrow: "NON-APPAREL • SEPARATE RELEASE",
  title: "FRAGRANCE DECANTS",
  tagline: "SMELL THE DIFFERENCE",
  image: "/images/IMG-20261230-WA0001.jpg",
  alt: "GRIZZZLYY Fragrance Decants poster displaying ten roll-on glass bottles",
  note: "Displayed strictly separately from clothing merchandise. Bottle labels visible on the official poster:",
  labels: [
    "KHAMRAH QHAWA",
    "JIMMY CHOO",
    "OUD MARACUJA",
    "YARA CANDY",
    "WHITE OUD",
    "SHANAYA",
    "MARJ",
    "AMEER AL OUD",
    "HAWAS BLACK",
    "GUCHI FLORA",
  ],
} as const;

export const COMMUNITY_PLATES = [
  {
    id: "com-01",
    src: "/images/editorial/wa0009-model-front.jpg",
    alt: "Front lookbook portrait wearing black crewneck with four-point star",
    label: "ARCHIVE 01 — FRONT",
    aspect: "aspect-[3/4.6]",
  },
  {
    id: "com-02",
    src: "/images/editorial/wa0011-detail-sabr.jpg",
    alt: "Macro detail of distressed صبر back calligraphy",
    label: "DETAIL — صبر",
    aspect: "aspect-[4/4.6]",
  },
  {
    id: "com-03",
    src: "/images/editorial/wa0010-model-fit.jpg",
    alt: "Full-body fit showing katana graphic wide-leg pants and hoodie",
    label: "SILHOUETTE — FIT",
    aspect: "aspect-[3/4.8]",
  },
  {
    id: "com-04",
    src: "/images/editorial/wa0011-detail-cuff.jpg",
    alt: "Macro detail of woven star cuff tag",
    label: "CONSTRUCTION — TAG",
    aspect: "aspect-[4/2.8]",
  },
] as const;

export const POLICY_CONTENT = {
  shipping: {
    title: "SHIPPING & DISPATCH",
    paragraphs: [
      "PAN India delivery is noted on the official @grizzzlyy.6900 Instagram profile.",
      "Dispatch timelines, courier options, and order confirmations are currently handled directly via Instagram DM.",
      "Editable policy placeholder — replace with finalized shipping timelines and return window before live checkout launch.",
    ],
  },
  privacy: {
    title: "PRIVACY NOTICE",
    paragraphs: [
      "This storefront preview stores your Inquiry Bag locally in your browser (localStorage) only. No payment data or personal credentials are transmitted to a server.",
      "Editable policy placeholder — insert your finalized privacy notice, contact email, and data retention policy before launch.",
    ],
  },
  terms: {
    title: "TERMS OF SERVICE",
    paragraphs: [
      "All displayed garment photographs belong to the uploaded brand archive. Pricing and stock availability are confirmed via Instagram DM at @grizzzlyy.6900.",
      "Editable policy placeholder — update with your official terms, exchange rules, and business registration details prior to public launch.",
    ],
  },
} as const;
