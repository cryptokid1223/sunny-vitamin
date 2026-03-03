"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, User, Menu } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/context/CartContext";
import { MobileMenu } from "./MobileMenu";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/rewards", label: "Rewards" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
];

export function Header() {
  const pathname = usePathname();
  const { itemCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-black/5 bg-cloud-white/80 backdrop-blur">
      <div className="page-container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-sunny-yellow shadow-sm">
            <span className="text-lg" aria-hidden>
              ☀️
            </span>
          </div>
          <span className="font-heading text-lg font-semibold text-deep-navy">
            Sunny Vitamin
          </span>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-warm-gray md:flex">
          {navLinks.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative transition-colors hover:text-deep-navy ${
                  active ? "text-deep-navy" : ""
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-sunny-yellow" />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Account"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-cloud-white bg-cloud-white text-deep-navy shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <User className="h-4 w-4" />
          </button>
          <Link
            href="/cart"
            aria-label="Cart"
            className="relative flex h-9 w-9 items-center justify-center rounded-full bg-sunny-orange text-deep-navy shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
          >
            <ShoppingCart className="h-4 w-4" />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-deep-navy px-1 text-[10px] font-semibold text-sunny-yellow">
                {itemCount}
              </span>
            )}
          </Link>
          <button
            type="button"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cloud-white bg-cloud-white text-deep-navy shadow-sm transition hover:-translate-y-0.5 hover:shadow-md md:hidden"
            aria-label="Open navigation"
            onClick={() => setMobileOpen(true)}
          >
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}

