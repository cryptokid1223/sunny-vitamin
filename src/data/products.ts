export type Product = {
  id: string;
  slug: string;
  name: string;
  type: "tub" | "travel" | "bundle";
  description: string;
  price: number;
  compareAtPrice?: number;
  badge?: string;
  highlight?: string;
};

export const products: Product[] = [
  {
    id: "sunny-tub",
    slug: "sunny-tub",
    name: "The Sunny Tub",
    type: "tub",
    description:
      "30-day supply of premium vitamin powder with included scoop. Mix into water, juice, or smoothies for a new morning ritual.",
    price: 34.99,
    compareAtPrice: 44.99,
    badge: "Most Popular",
    highlight: "Full-body daily nutrition",
  },
  {
    id: "travel-pack",
    slug: "travel-pack",
    name: "The Travel Pack",
    type: "travel",
    description:
      "30 individual tear-and-pour pouches for backpacks, lunchboxes, and carry-ons. Same premium formula, ultimate convenience.",
    price: 39.99,
    compareAtPrice: 49.99,
    badge: "Perfect for on‑the‑go",
    highlight: "Vitamins on the go",
  },
  {
    id: "sunny-bundle",
    slug: "sunny-bundle",
    name: "The Sunny Bundle",
    type: "bundle",
    description:
      "One Sunny Tub and one Travel Pack — the setup most families choose for home and away coverage.",
    price: 59.99,
    compareAtPrice: 79.99,
    badge: "Best value — Save $20",
    highlight: "Best value for home + travel",
  },
];

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

