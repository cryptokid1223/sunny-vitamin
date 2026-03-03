import { Shield, CheckCircle2, XCircle } from "lucide-react";

const whatsIn = [
  "Vitamin D3",
  "Vitamin C",
  "Zinc",
  "Iron",
  "Probiotics",
  "Omega-3",
  "Vitamin B12",
  "Folate",
];

const whatsNot = [
  "No Sugar",
  "No Artificial Colors",
  "No Gelatin",
  "No GMOs",
  "No Gluten",
  "No Top 8 Allergens",
];

export function Ingredients() {
  return (
    <section className="section rounded-3xl bg-cloud-white">
      <div className="grid gap-10 md:grid-cols-[1.1fr,0.9fr]">
        <div>
          <h2 className="font-heading text-2xl font-semibold text-deep-navy sm:text-3xl">
            What&apos;s Inside (And What&apos;s Not)
          </h2>
          <p className="mt-2 max-w-xl text-sm sm:text-base text-warm-gray">
            We believe in radical transparency. Every scoop of Sunny Vitamin is
            packed with science-backed nutrients and absolutely nothing that
            doesn&apos;t belong.
          </p>

          <div className="mt-6 space-y-4">
            <div>
              <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-deep-navy">
                <CheckCircle2 className="h-4 w-4 text-mint-green" />
                What&apos;s in
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {whatsIn.map((item) => (
                  <span
                    key={item}
                    className="pill bg-mint-green/20 text-xs text-deep-navy ring-1 ring-mint-green/40"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-2 font-heading text-sm font-semibold text-deep-navy">
                <XCircle className="h-4 w-4 text-sunny-orange" />
                What&apos;s not
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {whatsNot.map((item) => (
                  <span
                    key={item}
                    className="pill bg-[#ffe4e6] text-xs text-deep-navy ring-1 ring-[#fb7185]/40"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-6 rounded-3xl bg-soft-cream p-6 shadow-sm">
          <div className="flex items-start gap-3">
            <div className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-sunny-yellow/80 text-deep-navy shadow-sm">
              <Shield className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-heading text-sm font-semibold text-deep-navy">
                Trust, built in.
              </h3>
              <p className="mt-1 text-sm text-warm-gray">
                Formulated with pediatric experts, manufactured in a cGMP
                facility, and independently tested for purity and potency.
              </p>
            </div>
          </div>

          <div className="grid gap-3 text-xs text-deep-navy sm:grid-cols-3">
            <div className="rounded-2xl bg-cloud-white px-3 py-3 text-center shadow-sm">
              <p className="font-heading text-[11px] font-semibold uppercase tracking-wide">
                Pediatrician Approved
              </p>
            </div>
            <div className="rounded-2xl bg-cloud-white px-3 py-3 text-center shadow-sm">
              <p className="font-heading text-[11px] font-semibold uppercase tracking-wide">
                Third-Party Tested
              </p>
            </div>
            <div className="rounded-2xl bg-cloud-white px-3 py-3 text-center shadow-sm">
              <p className="font-heading text-[11px] font-semibold uppercase tracking-wide">
                Made in the USA
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

