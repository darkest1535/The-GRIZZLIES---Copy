export interface GarmentPiece {
  id: string;
  index: string;
  label: string;
  category: string;
  image: string;
  alt: string;
  aspectClass: string;
  surface: "dark" | "light";
  status: string;
  note: string;
  specs: string[];
  sizeChart?: { size: string; length: string; waist: string }[];
  width: number;
  height: number;
}

export const BRAND = {
  name: "THE GRIZZLIES",
  markName: "GRIZZZLYY",
  tagline: "ESCAPE THE ORDINARY",
  motto: "FAITH • DISCIPLINE • GRIND",
  established: "EST. 2026",
  pillars: ["STREETWEAR", "CULTURE", "PERFORMANCE"] as const,
  storeStatus: "CURRENTLY ONLINE STORE",
  delivery: "PAN INDIA DELIVERY",
  location: "KASHMIR | COMING SOON",
  logoSrc: "/images/1798014186464.png",
  instagram: {
    handle: "@grizzzlyy.6900",
    url: "https://www.instagram.com/grizzzlyy.6900/",
    posts: "12",
    followers: "286",
    following: "9",
    facebook: "Grizzzlyy",
  },
} as const;

export const ANNOUNCEMENTS = [
  "PAN INDIA DELIVERY",
  "CURRENTLY ONLINE STORE",
  "KASHMIR | COMING SOON",
  "EST. 2026",
  "ESCAPE THE ORDINARY",
  "PRE-ORDERS AVAILABLE",
  "DM @GRIZZZLYY.6900 TO ORDER",
  "FAITH • DISCIPLINE • GRIND",
] as const;

/**
 * Verified clothing product photography from public/images/.
 * Labels, specs, and notes contain only visually verified details
 * and literal text printed on each uploaded asset — no invented names,
 * prices, or reviews.
 */
export const APPAREL_ARCHIVE: GarmentPiece[] = [
  {
    id: "archive-01",
    index: "01",
    label: "Oversized Crewneck — Back Script",
    category: "TOPS / LOOKBOOK",
    image: "/images/IMG-20261225-WA0009.jpg",
    alt: "Black oversized crewneck sweatshirt worn by model showing small chest four-point star, arched GRIZZZLYY back graphic, and macro sleeve star detail",
    aspectClass: "aspect-[1280/1170]",
    surface: "dark",
    status: "DM TO ORDER",
    note: "Shown in black with chest four-point star, sleeve star print, and arched GRIZZZLYY lettering across the upper back.",
    specs: [
      "Black colorway",
      "Small chest star mark",
      "Arched GRIZZZLYY back print",
      "Sleeve star detail",
    ],
    width: 1280,
    height: 1170,
  },
  {
    id: "archive-02",
    index: "02",
    label: "Oversized Crewneck — صبر",
    category: "TOPS / FLAT-LAY + LOOKBOOK",
    image: "/images/IMG-20261225-WA0011.jpg",
    alt: "Black oversized crewneck sweatshirt featuring GRIZZZLYY chest mark, distressed silver Arabic script صبر back graphic, woven star cuff tag, on-body views, and flat-lays",
    aspectClass: "aspect-[1203/1280]",
    surface: "dark",
    status: "DM TO ORDER",
    note: "Composite lookbook and flat-lay sheet showing on-body fit, distressed silver back calligraphy (صبر), chest GRIZZZLYY mark, and woven cuff star tag.",
    specs: [
      "Black colorway",
      "GRIZZZLYY chest mark + star",
      "Distressed back calligraphy (صبر)",
      "Woven star cuff label",
      "FAITH • DISCIPLINE • GRIND / EST. 2026",
    ],
    width: 1203,
    height: 1280,
  },
  {
    id: "archive-03",
    index: "03",
    label: "Drop Shoulder Hoodie — صبر",
    category: "OUTERWEAR / HOODIE",
    image: "/images/IMG-20261225-WA0008.jpg",
    alt: "Front and back studio view of black drop shoulder boxy fit hoodie with GRIZZLYY front wordmark and silver صبر back calligraphy",
    aspectClass: "aspect-[1280/853]",
    surface: "dark",
    status: "DM TO ORDER",
    note: "Specs printed directly on the studio sheet: 400 GSM, boxy fit, drop shoulder silhouette with front GRIZZLYY mark and back صبر graphic.",
    specs: [
      "400 GSM",
      "Boxy Fit",
      "Drop Shoulder Hoodie",
      "Front GRIZZLYY + four-point stars",
      "Back Arabic calligraphy (صبر)",
    ],
    width: 1280,
    height: 853,
  },
  {
    id: "archive-04",
    index: "04",
    label: "Wide-Leg Graphic Pants",
    category: "BOTTOMS / LOOKBOOK",
    image: "/images/IMG-20261225-WA0010.jpg",
    alt: "Black wide-leg pants with vertical grey katana sword and blossom graphic down the left leg, shown on model and isolated front and back",
    aspectClass: "aspect-[1170/1280]",
    surface: "dark",
    status: "DM TO ORDER",
    note: "Black wide-leg silhouette featuring a vertical grey katana and blossom graphic along the left leg and rear patch pockets.",
    specs: [
      "Black colorway",
      "Wide-leg relaxed cut",
      "Vertical katana & blossom graphic",
      "Drawstring waist & rear patch pockets",
    ],
    width: 1170,
    height: 1280,
  },
  {
    id: "archive-05",
    index: "05",
    label: "Premium Sweatpants",
    category: "BOTTOMS / PRE-ORDER",
    image: "/images/IMG-20261225-WA0003.jpg",
    alt: "Oversized heavyweight sweatpants shown in black and heather grey with seam close-ups and size chart",
    aspectClass: "aspect-[1122/1402]",
    surface: "dark",
    status: "PRE ORDERS AVAILABLE",
    note: "Details printed directly on the official sheet. Shown in black and heather grey with curved seam lines and metal-tipped drawstrings.",
    specs: [
      "400+ GSM Heavy Fleece",
      "Premium Cotton Blend",
      "Oversized Fit",
      "Black & Heather Grey shown",
      "Pre Orders Available",
    ],
    sizeChart: [
      { size: "M", length: "40.5 IN", waist: "30 / 32" },
      { size: "L", length: "41.5 IN", waist: "32 / 34" },
      { size: "XL", length: "43 IN", waist: "34 / 36" },
    ],
    width: 1122,
    height: 1402,
  },
  {
    id: "archive-06",
    index: "06",
    label: "The Relic of Ryomen Hoodie Reborn",
    category: "ZIP HOODIE / ARCHIVE PLATE",
    image: "/images/IMG-20261225-WA0007.jpg",
    alt: "Catalog sheet titled The Relic of Ryomen Hoodie Reborn showing a black cropped boxy zip-up hoodie with embroidered back graphic, chest box graphic, and red sleeve emblem",
    aspectClass: "aspect-[1024/1280]",
    surface: "light",
    status: "DM TO ORDER",
    note: "Presented with the exact title and garment specifications printed on the uploaded light-ground catalog sheet (bottom-left mark: GET HOOKED ON QUALITY).",
    specs: [
      "Fully Embroidered",
      "450 GSM",
      "500K+ Stitches",
      "Double Side Zipper",
      "Cropped Length",
      "Boxy Fit • Drop Shoulder",
    ],
    width: 1024,
    height: 1280,
  },
];

/**
 * Strictly non-apparel brand extension.
 * Never rendered inside clothing product grids.
 */
export const FRAGRANCE_EXTENSION = {
  eyebrow: "NON-APPAREL • SEPARATE LINE",
  title: "FRAGRANCE DECANTS",
  tagline: "SMELL THE DIFFERENCE",
  image: "/images/IMG-20261230-WA0001.jpg",
  alt: "GRIZZZLYY Fragrance Decants poster displaying ten roll-on glass bottles on dark stone",
  note: "Shown separately from apparel merchandise. Ten bottle labels visible on the official poster:",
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
  width: 1193,
  height: 1280,
} as const;

/**
 * Curated crop compositions derived from verified GRIZZZLYY lookbook photos
 * for the @grizzzlyy.6900 editorial social strip (never embeds the browser screenshot).
 */
export const INSTAGRAM_FRAMES = [
  {
    id: "ig-01",
    image: "/images/IMG-20261225-WA0009.jpg",
    alt: "Crewneck sweatshirt front editorial view",
    caption: "LOOK 01 — FRONT",
    position: "object-[16%_20%]",
    scale: "scale-[1.9] lg:scale-[2.15] origin-[16%_18%]",
  },
  {
    id: "ig-02",
    image: "/images/IMG-20261225-WA0009.jpg",
    alt: "Crewneck sweatshirt arched GRIZZZLYY back view",
    caption: "LOOK 01 — BACK",
    position: "object-[52%_20%]",
    scale: "scale-[1.9] lg:scale-[2.15] origin-[52%_18%]",
  },
  {
    id: "ig-03",
    image: "/images/IMG-20261225-WA0011.jpg",
    alt: "Crewneck sweatshirt Arabic calligraphy detail",
    caption: "DETAIL — صبر",
    position: "object-[88%_18%]",
    scale: "scale-[2.0] origin-[88%_16%]",
  },
  {
    id: "ig-04",
    image: "/images/IMG-20261225-WA0010.jpg",
    alt: "Wide-leg katana graphic pants on model",
    caption: "LOOK 02 — FIT",
    position: "object-[24%_52%]",
    scale: "scale-[1.45] origin-[24%_52%]",
  },
] as const;
