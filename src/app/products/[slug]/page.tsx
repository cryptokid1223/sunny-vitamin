 "use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { products, getProductBySlug } from "@/data/products";
import { Button } from "@/components/ui/Button";
import { useCart } from "@/context/CartContext";

const ingredientList = [
  "Vitamin A – supports vision & immune health",
  "Vitamin B6 – supports energy metabolism",
  "Vitamin B12 – supports red blood cell formation",
  "Vitamin C – antioxidant support",
  "Vitamin D3 – supports bone growth",
  "Vitamin E – antioxidant protection",
  "Vitamin K – supports normal blood clotting",
  "Folate – supports brain development",
  "Iron – supports oxygen transport",
  "Zinc – supports immune function",
  "Calcium – supports bones & teeth",
  "Magnesium – supports muscle function",
  "Probiotics – supports gut health",
  "Omega-3 – supports brain health",
  "Biotin – supports skin, hair & nails",
];

type Props = {
  params: { slug: string };
};

export default function ProductDetailPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();
  return <ProductDetail product={product} />;
}

function ProductDetail({ product }: { product: (typeof products)[number] }) {
  const { addItem } = useCart();
  const [isSubscription, setIsSubscription] = useState(true);

  return (
    <div className="section bg-cream-50">
      <div className="page-container space-y-10">
        <nav className="text-xs text-warm-gray">
          <Link href="/" className="hover:text-navy-900">
            Home
          </Link>{" "}
          /{" "}
          <Link href="/products" className="hover:text-navy-900">
            Products
          </Link>{" "}
          / <span className="text-navy-900">{product.name}</span>
        </nav>

        <div className="grid gap-8 md:grid-cols-[1.1fr,0.9fr] md:items-start">
          <div className="space-y-4">
            <div className="flex h-72 items-center justify-center rounded-[32px] bg-cream-100 text-5xl">
              ☀️
            </div>
            <div className="grid grid-cols-4 gap-3">
              {Array.from({ length: 4 }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex h-20 items-center justify-center rounded-[18px] bg-cream-100 text-xl"
                >
                  ☀️
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <span className="inline-flex items-center rounded-full bg-cream-100 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-navy-900">
              {product.badge}
            </span>
            <h1 className="font-heading text-3xl text-navy-900 md:text-4xl">
              {product.name}
            </h1>
            <p className="text-sm text-warm-gray">{product.tagline}</p>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-sun-400">★★★★★</span>
              <span className="text-warm-gray">4.9 (1,247 reviews)</span>
            </div>
            <p className="text-sm text-warm-gray">{product.description}</p>
            <div className="space-y-2 border-y border-cream-200 py-3">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-semibold text-navy-900">
                  $
                  {(
                    isSubscription ? product.price : product.originalPrice
                  ).toFixed(2)}
                  {isSubscription ? "/month" : ""}
                </span>
                {isSubscription && (
                  <>
                    <span className="text-sm text-warm-gray line-through">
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
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  className="inline-flex items-center rounded-full bg-cream-100 p-1 text-xs"
                >
                  <span
                    onClick={() => setIsSubscription(true)}
                    className={`cursor-pointer rounded-full px-3 py-1 ${
                      isSubscription
                        ? "bg-white text-navy-900 shadow-subtle"
                        : "text-warm-gray"
                    }`}
                  >
                    Subscribe &amp; Save
                  </span>
                  <span
                    onClick={() => setIsSubscription(false)}
                    className={`cursor-pointer rounded-full px-3 py-1 ${
                      !isSubscription
                        ? "bg-white text-navy-900 shadow-subtle"
                        : "text-warm-gray"
                    }`}
                  >
                    One-time
                  </span>
                </button>
                <p className="text-xs text-warm-gray">
                  {isSubscription
                    ? "Subscribe & save. Cancel anytime."
                    : "One-time purchase, no commitment."}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-xs font-medium uppercase tracking-[0.16em] text-warm-gray">
                  Flavors
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {product.flavors.map((flavor) => (
                    <button
                      key={flavor}
                      type="button"
                      className="rounded-full border border-cream-200 bg-white px-3 py-1 text-xs text-navy-900"
                    >
                      {flavor}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <Button
              fullWidth
              size="lg"
              onClick={() => addItem(product, { subscription: isSubscription })}
            >
              Add to Cart
            </Button>

            <div className="flex flex-wrap gap-3 text-xs text-warm-gray">
              <span>🚚 Free Shipping</span>
              <span>🔄 Cancel Anytime</span>
              <span>✅ 30-Day Guarantee</span>
              <span>🧪 Third-Party Tested</span>
            </div>
          </div>
        </div>

        <div className="space-y-6 rounded-[24px] bg-white p-6 shadow-subtle">
          <h2 className="font-heading text-xl text-navy-900">What&apos;s Inside</h2>
          <div className="grid gap-3 md:grid-cols-3">
            {ingredientList.map((item) => (
              <div
                key={item}
                className="rounded-[18px] bg-cream-100 p-3 text-xs text-navy-900"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

