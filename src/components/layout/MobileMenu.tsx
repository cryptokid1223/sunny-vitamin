"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/shop", label: "Shop" },
  { href: "/rewards", label: "Rewards" },
  { href: "/about", label: "About" },
  { href: "/faq", label: "FAQ" },
];

type Props = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: Props) {
  const pathname = usePathname();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/30 backdrop-blur-sm md:hidden">
      <div className="absolute inset-y-0 right-0 w-72 max-w-full rounded-l-3xl bg-cloud-white p-4 shadow-xl">
        <div className="mb-4 flex items-center justify-between">
          <span className="font-heading text-base font-semibold text-deep-navy">
            Menu
          </span>
          <button
            type="button"
            aria-label="Close navigation"
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-soft-cream text-deep-navy shadow-sm"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <nav className="flex flex-col gap-2 text-sm">
          {navLinks.map((link) => {
            const active = pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={onClose}
                className={`rounded-2xl px-3 py-2 font-medium transition ${
                  active
                    ? "bg-sunny-yellow/80 text-deep-navy"
                    : "text-warm-gray hover:bg-soft-cream"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

