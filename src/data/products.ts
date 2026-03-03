export type Product = {
  id: string;
  name: string;
  type: "tub" | "travel" | "bundle";
  flavor?: "original" | "berry" | "tropical" | "mixed";
  description: string;
  price: number;
  badge?: string;
};

export const products: Product[] = [
  {
    id: "sunny-tub-original",
    name: "Sunny Tub — Original Blend",
    type: "tub",
    flavor: "original",
    description:
      "30-day supply of premium vitamin powder with a reusable scoop. Light citrus flavor kids love.",
    price: 34.99,
  },
  {
    id: "sunny-tub-berry",
    name: "Sunny Tub — Berry Blast",
    type: "tub",
    flavor: "berry",
    description:
      "Bright berry flavor with the same clean, kid-approved formula. Perfect for smoothies.",
    price: 34.99,
  },
  {
    id: "sunny-tub-tropical",
    name: "Sunny Tub — Tropical Twist",
    type: "tub",
    flavor: "tropical",
    description:
      "Sunshine-in-a-glass tropical flavor inspired by pineapple and mango.",
    price: 34.99,
  },
  {
    id: "sunny-travel-original",
    name: "Sunny Travel Pack — Original Blend",
    type: "travel",
    flavor: "original",
    description:
      "30 individual pouches of Original Blend. Tear, pour, and go for school or busy mornings.",
    price: 39.99,
  },
  {
    id: "sunny-travel-berry",
    name: "Sunny Travel Pack — Berry Blast",
    type: "travel",
    flavor: "berry",
    description:
      "Berry-forward powder in pre-measured pouches for mess-free, on-the-go vitamins.",
    price: 39.99,
  },
  {
    id: "sunny-travel-tropical",
    name: "Sunny Travel Pack — Tropical Twist",
    type: "travel",
    flavor: "tropical",
    description:
      "Tropical Twist in grab-and-go pouches kids can enjoy anywhere.",
    price: 39.99,
  },
  {
    id: "sunny-bundle",
    name: "The Sunny Bundle",
    type: "bundle",
    flavor: "mixed",
    description:
      "One Sunny Tub and one Sunny Travel Pack in your favorite flavor. Home and away, covered.",
    price: 64.99,
    badge: "Save $10",
  },
  {
    id: "sunny-family-pack",
    name: "The Sunny Family Pack",
    type: "bundle",
    flavor: "mixed",
    description:
      "Two Sunny Tubs and two Sunny Travel Packs for multi-kid households and big vitamin goals.",
    price: 119.99,
    badge: "Best Value",
  },
];

export function getProductById(id: string) {
  return products.find((p) => p.id === id);
}

