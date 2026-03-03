"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, cartTotal, cartCount, updateQuantity, removeItem } = useCart();
  const hasItems = items.length > 0;

  return (
    <div className="section bg-cream-50">
      <div className="page-container space-y-8">
        <header className="space-y-2">
          <h1 className="font-heading text-3xl text-navy-900 md:text-4xl">
            Your Cart
          </h1>
          <p className="text-sm text-warm-gray">
            Review your items before checking out.
          </p>
        </header>

        {!hasItems && (
          <div className="flex flex-col items-center justify-center gap-3 rounded-[24px] bg-white p-8 text-center shadow-subtle">
            <div className="text-4xl">☀️</div>
            <p className="text-sm font-medium text-navy-900">
              Your cart is empty
            </p>
            <Link
              href="/products"
              className="text-sm font-medium text-sun-500 underline-offset-2 hover:underline"
            >
              Start shopping
            </Link>
          </div>
        )}

        {hasItems && (
          <div className="grid gap-8 md:grid-cols-[2fr,1fr]">
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 rounded-card bg-white p-4 shadow-subtle"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-[18px] bg-cream-100 text-3xl">
                    ☀️
                  </div>
                  <div className="flex-1 space-y-1 text-sm">
                    <p className="font-medium text-navy-900">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-warm-gray">
                      {item.subscription ? "Subscription" : "One-time"} · $
                      {item.product.price.toFixed(2)}
                    </p>
                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center rounded-full border border-cream-200 bg-white text-xs">
                        <button
                          type="button"
                          className="px-2 py-1"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                        >
                          −
                        </button>
                        <span className="min-w-[2rem] text-center">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          className="px-2 py-1"
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                        >
                          +
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-xs text-warm-gray hover:text-navy-900"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <aside className="space-y-3 rounded-[24px] bg-white p-5 text-sm shadow-subtle">
              <h2 className="font-heading text-lg text-navy-900">
                Order summary
              </h2>
              <div className="flex items-center justify-between">
                <span className="text-warm-gray">Items</span>
                <span className="font-medium text-navy-900">{cartCount}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-warm-gray">Shipping</span>
                <span className="font-medium text-sage-500">FREE</span>
              </div>
              <div className="mt-2 flex items-center justify-between border-t border-cream-200 pt-2">
                <span className="text-xs uppercase tracking-[0.16em] text-warm-gray">
                  Total
                </span>
                <span className="text-base font-semibold text-navy-900">
                  ${cartTotal.toFixed(2)}
                </span>
              </div>
              <button
                type="button"
                className="mt-4 w-full rounded-button bg-sun-400 px-6 py-3 text-sm font-semibold text-navy-900 shadow-sun-soft transition hover:scale-[1.02]"
              >
                Proceed to Checkout
              </button>
              <p className="text-xs text-warm-gray">
                30-day money-back guarantee. No questions asked.
              </p>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

