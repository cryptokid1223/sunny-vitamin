export type FaqItem = {
  id: string;
  category:
    | "About Our Vitamins"
    | "Ordering & Shipping"
    | "The Rewards Program"
    | "Ingredients & Safety";
  question: string;
  answer: string;
};

export const faqs: FaqItem[] = [
  {
    id: "about-1",
    category: "About Our Vitamins",
    question: "What is Sunny Vitamin?",
    answer:
      "Sunny Vitamin is a clean, delicious vitamin powder you can mix into water, juice, or smoothies. It was created by parents and pediatric experts who were tired of sugar-loaded gummies and chalky tablets.",
  },
  {
    id: "about-2",
    category: "About Our Vitamins",
    question: "What ages is Sunny Vitamin for?",
    answer:
      "Sunny Vitamin is formulated for most kids ages 2–12. Always talk with your pediatrician before starting any new supplement, especially for children under 4.",
  },
  {
    id: "about-3",
    category: "About Our Vitamins",
    question: "How does the powder taste?",
    answer:
      "Kids describe Sunny Vitamin as “lemonade meets juice box.” It’s lightly sweet, never syrupy, and designed to blend seamlessly into everyday drinks.",
  },
  {
    id: "order-1",
    category: "Ordering & Shipping",
    question: "How long does shipping take?",
    answer:
      "Most orders ship within 1–2 business days and arrive in 3–5 business days within the continental U.S.",
  },
  {
    id: "order-2",
    category: "Ordering & Shipping",
    question: "Do you offer subscriptions?",
    answer:
      "Yes. Subscribe & Save delivers Sunny Vitamin on your schedule and saves you 15% on every order. You can pause, skip, or cancel anytime.",
  },
  {
    id: "order-3",
    category: "Ordering & Shipping",
    question: "What is your return policy?",
    answer:
      "If you’re not completely in love with Sunny Vitamin within 30 days, reach out to our support team. We’ll help with a refund or replacement.",
  },
  {
    id: "rewards-1",
    category: "The Rewards Program",
    question: "How does the Sunny Rewards program work?",
    answer:
      "Mark each day your child takes their vitamins in the Sunny tracker. Hit your monthly goal and unlock a surprise toy that ships free with your next order.",
  },
  {
    id: "rewards-2",
    category: "The Rewards Program",
    question: "Do I have to create an account to track rewards?",
    answer:
      "You can use the on-site tracker without an account, but creating one lets you sync progress across devices and households.",
  },
  {
    id: "rewards-3",
    category: "The Rewards Program",
    question: "Can siblings earn toys separately?",
    answer:
      "Yes. Many families create one profile per child so each kid can see their own streaks and rewards.",
  },
  {
    id: "safety-1",
    category: "Ingredients & Safety",
    question: "Is Sunny Vitamin allergen-friendly?",
    answer:
      "Sunny Vitamin contains no gluten, dairy, soy, nuts, or eggs and is free from the Top 8 major allergens. Always review the label and consult your pediatrician for specific concerns.",
  },
  {
    id: "safety-2",
    category: "Ingredients & Safety",
    question: "Is Sunny Vitamin sugar-free?",
    answer:
      "Yes. Sunny Vitamin contains no added sugar and no artificial sweeteners. The light sweetness comes from carefully selected, kid-friendly ingredients.",
  },
  {
    id: "safety-3",
    category: "Ingredients & Safety",
    question: "Are your vitamins third-party tested?",
    answer:
      "Every batch is third-party tested for purity and potency, and our products are made in a cGMP-compliant facility in the USA.",
  },
];

export const faqCategories: FaqItem["category"][] = [
  "About Our Vitamins",
  "Ordering & Shipping",
  "The Rewards Program",
  "Ingredients & Safety",
];

