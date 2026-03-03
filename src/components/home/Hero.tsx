"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="grain-overlay bg-cream-50">
      <div className="page-container flex min-h-[80vh] flex-col items-center gap-12 py-24 md:flex-row md:py-32 lg:py-40">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-sage-50 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-sage-500">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full rounded-full bg-sage-400 opacity-75 blur-[2px]" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sage-500" />
            </span>
            TRUSTED BY 10,000+ PARENTS
          </div>
          <h1 className="font-heading text-4xl leading-tight tracking-tight text-navy-900 sm:text-5xl md:text-[3.5rem]">
            The vitamin powder your kids will actually ask for.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-warm-gray sm:text-lg">
            Clean, science-backed nutrition in every scoop. No gummies, no
            sugar, no artificial anything. Just everything growing bodies need.
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href="/products">
              <Button size="lg">Start Your First Box</Button>
            </Link>
            <Button variant="outline" size="lg">
              See Ingredients
            </Button>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-warm-gray">
            {[
              "0g Sugar",
              "15 Vitamins",
              "No Artificial Colors",
              "Pediatrician Approved",
              "3rd Party Tested",
            ].map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1 rounded-tag bg-cream-200 px-3 py-1"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sage-400" />
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="flex-1">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="relative h-[360px] w-[260px] rounded-[32px] bg-sun-100 p-5 shadow-sun-soft"
            >
              <div className="flex h-full flex-col items-center justify-center rounded-[24px] bg-gradient-to-b from-cream-50/70 to-sun-100">
                <div className="mb-4 text-5xl">☀️</div>
                <p className="text-center text-sm font-medium text-warm-gray">
                  Sunny Tub — Product Photo
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

