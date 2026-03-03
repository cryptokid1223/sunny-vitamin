"use client";

import { useCart } from "@/context/CartContext";
import { X } from "lucide-react";
import Link from "next/link";

export function CartDrawer() {
  const {
    items,
    cartTotal,
    cartCount,
    isCartOpen,
    closeCart,
    updateQuantity,
    removeItem,
  } = useCart();

  if (!isCartOpen) return null;

  const hasItems = items.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-sm flex-col bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-cream-200 px-5 py-4">
          <h2 className="font-heading text-lg text-navy-900">Your Cart</h2>
          <button
            type="button"
            aria-label="Close cart"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-cream-100 text-navy-900"
            onClick={closeCart}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4">
          {!hasItems && (
            <div className="flex h-full flex-col items-center justify-center gap-3 text-center text-sm text-warm-gray">
              <div className="text-4xl">☀️</div>
              <p className="font-medium text-navy-900">Your cart is empty</p>
              <Link
                href="/products"
                onClick={closeCart}
                className="text-sm font-medium text-sun-500 underline-offset-2 hover:underline"
              >
                Start shopping
              </Link>
            </div>
          )}

          {hasItems && (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex items-start gap-3 rounded-card border border-cream-200 bg-cream-50 p-3"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-cream-100 text-2xl">
                    ☀️
                  </div>
                  <div className="flex-1 space-y-1 text-sm">
                    <div className="flex items-center justify-between gap-2">
                      <p className="font-medium text-navy-900">
                        {item.product.name}
                      </p>
                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="text-xs text-warm-gray hover:text-navy-900"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="text-xs text-warm-gray">
                      {item.subscription ? "Subscription" : "One-time"} · $
                      {item.product.price.toFixed(2)}
                    </p>
                    <div className="flex items-center justify-between pt-1">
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
                      <p className="text-sm font-semibold text-navy-900">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-cream-200 px-5 py-4 text-sm">
          <div className="flex items-center justify-between py-1">
            <span className="text-warm-gray">Items</span>
            <span className="font-medium text-navy-900">{cartCount}</span>
          </div>
          <div className="flex items-center justify-between py-1">
            <span className="text-warm-gray">Shipping</span>
            <span className="font-medium text-sage-500">FREE</span>
          </div>
          <div className="mt-2 flex items-center justify-between border-t border-cream-200 pt-2">
            <span className="text-xs uppercase tracking-[0.14em] text-warm-gray">
              Total
            </span>
            <span className="text-base font-semibold text-navy-900">
              ${cartTotal.toFixed(2)}
            </span>
          </div>
          <button
            type="button"
            disabled={!hasItems}
            className="mt-4 w-full rounded-button bg-sun-400 px-6 py-3 text-sm font-semibold text-navy-900 shadow-sun-soft transition hover:scale-[1.02] disabled:opacity-60"
          >
            Proceed to Checkout
          </button>
          <p className="mt-2 text-xs text-warm-gray">
            30-day money-back guarantee. No questions asked.
          </p>
        </div>
      </div>
    </div>
  );
}

