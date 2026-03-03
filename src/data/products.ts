export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  price: number;
  originalPrice: number;
  badge: string;
  color: "sage" | "coral" | "sun";
  flavors: string[];
  features: string[];
};

export const products: Product[] = [
  {
    slug: "sunny-tub",
    name: "The Sunny Tub",
    tagline: "30-day supply of premium vitamin powder",
    description:
      "Everything your child needs in one daily scoop. Our signature tub comes with a custom scoop and 30 servings of clean, science-backed vitamin powder. Mix into water, juice, smoothies, or even yogurt.",
    price: 34.99,
    originalPrice: 44.99,
    badge: "MOST POPULAR",
    color: "sage",
    flavors: ["Original", "Berry Blast", "Tropical Twist"],
    features: [
      "30 servings per tub",
      "Includes measuring scoop",
      "15 essential vitamins & minerals",
      "0g added sugar",
      "Mixes into any drink",
    ],
  },
  {
    slug: "travel-pack",
    name: "The Travel Pack",
    tagline: "30 individual pouches for on-the-go nutrition",
    description:
      "The same premium formula in perfectly portioned single-serve pouches. Tear, pour into any drink, and go. Perfect for school lunches, travel days, sleepovers, and busy mornings.",
    price: 39.99,
    originalPrice: 49.99,
    badge: "PERFECT FOR ON-THE-GO",
    color: "coral",
    flavors: ["Original", "Berry Blast", "Tropical Twist"],
    features: [
      "30 individual pouches",
      "Tear-and-pour convenience",
      "15 essential vitamins & minerals",
      "0g added sugar",
      "TSA-friendly size",
    ],
  },
  {
    slug: "sunny-bundle",
    name: "The Sunny Bundle",
    tagline: "1 Tub + 1 Travel Pack — Best Value",
    description:
      "The complete Sunny Vitamin setup. Keep the tub at home for your morning routine, and stash travel packs in backpacks, gym bags, and suitcases. Most families choose this.",
    price: 59.99,
    originalPrice: 79.98,
    badge: "BEST VALUE — SAVE $20",
    color: "sun",
    flavors: ["Original", "Berry Blast", "Tropical Twist"],
    features: [
      "1 full-size tub (30 servings)",
      "30 travel pouches",
      "15 essential vitamins & minerals",
      "0g added sugar",
      "Free shipping always",
    ],
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

