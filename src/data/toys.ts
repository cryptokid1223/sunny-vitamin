export type Toy = {
  id: string;
  name: string;
  description: string;
  category: "boys" | "girls";
  color: string;
  emoji: string;
};

export const toys: Toy[] = [
  {
    id: "toy-dino",
    name: "Sunny the Explorer Dinosaur",
    description: "A mini dinosaur figure ready for adventure.",
    category: "boys",
    color: "bg-mint-green",
    emoji: "🦕",
  },
  {
    id: "toy-rocket",
    name: "Rocket Ship Builder Kit",
    description: "Five-piece snap-together rocket ship for little astronauts.",
    category: "boys",
    color: "bg-sky-blue",
    emoji: "🚀",
  },
  {
    id: "toy-stickers-adventure",
    name: "Sunny Sticker Pack — Adventure Edition",
    description: "20 holographic stickers with explorer themes.",
    category: "boys",
    color: "bg-sunny-orange",
    emoji: "⭐",
  },
  {
    id: "toy-unicorn",
    name: "Sunny the Unicorn Friend",
    description: "A mini unicorn figure with a rainbow mane.",
    category: "girls",
    color: "bg-soft-peach",
    emoji: "🦄",
  },
  {
    id: "toy-bracelet",
    name: "Charm Bracelet Kit",
    description: "Make-your-own bracelet with eight sunny charms.",
    category: "girls",
    color: "bg-mint-green",
    emoji: "💖",
  },
  {
    id: "toy-stickers-rainbow",
    name: "Sunny Sticker Pack — Rainbow Edition",
    description: "20 holographic stickers with rainbow themes.",
    category: "girls",
    color: "bg-sunny-yellow",
    emoji: "🌈",
  },
];

