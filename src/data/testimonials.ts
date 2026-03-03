export type Testimonial = {
  id: string;
  parentName: string;
  childAge: number;
  quote: string;
  initials: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    parentName: "Maya R.",
    childAge: 5,
    quote:
      "Sunny Vitamin turned vitamin battles into a morning ritual my daughter actually reminds me about.",
    initials: "MR",
  },
  {
    id: "t2",
    parentName: "Jordan P.",
    childAge: 7,
    quote:
      "We love the clean ingredient list and our pediatrician approved it right away.",
    initials: "JP",
  },
  {
    id: "t3",
    parentName: "Alex G.",
    childAge: 4,
    quote:
      "No more sticky gummies on the car seat. The travel packs are a game changer for us.",
    initials: "AG",
  },
  {
    id: "t4",
    parentName: "Priya K.",
    childAge: 9,
    quote:
      "The rewards calendar is genius. Our son is so motivated by picking his end-of-month toy.",
    initials: "PK",
  },
];

