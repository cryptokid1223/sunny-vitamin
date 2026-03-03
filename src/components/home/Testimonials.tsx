import { testimonials } from "@/data/testimonials";

export function Testimonials() {
  return (
    <section className="section">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-deep-navy sm:text-3xl">
            Happy Parents, Healthy Kids
          </h2>
          <p className="mt-2 max-w-xl text-sm sm:text-base text-warm-gray">
            Real families using Sunny Vitamin to turn everyday vitamins into a
            moment everyone looks forward to.
          </p>
        </div>
        <p className="text-xs text-warm-gray">
          ★★★★★ Rated 4.9/5 by parents like you
        </p>
      </div>

      <div className="mt-6 overflow-x-auto pb-2">
        <div className="flex min-w-full gap-4">
          {testimonials.map((t) => (
            <article
              key={t.id}
              className="min-w-[260px] max-w-xs flex-1 rounded-2xl bg-soft-cream p-5 shadow-sm ring-1 ring-black/5"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-sunny-yellow text-xs font-semibold text-deep-navy"
                    aria-hidden
                  >
                    {t.initials}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-deep-navy">
                      {t.parentName}
                    </p>
                    <p className="text-xs text-warm-gray">
                      Parent of a {t.childAge}-year-old
                    </p>
                  </div>
                </div>
                <div className="text-xs text-[#f59e0b]">
                  {"★".repeat(5)}
                  <span className="sr-only">5 star review</span>
                </div>
              </div>
              <p className="text-sm text-warm-gray">{t.quote}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

