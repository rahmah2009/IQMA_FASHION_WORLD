
const createProduct = (id, slug, name, category, image) => ({
  id,
  slug,
  name,
  category,
  price: null,
  image: `/images/products/${image}`,
  description: "Product details and pricing will be confirmed.",
});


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

  return createProduct(
    index + 1,
    slug,
    "Custom Design",
    "Custom Designs",
    image
  );
});

const joggersImages = Array.from(
  { length: 4 },
  (_, index) => `joggers&top-${String(index + 1).padStart(2, "0")}.webp`
);

const joggersSets = joggersImages.map((image, index) =>
  createProduct(
    index + 22,
    `joggers&top-${String(index + 1).padStart(2, "0")}`,
    "Joggers Set",
    "Joggers And Top",
    image
  )
);

const readyToWearNumbers = [
  ...Array.from({ length: 7 }, (_, index) => index + 1),
  ...Array.from({ length: 33 }, (_, index) => index + 9),
];

const readyToWear = readyToWearNumbers.map((number, index) => {
  const filename = `ready-to-wear-${String(number).padStart(2, "0")}.webp`;

  return createProduct(
    index + 26,
    `ready-to-wear-${String(number).padStart(2, "0")}`,
    "Ready-to-Wear",
    "Ready to Wear",
    filename
  );
});

export const products = [
  ...customDesigns,
  ...joggersSets,
  ...readyToWear,
];
