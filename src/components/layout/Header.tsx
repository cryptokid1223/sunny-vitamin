"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingCart, Menu } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";
import { MobileMenu } from "./MobileMenu";

const navLinks = [
  { href: "/products", label: "Products" },
  { href: "/#how-it-works", label: "How It Works" },
  { href: "/rewards", label: "Rewards" },
  { href: "/about", label: "Our Story" },
];

export function Header() {
  const pathname = usePathname();
  const { cartCount, openCart } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 transition-colors duration-300",
          scrolled
            ? "bg-white/90 shadow-sm backdrop-blur-xl"
            : "bg-transparent"
        )}
      >
        <div className="page-container flex h-18 items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="relative flex items-center gap-1">
              <span className="font-heading text-2xl font-semibold lowercase tracking-tight text-navy-900">
                sunny
              </span>
              <span
                aria-hidden
                className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-sun-400"
              >
                <span className="block h-2 w-2 rounded-full bg-white" />
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-8 text-sm font-medium text-warm-gray md:flex">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href.replace("/#", "/"));
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "relative pb-1 transition-colors hover:text-navy-900",
                    active && "text-navy-900"
                  )}
                >
                  {link.label}
                  <span
                    className={cn(
                      "pointer-events-none absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-sun-400 transition-transform duration-200",
                      "group-hover:scale-x-100",
                      active && "scale-x-100"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/products"
              className="hidden rounded-button bg-sun-400 px-6 py-2.5 text-sm font-semibold text-navy-900 shadow-sun-soft transition hover:scale-[1.02] hover:shadow-lg md:inline-flex"
            >
              Get Started
            </Link>
            <button
              type="button"
              aria-label="Cart"
              onClick={openCart}
              className="relative inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream-200 bg-white text-navy-900 shadow-subtle transition hover:scale-[1.03]"
            >
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-coral-500 px-1 text-[10px] font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              type="button"
              aria-label="Open navigation"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream-200 bg-white text-navy-900 shadow-subtle transition hover:scale-[1.03] md:hidden"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}

