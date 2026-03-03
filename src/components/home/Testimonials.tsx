const testimonials = [
  {
    quote:
      "My daughter used to hide from vitamin time. Now she reminds ME every morning.",
    name: "Jessica R.",
    meta: "Mom of 2 (ages 4, 7)",
    initials: "JR",
  },
  {
    quote:
      "I spent months researching kids vitamins. The ingredient list here is exactly what I was looking for.",
    name: "David K.",
    meta: "Dad of 1 (age 5)",
    initials: "DK",
  },
  {
    quote:
      "The travel packs are genius. I throw a few in my bag and we're covered.",
    name: "Amanda S.",
    meta: "Mom of 3 (ages 3, 6, 9)",
    initials: "AS",
  },
  {
    quote:
      "My son's only motivation to take vitamins? Earning his monthly toy.",
    name: "Chris M.",
    meta: "Dad of 2 (ages 5, 8)",
    initials: "CM",
  },
  {
    quote:
      "Finally a vitamin brand that doesn't load up on sugar and call it healthy.",
    name: "Rachel T.",
    meta: "Mom of 1 (age 3)",
    initials: "RT",
  },
  {
    quote:
      "We switched from gummies and haven't looked back. The powder dissolves instantly.",
    name: "Marcus L.",
    meta: "Dad of 2 (ages 4, 6)",
    initials: "ML",
  },
];

export function Testimonials() {
  return (
    <section className="section bg-cream-50">
      <div className="page-container space-y-8">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-heading text-3xl text-navy-900 md:text-4xl">
              What parents are saying
            </h2>
          </div>
          <p className="text-xs text-warm-gray">
            ★★★★★ Loved by families in all 50 states
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {testimonials.map((t, idx) => (
            <article
              key={t.name}
              className={`flex flex-col justify-between rounded-card bg-white p-5 shadow-subtle ${
                idx % 3 === 0 ? "md:row-span-2" : ""
              }`}
            >
              <div className="mb-3 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sun-100 text-xs font-semibold text-navy-900">
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy-900">
                      {t.name}
                    </p>
                    <p className="text-[11px] text-warm-gray">{t.meta}</p>
                  </div>
                </div>
                <div className="text-xs text-sun-400">
                  {"★".repeat(5)}
                  <span className="sr-only">5 star review</span>
                </div>
              </div>
              <p className="text-sm leading-relaxed text-navy-800">{t.quote}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

