export type ProductCategory = "t-shirts" | "shirts" | "hoodies" | "bottoms" | "outerwear";

export type OfferCategory = Exclude<ProductCategory, "outerwear">;

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  compareAtPrice?: number;
  sizes: string[];
  images: [string, string];
  featuredOrder: number;
  isNew: boolean;
}

export type SaleOffer =
  | {
      category: "t-shirts";
      title: string;
      terms: string;
      mode: "buy-2-get-1";
      image: string;
    }
  | {
      category: "hoodies" | "shirts" | "bottoms";
      title: string;
      terms: string;
      mode: "percent";
      percent: number;
      image: string;
    };

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  "t-shirts": "T-shirts",
  shirts: "Shirts",
  hoodies: "Hoodies",
  bottoms: "Bottoms",
  outerwear: "Outerwear",
};

export const SALE_OFFERS: Record<OfferCategory, SaleOffer> = {
  "t-shirts": {
    category: "t-shirts",
    title: "T-shirts",
    terms: "Buy 2, get 1 free",
    mode: "buy-2-get-1",
    image: "/images/tee-oversized-front.jpg",
  },
  hoodies: {
    category: "hoodies",
    title: "Hoodies",
    terms: "Flat 40% off",
    mode: "percent",
    percent: 40,
    image: "/images/hoodie-front.jpg",
  },
  shirts: {
    category: "shirts",
    title: "Shirts",
    terms: "Flat 50% off",
    mode: "percent",
    percent: 50,
    image: "/images/shirt-tailored-front.jpg",
  },
  bottoms: {
    category: "bottoms",
    title: "Bottoms",
    terms: "Flat 45% off",
    mode: "percent",
    percent: 45,
    image: "/images/trousers-front.jpg",
  },
};

export const PRODUCTS: Product[] = [
  {
    id: "tee-essential",
    slug: "oversized-essential-tee",
    name: "Oversized Essential T-Shirt",
    category: "t-shirts",
    description: "A generous silhouette in substantial cotton, finished with a quietly refined neckline.",
    price: 1290,
    compareAtPrice: 1890,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    images: ["/images/tee-oversized-front.jpg", "/images/tee-oversized-detail.jpg"],
    featuredOrder: 1,
    isNew: true,
  },
  {
    id: "tee-signature",
    slug: "signature-cotton-t-shirt",
    name: "Signature Cotton T-Shirt",
    category: "t-shirts",
    description: "An everyday essential with a clean line, soft hand-feel and considered weight.",
    price: 1490,
    compareAtPrice: 1990,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    images: ["/images/tee-cotton-front.jpg", "/images/tee-cotton-detail.jpg"],
    featuredOrder: 2,
    isNew: true,
  },
  {
    id: "hoodie-relaxed",
    slug: "premium-relaxed-hoodie",
    name: "Premium Relaxed Hoodie",
    category: "hoodies",
    description: "A softly structured layer with a brushed interior and an effortless, relaxed fit.",
    price: 3990,
    compareAtPrice: 5490,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    images: ["/images/hoodie-front.jpg", "/images/hoodie-detail.jpg"],
    featuredOrder: 3,
    isNew: true,
  },
  {
    id: "shirt-tailored",
    slug: "classic-tailored-shirt",
    name: "Classic Tailored Shirt",
    category: "shirts",
    description: "A modern wardrobe anchor, shaped with a fluid drape and precise finishing.",
    price: 3290,
    compareAtPrice: 4490,
    sizes: ["XS", "S", "M", "L", "XL"],
    images: ["/images/shirt-tailored-front.jpg", "/images/shirt-tailored-detail.jpg"],
    featuredOrder: 4,
    isNew: true,
  },
  {
    id: "shirt-oxford",
    slug: "oversized-oxford-shirt",
    name: "Oversized Oxford Shirt",
    category: "shirts",
    description: "A familiar Oxford weave reimagined with extra room and a relaxed, unisex shape.",
    price: 3490,
    compareAtPrice: 4790,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    images: ["/images/oxford-front.jpg", "/images/oxford-detail.jpg"],
    featuredOrder: 5,
    isNew: false,
  },
  {
    id: "trousers-straight",
    slug: "everyday-straight-fit-trousers",
    name: "Everyday Straight-Fit Trousers",
    category: "bottoms",
    description: "An easy straight leg in a refined, weighty fabric made for everyday movement.",
    price: 3790,
    compareAtPrice: 4990,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    images: ["/images/trousers-front.jpg", "/images/trousers-detail.jpg"],
    featuredOrder: 6,
    isNew: true,
  },
  {
    id: "pants-cargo",
    slug: "relaxed-cargo-pants",
    name: "Relaxed Cargo Pants",
    category: "bottoms",
    description: "Utility details meet a clean silhouette in a comfortable, considered cargo pant.",
    price: 3990,
    compareAtPrice: 5290,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    images: ["/images/cargo-front.jpg", "/images/cargo-detail.jpg"],
    featuredOrder: 7,
    isNew: false,
  },
  {
    id: "jacket-signature",
    slug: "signature-unisex-jacket",
    name: "Signature Unisex Jacket",
    category: "outerwear",
    description: "A versatile, lightly structured layer with an architectural collar and clean finish.",
    price: 6490,
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: ["/images/jacket-front.jpg", "/images/jacket-detail.jpg"],
    featuredOrder: 8,
    isNew: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((product) => product.slug === slug);
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}