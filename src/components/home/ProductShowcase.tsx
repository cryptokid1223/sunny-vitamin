"use client";

import { useState } from "react";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/Button";

export function ProductShowcase() {
  const { addItem } = useCart();
  const [message, setMessage] = useState<string | null>(null);

  const tub = products.find((p) => p.slug === "sunny-tub")!;
  const travel = products.find((p) => p.slug === "travel-pack")!;
  const bundle = products.find((p) => p.slug === "sunny-bundle")!;

  function handleAdd(slug: string) {
    const product = products.find((p) => p.slug === slug);
    if (!product) return;
    addItem(product, { subscription: true });
    setMessage(`${product.name} added to cart`);
    setTimeout(() => setMessage(null), 2500);
  }

  return (
    <section className="section bg-cream-50">
      <div className="page-container space-y-10">
        <div className="text-center">
          <h2 className="font-heading text-3xl text-navy-900 md:text-4xl">
            Everything they need. Nothing they don&apos;t.
          </h2>
          <p className="mt-2 text-sm text-warm-gray md:text-base">
            Choose your format
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <ProductCard
            product={tub}
            accent="sage"
            tag="MOST POPULAR"
            priceLabel="$34.99/month"
            compareLabel="$44.99"
            savings="Save 22%"
            onAdd={() => handleAdd("sunny-tub")}
          />
          <ProductCard
            product={travel}
            accent="coral"
            tag="PERFECT FOR ON-THE-GO"
            priceLabel="$39.99/month"
            compareLabel="$49.99"
            onAdd={() => handleAdd("travel-pack")}
          />
        </div>

        <BundleCard product={bundle} onAdd={() => handleAdd("sunny-bundle")} />

        {message && (
          <div className="fixed bottom-4 left-1/2 z-40 -translate-x-1/2 rounded-full bg-navy-900 px-5 py-2 text-sm text-cream-50 shadow-sun-soft">
            {message}
          </div>
        )}
      </div>
    </section>
  );
}

type ProductCardProps = {
  product: (typeof products)[number];
  accent: "sage" | "coral";
  tag: string;
  priceLabel: string;
  compareLabel: string;
  savings?: string;
  onAdd: () => void;
};

function ProductCard({
  product,
  accent,
  tag,
  priceLabel,
  compareLabel,
  savings,
  onAdd,
}: ProductCardProps) {
  const bg =
    accent === "sage"
      ? "bg-sage-50"
      : "bg-[#FFE4DC]"; /* soft coral approximation */

  return (
    <article className="flex flex-col rounded-[32px] bg-white shadow-subtle ring-1 ring-cream-200">
      <div className={`flex h-56 items-center justify-center ${bg}`}>
        <div className="flex flex-col items-center gap-2">
          <div className="text-5xl">☀️</div>
          <p className="text-xs text-warm-gray">Product Photo</p>
        </div>
      </div>
      <div className="space-y-3 p-6">
        <span className="inline-flex items-center rounded-full bg-sun-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-900">
          {tag}
        </span>
        <h3 className="font-heading text-xl text-navy-900">
          {product.name}
        </h3>
        <p className="text-sm text-warm-gray">{product.description}</p>
        <div className="flex items-center gap-3 text-sm">
          <span className="text-lg font-semibold text-navy-900">
            {priceLabel}
          </span>
          <span className="text-xs text-warm-gray line-through">
            {compareLabel}
          </span>
          {savings && (
            <span className="rounded-full bg-sun-100 px-2 py-0.5 text-[11px] font-medium text-navy-900">
              {savings}
            </span>
          )}
        </div>
        <Button fullWidth size="md" onClick={onAdd}>
          Add to Cart
        </Button>
        <p className="text-xs text-warm-gray">
          ✓ Free shipping · ✓ Cancel anytime · ✓ 30-day guarantee
        </p>
      </div>
    </article>
  );
}

function BundleCard({
  product,
  onAdd,
}: {
  product: (typeof products)[number];
  onAdd: () => void;
}) {
  return (
    <article className="flex flex-col gap-4 rounded-[32px] bg-white p-6 shadow-subtle ring-1 ring-cream-200 md:flex-row md:items-center">
      <div className="flex h-40 w-full items-center justify-center rounded-[24px] bg-sun-100 text-4xl md:w-64">
        ☀️
      </div>
      <div className="flex-1 space-y-3">
        <span className="inline-flex items-center rounded-full bg-sun-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-900">
          BEST VALUE — SAVE $20
        </span>
        <h3 className="font-heading text-xl text-navy-900">
          1 Tub + 1 Travel Pack for $59.99/month
        </h3>
        <p className="text-sm text-warm-gray">
          Most families choose this to keep a tub at home and travel packs in
          backpacks and carry-ons.
        </p>
        <Button size="md" onClick={onAdd}>
          Add to Cart
        </Button>
      </div>
    </article>
  );
}

