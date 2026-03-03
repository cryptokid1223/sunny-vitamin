import { Badge } from "@/components/ui/Badge";

const steps = [
  {
    title: "Scoop & Mix",
    description:
      "One scoop of Sunny Vitamin powder into water, juice, or a smoothie.",
    icon: "🥄",
  },
  {
    title: "Sip & Smile",
    description:
      "Kids love the taste — no fighting, no bribing, no gummy residue.",
    icon: "😊",
  },
  {
    title: "Track & Earn",
    description:
      "Track daily vitamins in the app and earn a surprise toy every month.",
    icon: "🏆",
  },
];

export function HowItWorks() {
  return (
    <section className="section">
      <div className="space-y-6 text-center">
        <Badge variant="pill" icon="1-2-3">
          Simple as 1-2-3
        </Badge>
        <h2 className="font-heading text-2xl font-semibold text-deep-navy sm:text-3xl">
          A routine kids actually look forward to.
        </h2>
        <p className="mx-auto max-w-2xl text-sm sm:text-base text-warm-gray">
          Designed for busy mornings and wiggly kids. Just scoop, mix, and mark
          it complete — Sunny Vitamin takes care of the rest.
        </p>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="card-soft flex flex-col items-start gap-3 bg-soft-cream/80 p-5 text-left transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-sunny-yellow/80 text-xl shadow-sm">
              <span aria-hidden>{step.icon}</span>
            </div>
            <h3 className="font-heading text-base font-semibold text-deep-navy">
              {index + 1}. {step.title}
            </h3>
            <p className="text-sm text-warm-gray">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

