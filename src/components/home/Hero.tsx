"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function Hero() {
  return (
    <section className="section relative overflow-hidden rounded-3xl bg-gradient-to-br from-soft-cream via-soft-peach to-sunny-yellow/40">
      <div className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-sunny-yellow/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-16 bottom-0 h-52 w-52 rounded-full bg-mint-green/40 blur-3xl" />

      <div className="relative z-10 flex flex-col items-center gap-10 md:flex-row md:items-stretch">
        <div className="flex-1 space-y-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full bg-cloud-white/80 px-3 py-1 text-xs font-medium text-warm-gray shadow-sm ring-1 ring-black/5"
          >
            <span className="text-base" aria-hidden>
              ✨
            </span>
            Pediatrician-approved. Kid-approved taste.
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="font-heading text-4xl font-semibold leading-tight text-deep-navy sm:text-5xl md:text-6xl"
          >
            Vitamins That
            <br />
            Make Kids Smile
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-xl text-sm sm:text-base text-warm-gray"
          >
            Clean, delicious vitamin powder made with real ingredients. No
            gummies, no junk — just sunshine in every scoop.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
            className="flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link href="/shop">
              <Button size="lg" rightIcon={<ArrowRight className="h-4 w-4" />}>
                Shop Now
              </Button>
            </Link>
            <Link href="/about">
              <Button variant="outline" size="lg">
                Learn More
              </Button>
            </Link>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 text-xs text-warm-gray"
          >
            <div className="flex items-center gap-2">
              <span className="text-base" aria-hidden>
                🛡️
              </span>
              Third-party tested
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base" aria-hidden>
                🇺🇸
              </span>
              Made in the USA
            </div>
            <div className="flex items-center gap-2">
              <span className="text-base" aria-hidden>
                🚫
              </span>
              No artificial colors or flavors
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="relative mt-4 flex-1 md:mt-0"
        >
          <div className="relative mx-auto h-72 max-w-sm rounded-3xl bg-cloud-white p-5 shadow-lg shadow-sunny-yellow/20">
            <div className="mb-3 flex items-center justify-between text-xs font-medium text-warm-gray">
              <span>Sunny Vitamin Tub</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-mint-green/40 px-2 py-0.5 text-[10px] text-deep-navy">
                ☀️ Product Image
              </span>
            </div>
            <div className="flex h-40 items-center justify-center rounded-2xl bg-gradient-to-tr from-sunny-yellow/60 via-soft-peach to-sky-blue/70 text-center text-xs font-medium text-deep-navy">
              <div>
                <div className="mb-2 text-4xl" aria-hidden>
                  ☀️
                </div>
                <p>Product Image — Original Blend</p>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3 text-[11px] text-warm-gray">
              <div className="rounded-2xl bg-soft-cream px-2 py-2 text-center">
                <div className="mb-1 text-base" aria-hidden>
                  🧃
                </div>
                Mix into water, juice, or smoothies.
              </div>
              <div className="rounded-2xl bg-soft-cream px-2 py-2 text-center">
                <div className="mb-1 text-base" aria-hidden>
                  ⭐
                </div>
                Earn rewards with every scoop.
              </div>
              <div className="rounded-2xl bg-soft-cream px-2 py-2 text-center">
                <div className="mb-1 text-base" aria-hidden>
                  🎒
                </div>
                Add the travel pack for busy days.
              </div>
            </div>
          </div>

          <motion.div
            className="pointer-events-none absolute -left-6 top-6 hidden h-12 w-12 items-center justify-center rounded-full bg-sky-blue shadow-md md:flex"
            animate={{ y: [0, -6, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            aria-hidden
          >
            ☁️
          </motion.div>

          <motion.div
            className="pointer-events-none absolute -right-4 -bottom-4 hidden h-16 w-16 items-center justify-center rounded-3xl bg-mint-green shadow-md md:flex"
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 4, delay: 1 }}
            aria-hidden
          >
            🍊
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

