import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function RewardTeaser() {
  return (
    <section className="section rounded-3xl bg-gradient-to-r from-sky-blue/40 via-sunny-yellow/40 to-soft-peach">
      <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-center md:text-left">
        <div className="flex-1 space-y-4">
          <h2 className="font-heading text-2xl font-semibold text-deep-navy sm:text-3xl">
            Every Scoop Earns a Surprise!
          </h2>
          <p className="max-w-xl text-sm sm:text-base text-deep-navy/80">
            Track your child&apos;s daily vitamins. At the end of the month,
            they pick a toy that ships free with their next order. Healthy
            habits, instantly more fun.
          </p>
          <Link href="/rewards">
            <Button size="md">See How It Works</Button>
          </Link>
        </div>
        <div className="flex flex-1 items-center justify-center gap-4">
          {["🦕", "🚀", "🦄"].map((emoji) => (
            <div
              key={emoji}
              className="flex h-20 w-20 items-center justify-center rounded-3xl bg-cloud-white text-3xl shadow-md shadow-sunny-yellow/30"
              aria-hidden
            >
              {emoji}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

