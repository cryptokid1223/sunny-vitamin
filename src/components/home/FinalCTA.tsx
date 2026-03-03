import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function FinalCTA() {
  return (
    <section className="bg-navy-900 py-16 md:py-20">
      <div className="page-container text-center text-cream-50">
        <h2 className="font-heading text-3xl tracking-tight md:text-4xl">
          Ready to make vitamins the best part of their day?
        </h2>
        <p className="mt-3 text-sm text-warm-gray md:text-base">
          50% off your first month. Free shipping. Cancel anytime.
        </p>
        <div className="mt-6 flex justify-center">
          <Link href="/products">
            <Button size="lg">Get Started</Button>
          </Link>
        </div>
        <p className="mt-3 text-xs text-warm-gray">
          Join 10,000+ families who made the switch.
        </p>
      </div>
    </section>
  );
}

