export type ModelPath = `/models/${string}.${"glb" | "usdz"}`;
export type PosterPath = `/posters/${string}.svg`;

export type ProductVariant = {
  id: string;
  name: string;
  finish: string;
  colorHex: string;
  modelSrc: ModelPath;
  iosSrc?: ModelPath;
  posterSrc: PosterPath;
};

export type ProductDimensions = {
  width: string;
  depth: string;
  height: string;
};

export type Product = {
  id: string;
  title: string;
  category: string;
  description: string;
  dimensions: ProductDimensions;
  price: number;
  currency: "USD";
  thumbnail: PosterPath;
  variants: ProductVariant[];
};

export const products = [
  {
    id: "modern-sofa",
    title: "Modern Sofa",
    category: "Living room",
    description:
      "A low-profile three-seat sofa with soft cushions, slim oak legs, and compact proportions for apartments or open-plan rooms.",
    dimensions: {
      width: "84 in",
      depth: "36 in",
      height: "31 in",
    },
    price: 1299,
    currency: "USD",
    thumbnail: "/posters/sofa.svg",
    variants: [
      {
        id: "sofa-gray",
        name: "Cloud gray",
        finish: "Woven performance fabric",
        colorHex: "#8B9198",
        modelSrc: "/models/sofa-gray.glb",
        posterSrc: "/posters/sofa.svg",
      },
      {
        id: "sofa-blue",
        name: "Blue fabric",
        finish: "Textured recycled weave",
        colorHex: "#315A7D",
        modelSrc: "/models/sofa-blue.glb",
        posterSrc: "/posters/sofa.svg",
      },
      {
        id: "sofa-cream",
        name: "Warm cream",
        finish: "Soft boucle upholstery",
        colorHex: "#D9CCB7",
        modelSrc: "/models/sofa-cream.glb",
        posterSrc: "/posters/sofa.svg",
      },
    ],
  },
  {
    id: "lounge-chair",
    title: "Lounge Chair",
    category: "Accent seating",
    description:
      "A sculpted lounge chair with a generous seat, angled back, and a compact footprint that works beside a sofa or reading nook.",
    dimensions: {
      width: "32 in",
      depth: "34 in",
      height: "33 in",
    },
    price: 549,
    currency: "USD",
    thumbnail: "/posters/lounge-chair.svg",
    variants: [
      {
        id: "chair-black",
        name: "Black leather",
        finish: "Matte leatherette",
        colorHex: "#1F2328",
        modelSrc: "/models/chair-black.glb",
        posterSrc: "/posters/lounge-chair.svg",
      },
      {
        id: "chair-cognac",
        name: "Cognac tan",
        finish: "Vegan leather",
        colorHex: "#A25F35",
        modelSrc: "/models/chair-cognac.glb",
        posterSrc: "/posters/lounge-chair.svg",
      },
    ],
  },
  {
    id: "coffee-table",
    title: "Coffee Table",
    category: "Tables",
    description:
      "A rounded rectangular coffee table with softened corners, a lower shelf, and a stain-resistant wood finish.",
    dimensions: {
      width: "46 in",
      depth: "24 in",
      height: "16 in",
    },
    price: 399,
    currency: "USD",
    thumbnail: "/posters/coffee-table.svg",
    variants: [
      {
        id: "coffee-table-oak",
        name: "Natural oak",
        finish: "Light oak veneer",
        colorHex: "#C89F67",
        modelSrc: "/models/coffee-table-oak.glb",
        posterSrc: "/posters/coffee-table.svg",
      },
      {
        id: "coffee-table-walnut",
        name: "Walnut",
        finish: "Satin walnut veneer",
        colorHex: "#6B442F",
        modelSrc: "/models/coffee-table-walnut.glb",
        posterSrc: "/posters/coffee-table.svg",
      },
    ],
  },
  {
    id: "office-chair",
    title: "Office Chair",
    category: "Workspace",
    description:
      "An ergonomic task chair with breathable mesh, adjustable height, tilt tension, and quiet casters for home offices.",
    dimensions: {
      width: "27 in",
      depth: "27 in",
      height: "42 in",
    },
    price: 449,
    currency: "USD",
    thumbnail: "/posters/office-chair.svg",
    variants: [
      {
        id: "office-chair-charcoal",
        name: "Charcoal mesh",
        finish: "Breathable mesh",
        colorHex: "#35383D",
        modelSrc: "/models/office-chair-charcoal.glb",
        posterSrc: "/posters/office-chair.svg",
      },
      {
        id: "office-chair-white",
        name: "White frame",
        finish: "White polymer and gray mesh",
        colorHex: "#E8ECEF",
        modelSrc: "/models/office-chair-white.glb",
        posterSrc: "/posters/office-chair.svg",
      },
    ],
  },
  {
    id: "floor-lamp",
    title: "Floor Lamp",
    category: "Lighting",
    description:
      "A slim arched floor lamp with a weighted base and warm diffuse shade for living rooms, bedrooms, and reading corners.",
    dimensions: {
      width: "18 in",
      depth: "18 in",
      height: "64 in",
    },
    price: 229,
    currency: "USD",
    thumbnail: "/posters/floor-lamp.svg",
    variants: [
      {
        id: "floor-lamp-brass",
        name: "Brushed brass",
        finish: "Warm brushed metal",
        colorHex: "#B8914D",
        modelSrc: "/models/floor-lamp-brass.glb",
        posterSrc: "/posters/floor-lamp.svg",
      },
      {
        id: "floor-lamp-black",
        name: "Matte black",
        finish: "Powder-coated steel",
        colorHex: "#202124",
        modelSrc: "/models/floor-lamp-black.glb",
        posterSrc: "/posters/floor-lamp.svg",
      },
    ],
  },
] satisfies Product[];

export const formatCurrency = (price: number, currency: Product["currency"]) =>
  new Intl.NumberFormat("en-US", {
    currency,
    maximumFractionDigits: 0,
    style: "currency",
  }).format(price);
