
const createProduct = (
  id,
  slug,
  name,
  category,
  image,
  price = null,
  description = "Product details and pricing will be confirmed."
) => ({
  id,
  slug,
  name,
  category,
  price,
  image: `/images/products/${image}`,
  description,
});

// Individual product details

const productDetails = {
  // CUSTOM DESIGNS (1–21)
  1: {
    name: "Zaya Golden Accent Evening Gown",
    price: 35000,
    description: "A graceful evening gown featuring elegant golden accents and a flowing silhouette."
  },
  2: {
    name: "Classic Black Statement Dress",
    price: 30000,
    description: "A timeless black dress with a striking silhouette, perfect for elegant occasions."
  },
  3: {
    name: "Ivory Elegance Gown",
    price: 40000,
    description: "A beautiful ivory gown with a flowing design for special occasions."
  },
  4: {
    name: "Blush Pink Amara Occasion Dress",
    price: 30000,
    description: "A lovely blush pink outfit with a feminine and graceful appearance."
  },
  5: {
    name: "Golden Line Maxi Gown",
    price: 35000,
    description: "A flowing maxi gown featuring attractive golden detailing."
  },
  6: {
    name: "Zaya Crimson Flowing Gown",
    price: 30000,
    description: "A rich crimson gown with an elegant full-length design."
  },
  7: {
    name: "Soft Roya Gathered Dress",
    price: 30000,
    description: "A soft grey dress featuring a gathered waist and relaxed silhouette."
  },
  8: {
    name: "Ruby Evening Collection",
    price: 40000,
    description: "A striking ruby-coloured evening outfit with an elegant flowing design."
  },
  9: {
    name: "Roya Rosewood Flowing Kaftan",
    price: 25000,
    description: "A comfortable rosewood-coloured kaftan with a relaxed, modest fit."
  },
  10: {
    name: "Timeless Black Dress",
    price: 30000,
    description: "A classic black outfit with a simple and elegant appearance."
  },
  11: {
    name: "Burgundy Modest Kaftan",
    price: 15000,
    description: "A beautiful burgundy kaftan designed for comfortable and modest dressing."
  },
  12: {
    name: "Champagne Embellished Gown",
    price: 40000,
    description: "An elegant champagne-coloured gown with decorative detailing."
  },
  13: {
    name: "Silver Grey Draped Dress",
    price: 30000,
    description: "A sophisticated grey dress with a relaxed draped silhouette."
  },
  14: {
    name: "IQMA Signature Style",
    price: 35000,
    description: "A distinctive IQMA design showcasing an elegant combination of styles."
  },
  15: {
    name: "Zaya Blush Princess Maxi Gown",
    price: 35000,
    description: "A graceful blush pink maxi gown with a flowing princess-inspired silhouette."
  },
  16: {
    name: "Champagne Nala Luxe Gown",
    price: 40000,
    description: "A sophisticated champagne gown with an elegant fitted design."
  },
  17: {
    name: "Ruby Glamour Collection",
    price: 35000,
    description: "A beautiful ruby-inspired outfit with a flowing occasion-wear look."
  },
  18: {
    name: "Roya Rose Kaftan",
    price: 24000,
    description: "A relaxed dusty rose kaftan offering a graceful modest look."
  },
  19: {
    name: "Burgundy Grace Kaftan",
    price: 15000,
    description: "A burgundy kaftan with a loose and elegant silhouette."
  },
  20: {
    name: "Pink Dream Maxi Gown",
    price: 35000,
    description: "A lovely pink maxi gown with a flowing and feminine design."
  },
  21: {
    name: "Lavender Nala Elegance Set",
    price: 30000,
    description: "A stylish lavender outfit with a coordinated look."
  },

  // JOGGERS AND TOP (22–25)
  22: {
    name: "Purple Comfort Set",
    price: 25000,
    description: "A coordinated purple joggers and top set for comfortable everyday wear."
  },
  23: {
    name: "White Lounge Set",
    price: 25000,
    description: "A simple white two-piece set designed for relaxed everyday styling."
  },
  24: {
    name: "Black and White Casual Set",
    price: 25000,
    description: "A coordinated black and white casual set with a modern appearance."
  },
  25: {
    name: "Classic Everyday Set",
    price: 25000,
    description: "A versatile two-piece outfit suitable for relaxed everyday wear."
  },

  // READY TO WEAR (26–65)
  26: {
    name: "Selene Midnight Elegance Dress",
    price: 38000,
    description: "A stylish dark-toned dress with an elegant and timeless appearance."
  },
  27: {
    name: "Nova Sunshine Maxi Gown",
    price: 35000,
    description: "A beautiful yellow maxi gown with a flowing full-length silhouette."
  },
  28: {
    name: "Golden Glow Gown",
    price: 35000,
    description: "A vibrant yellow gown designed to make an elegant statement."
  },
  29: {
    name: "Roya Burgundy Fitted Dress",
    price: 30000,
    description: "A rich burgundy dress with a fitted silhouette and elegant detailing."
  },
  30: {
    name: "Rose Pink Kimono Modest Kaftan",
    price: 15000,
    description: "A relaxed rose pink kaftan offering comfortable modest styling."
  },
  31: {
    name: "Burgundy Flow Kimono Kaftan",
    price: 15000,
    description: "A flowing burgundy kaftan with a loose and comfortable fit."
  },
  32: {
    name: "Classic Black Kimono Kaftan",
    price: 15000,
    description: "A timeless black kaftan with a relaxed modest silhouette."
  },
  33: {
    name: "Roya Crimson Evening Gown",
    price: 35000,
    description: "A beautiful crimson gown with a graceful flowing design."
  },
  34: {
    name: "Golden Print Piece",
    price: 35000,
    description: "A coordinated outfit featuring an attractive golden print."
  },
  35: {
    name: "Brown Statement Set",
    price: 40000,
    description: "A sophisticated brown and chocolate coordinated outfit."
  },
  36: {
    name: "Nova Burgundy Evening Dress",
    price: 30000,
    description: "An elegant burgundy dress suitable for special occasions."
  },
  37: {
    name: "Nala Elegance Dress",
    price: 30000,
    description: "A beautiful mocha-toned dress with a graceful silhouette."
  },
  38: {
    name: "Champagne Zayla Sequin Dress",
    price: 23000,
    description: "A glamorous champagne-coloured outfit with decorative detailing."
  },
  39: {
    name: "Golden Print Piece",
    price: 35000,
    description: "A coordinated two-piece outfit with a stylish golden print."
  },
  40: {
    name: "Nala Pink Fabric Detail",
    price: 25000,
    description: "A pink fabric design showcasing a soft and feminine style."
  },
  41: {
    name: "Nala Blush Princess Gown",
    price: 35000,
    description: "A graceful blush pink gown with a flowing princess-inspired design."
  },
  42: {
    name: "Roselle Charm Dress",
    price: 30000,
    description: "A charming floral dress with a colourful and feminine appearance."
  },
  43: {
    name: "Rosewood Kaftan",
    price: 15000,
    description: "A relaxed rosewood kaftan with an elegant modest silhouette."
  },
  44: {
    name: "Grey Gathered Dress",
    price: 30000,
    description: "A grey outfit with a gathered design and relaxed fit."
  },
  45: {
    name: "Royal Blue Kimono Modest Dress",
    price: 15000,
    description: "A graceful royal blue outfit with a modest full-length design."
  },
  46: {
    name: "White Draped Gown",
    price: 30000,
    description: "A flowing white gown with a softly draped silhouette."
  },
  47: {
    name: "Sky Blue Occasion Dress",
    price: 32000,
    description: "A lovely sky blue dress suitable for elegant occasions."
  },
  48: {
    name: "Turquoise Elegance Dress",
    price: 30000,
    description: "A vibrant turquoise dress with a graceful full-length design."
  },
  49: {
    name: "Champagne Pleated Gown",
    price: 35000,
    description: "An elegant champagne-coloured gown featuring a pleated design."
  },
  50: {
    name: "Lemon Glow Kimono Kaftan",
    price: 15000,
    description: "A bright lemon-yellow kaftan with a relaxed modest fit."
  },
  51: {
    name: "Nova Sunshinе Piece",
    price: 35000,
    description: "A coordinated yellow outfit with a stylish matching design."
  },
  52: {
    name: "Nala Mocha Piece",
    price: 35000,
    description: "A coordinated mocha-coloured outfit with an elegant appearance."
  },
  53: {
    name: "Roya Rust Red Maxi Gown",
    price: 35000,
    description: "A rich rust-red maxi gown with a flowing silhouette."
  },
  54: {
    name: "Emerald and Gold Set",
    price: 40000,
    description: "A striking coordinated outfit combining emerald and gold tones."
  },
  55: {
    name: "Nova Rose Pink Maxi Gown",
    price: 35000,
    description: "A beautiful rose pink maxi gown with an elegant flowing design."
  },
  56: {
    name: "Royale Lilac Lavender Layered Dress",
    price: 35000,
    description: "A graceful lavender dress featuring a layered silhouette."
  },
  57: {
    name: "Soft Yellow Occasion Gown",
    price: 35000,
    description: "A soft yellow gown with an elegant full-length design."
  },
  58: {
    name: "Pink Princess Gown",
    price: 35000,
    description: "A flowing pink gown with a graceful princess-inspired silhouette."
  },
  59: {
    name: "Champagne Luxe Gown",
    price: 40000,
    description: "A sophisticated champagne-coloured gown with elegant detailing."
  },
  60: {
    name: "Silver Grey Gathered Dress",
    price: 30000,
    description: "A stylish silver-grey dress with a gathered design."
  },
  61: {
    name: "Nova Blush Pink Collection",
    price: 35000,
    description: "A beautiful blush pink outfit with a flowing feminine design."
  },
  62: {
    name: "Turquoise Pleated Dress",
    price: 30000,
    description: "A vibrant turquoise dress featuring a pleated silhouette."
  },
  63: {
    name: "Nala Mocha Piece",
    price: 35000,
    description: "A coordinated mocha outfit with a sophisticated appearance."
  },
  64: {
    name: "Royale Lavender Layered Gown",
    price: 35000,
    description: "A beautiful lavender gown featuring a layered flowing design."
  },
  65: {
    name: "Nova Lemon Yellow Maxi Gown",
    price: 35000,
    description: "A bright lemon-yellow maxi gown with an elegant full-length silhouette."
  },
};


const customDesignImages = [
  "custom-design-01.webp",
  "custom-design-02.webp",
  "custom-design-03.jpg",
  "custom-design-03.webp",
  "custom-design-04.webp",
  "custom-design-05.webp",
  "custom-design-06.webp",
  "custom-design-07.webp",
  "custom-design-08.webp",
  "custom-design-09.webp",
  "custom-design-10.webp",
  "custom-design-11.webp",
  "custom-design-12.jpg",
  "custom-design-13.jpg",
  "custom-design-14.webp",
  "custom-design-15.webp",
  "custom-design-16.webp",
  "custom-design-17.webp",
  "custom-design-18.webp",
  "custom-design-19.webp",
  "custom-design-20.webp",
];

const customDesigns = customDesignImages.map((image, index) => {
  const filename = image.replace(/\.(webp|jpg)$/, "");

  const slug =
    filename === "custom-design-03"
      ? `custom-design-03-${image.endsWith(".jpg") ? "jpg" : "webp"}`
      : index === 0
        ? "custom-design"
        : filename;

  const id = index + 1;
  const details = productDetails[id] || {};

  return createProduct(
    id,
    slug,
    details.name || "Custom Design",
    "Custom Designs",
    image,
    details.price ?? null,
    details.description
  );
});

const joggersImages = Array.from(
  { length: 4 },
  (_, index) => `joggers&top-${String(index + 1).padStart(2, "0")}.webp`
);

const joggersSets = joggersImages.map((image, index) => {
  const id = index + 22;
  const details = productDetails[id] || {};

  return createProduct(
    id,
    `joggers&top-${String(index + 1).padStart(2, "0")}`,
    details.name || "Joggers Set",
    "Joggers And Top",
    image,
    details.price ?? null,
    details.description
  );
});

const readyToWearNumbers = [
  ...Array.from({ length: 7 }, (_, index) => index + 1),
  ...Array.from({ length: 33 }, (_, index) => index + 9),
];

const readyToWear = readyToWearNumbers.map((number, index) => {
  const filename = `ready-to-wear-${String(number).padStart(2, "0")}.webp`;

  const id = index + 26;
  const details = productDetails[id] || {};

  return createProduct(
    id,
    `ready-to-wear-${String(number).padStart(2, "0")}`,
    details.name || "Ready-to-Wear",
    "Ready to Wear",
    filename,
    details.price ?? null,
    details.description
  );
});

export const products = [
  ...customDesigns,
  ...joggersSets,
  ...readyToWear,
];
