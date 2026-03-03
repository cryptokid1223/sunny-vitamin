import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function RewardsTeaser() {
  const steps = [
    "Take vitamins daily",
    "Watch progress grow",
    "Hit 25 days",
    "Pick a toy!",
  ];

  return (
    <section className="section bg-sun-50">
      <div className="page-container space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 className="font-heading text-3xl text-navy-900 md:text-4xl">
            Every scoop earns them a surprise.
          </h2>
          <p className="text-sm text-warm-gray md:text-base">
            The Sunny Rewards program turns consistency into excitement with
            real, tangible rewards at the end of every month.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-[2fr,1fr] md:items-center">
          <div className="space-y-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              {steps.map((label, index) => (
                <div
                  key={label}
                  className="flex flex-1 flex-col items-center gap-2 text-center"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sun-100 text-xs font-semibold text-navy-900">
                    {index + 1}
                  </div>
                  <p className="text-xs font-medium text-navy-900">{label}</p>
                  {index < steps.length - 1 && (
                    <div className="hidden h-px w-16 bg-sun-200 md:block" />
                  )}
                </div>
              ))}
            </div>
            <Link href="/rewards">
              <Button size="md">Learn more about Sunny Rewards</Button>
            </Link>
          </div>

          <div className="flex items-center justify-center gap-3">
            {["🦕", "🚀", "🦄"].map((emoji, idx) => (
              <div
                key={idx}
                className="flex h-20 w-20 items-center justify-center rounded-[24px] bg-cream-100 text-3xl opacity-80"
              >
                {emoji}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

