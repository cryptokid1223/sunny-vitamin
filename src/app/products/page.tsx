 "use client";

import Link from "next/link";
import { useState } from "react";
import { products } from "@/data/products";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";

function FlavorDots() {
  const flavors = [
    { name: "Original", color: "bg-sun-400" },
    { name: "Berry Blast", color: "bg-[#C084FC]" },
    { name: "Tropical", color: "bg-sage-400" },
  ];
  return (
    <div className="flex items-center gap-2">
      {flavors.map((f) => (
        <span
          key={f.name}
          className={`h-2.5 w-2.5 rounded-full ${f.color}`}
          aria-hidden
        />
      ))}
      <span className="text-[11px] text-warm-gray">Original · Berry · Tropical</span>
    </div>
  );
}

function SubscriptionToggle({
  subscription,
  onChange,
}: {
  subscription: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <button
      type="button"
      onClick={() => onChange(!subscription)}
      className="inline-flex items-center rounded-full bg-cream-100 p-1 text-xs"
    >
      <span
        className={`px-2 py-1 rounded-full ${
          subscription ? "bg-white text-navy-900 shadow-subtle" : "text-warm-gray"
        }`}
      >
        Subscribe &amp; Save
      </span>
      <span
        className={`px-2 py-1 rounded-full ${
          !subscription ? "bg-white text-navy-900 shadow-subtle" : "text-warm-gray"
        }`}
      >
        One-time
      </span>
    </button>
  );
}

export default function ProductsPage() {
  return (
    <div className="section bg-cream-50">
      <div className="page-container space-y-8">
        <header className="space-y-3 text-center">
          <h1 className="font-heading text-3xl text-navy-900 md:text-4xl">
            Our Products
          </h1>
          <p className="text-sm text-warm-gray md:text-base">
            Simple lineup. No confusion. Just pick your format.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
  const { addItem } = useCart();
  const [isSubscription, setIsSubscription] = useState(true);

  return (
    <article className="flex flex-col rounded-card bg-white p-5 shadow-subtle ring-1 ring-cream-200">
      <Link href={`/products/${product.slug}`} className="block">
        <div className="flex h-40 items-center justify-center rounded-[24px] bg-cream-100 text-4xl">
          ☀️
        </div>
      </Link>
      <div className="mt-4 space-y-2 text-sm">
        <Link href={`/products/${product.slug}`} className="block">
          <h2 className="font-heading text-lg text-navy-900">
            {product.name}
          </h2>
        </Link>
        <p className="text-xs text-warm-gray">{product.tagline}</p>
        <FlavorDots />
        <SubscriptionToggle
          subscription={isSubscription}
          onChange={setIsSubscription}
        />
        <div className="flex items-baseline gap-2 pt-1">
          <span className="text-lg font-semibold text-navy-900">
            $
            {(
              isSubscription ? product.price : product.originalPrice
            ).toFixed(2)}
            {isSubscription ? "/month" : ""}
          </span>
          {isSubscription && (
            <>
              <span className="text-xs text-warm-gray line-through">
                ${product.originalPrice.toFixed(2)}
              </span>
              <span className="rounded-full bg-sun-100 px-2 py-0.5 text-[11px] font-medium text-navy-900">
                Save{" "}
                {Math.round(
                  (1 - product.price / product.originalPrice) * 100
                )}
                %
              </span>
            </>
          )}
        </div>
        <Button
          fullWidth
          size="md"
          onClick={() => addItem(product, { subscription: isSubscription })}
        >
          Add to Cart
        </Button>
        <p className="text-[11px] text-warm-gray">
          30 servings · 15 vitamins · 0g sugar
        </p>
      </div>
    </article>
  );
}

