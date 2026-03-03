"use client";

import { useState } from "react";
import { Accordion } from "@/components/ui/Accordion";

type Category = "Products" | "Ingredients" | "Shipping" | "Rewards";

const faqData: { category: Category; id: string; q: string; a: string }[] = [
  {
    category: "Products",
    id: "p1",
    q: "What ages is Sunny Vitamin designed for?",
    a: "Sunny Vitamin is generally formulated for kids ages 2–12. Every child is different, so we always recommend checking with your pediatrician before starting any new supplement, especially for children under 4.",
  },
  {
    category: "Products",
    id: "p2",
    q: "What’s the difference between the Tub and Travel Packs?",
    a: "The Sunny Tub lives on your counter and uses a reusable scoop for 30 servings. The Travel Pack contains 30 pre-measured tear-and-pour pouches that are perfect for backpacks, lunchboxes, and travel days. The formula inside is identical.",
  },
  {
    category: "Products",
    id: "p3",
    q: "How does the subscription work?",
    a: "Your subscription renews every 30 days so you always have a fresh supply on hand. We email you before each renewal and you can pause, skip, or cancel anytime from your account.",
  },
  {
    category: "Products",
    id: "p4",
    q: "Can I cancel anytime?",
    a: "Yes. There are no long-term commitments. You can cancel or pause your subscription at any time before your next renewal date.",
  },
  {
    category: "Products",
    id: "p5",
    q: "What flavors are available?",
    a: "Sunny Vitamin comes in three kid-approved flavors: Original Citrus, Berry Blast, and Tropical Twist. Many families keep two flavors on hand to let kids choose their favorite each morning.",
  },
  {
    category: "Ingredients",
    id: "i1",
    q: "What vitamins and minerals are included?",
    a: "Each serving includes 15 essential vitamins and minerals, including Vitamins A, C, D3, E, K, B6, B12, Folate, Iron, Zinc, Calcium, Magnesium, and more. Full supplement facts are printed on every package and available on each product page.",
  },
  {
    category: "Ingredients",
    id: "i2",
    q: "Is Sunny Vitamin sugar-free?",
    a: "Yes. Sunny Vitamin contains 0g added sugar and no artificial sweeteners. We use thoughtful flavor systems to create a lightly sweet taste without relying on sugar.",
  },
  {
    category: "Ingredients",
    id: "i3",
    q: "Is it allergen-free?",
    a: "Sunny Vitamin is free from the Top 8 major allergens, including milk, eggs, fish, shellfish, tree nuts, peanuts, wheat, and soy. However, always read the label carefully and consult your pediatrician if your child has specific sensitivities.",
  },
  {
    category: "Ingredients",
    id: "i4",
    q: "Where is it manufactured?",
    a: "All Sunny Vitamin products are manufactured in the USA in cGMP-compliant facilities that specialize in pediatric nutrition.",
  },
  {
    category: "Ingredients",
    id: "i5",
    q: "Is it third-party tested?",
    a: "Yes. Every batch is third-party tested for purity and potency. We only ship product that meets our strict quality standards.",
  },
  {
    category: "Shipping",
    id: "s1",
    q: "How long does shipping take?",
    a: "Most orders leave our warehouse within 1–2 business days and arrive within 3–5 business days for U.S. customers, depending on your location.",
  },
  {
    category: "Shipping",
    id: "s2",
    q: "Is shipping free?",
    a: "Shipping is free on subscription orders and any one-time order over $50. For smaller orders, we charge a simple flat rate at checkout.",
  },
  {
    category: "Shipping",
    id: "s3",
    q: "Do you ship internationally?",
    a: "We currently ship within the United States only, but we’re actively exploring international options. Join our email list to be the first to know when we expand.",
  },
  {
    category: "Shipping",
    id: "s4",
    q: "What if my order arrives damaged?",
    a: "If your order arrives damaged or something doesn’t look right, contact our support team with photos and your order number. We’ll make it right with a replacement or refund.",
  },
  {
    category: "Shipping",
    id: "s5",
    q: "Can I change my shipping address?",
    a: "Yes. You can update your shipping address from your account dashboard at any time. For orders already processing, reach out to support and we’ll do our best to help.",
  },
  {
    category: "Rewards",
    id: "r1",
    q: "How does the Sunny Rewards tracker work?",
    a: "Each day your child takes their vitamins, you mark it in the Sunny tracker. The tracker keeps count of your progress, builds streaks, and shows you how close you are to unlocking a monthly reward.",
  },
  {
    category: "Rewards",
    id: "r2",
    q: "How many days do I need to earn a toy?",
    a: "Complete at least 25 days in a single month to unlock toy selection for that month. It’s designed to celebrate consistency without requiring perfection.",
  },
  {
    category: "Rewards",
    id: "r3",
    q: "When does the toy ship?",
    a: "Once you’ve unlocked your reward and selected a toy, it will automatically be added to your next Sunny Vitamin shipment and delivered at no extra charge.",
  },
  {
    category: "Rewards",
    id: "r4",
    q: "Can my child pick any toy?",
    a: "Each month we curate a small collection of rewards that are age-appropriate, safe, and fun. Your child can pick one toy from the available selection for that month.",
  },
  {
    category: "Rewards",
    id: "r5",
    q: "What if we miss a month?",
    a: "Life happens. If you don’t hit 25 days in a given month, you’ll simply try again the following month. There are no penalties or fees for missed months.",
  },
];

export default function FaqPage() {
  const [category, setCategory] = useState<Category>("Products");

  const categories: Category[] = [
    "Products",
    "Ingredients",
    "Shipping",
    "Rewards",
  ];

  const filtered = faqData.filter((item) => item.category === category);

  return (
    <div className="section bg-cream-50">
      <div className="page-container space-y-8">
        <header className="space-y-3 text-center">
          <h1 className="font-heading text-3xl text-navy-900 md:text-4xl">
            Frequently Asked Questions
          </h1>
        </header>

        <div className="flex justify-center">
          <div className="inline-flex rounded-full bg-cream-100 p-1 text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-full px-3 py-1 ${
                  category === cat
                    ? "bg-white text-navy-900 shadow-subtle"
                    : "text-warm-gray"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <Accordion
          items={filtered.map((item) => ({
            id: item.id,
            question: item.q,
            answer: item.a,
          }))}
        />
      </div>
    </div>
  );
}

