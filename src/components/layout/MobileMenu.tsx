"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { navItems } from "./navItems";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function MobileMenu({ open, onClose }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md md:hidden">
      <div className="flex h-full flex-col bg-cream-50 px-6 py-6">
        <div className="mb-8 flex items-center justify-between">
          <span className="font-heading text-xl font-semibold lowercase text-navy-900">
            sunny
          </span>
          <button
            type="button"
            aria-label="Close navigation"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white text-navy-900 shadow-subtle"
            onClick={onClose}
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <nav className="flex flex-1 flex-col gap-5">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className="flex items-center gap-3 rounded-card bg-white px-4 py-3 text-lg font-medium text-navy-900 shadow-subtle"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-2xl bg-cream-100 text-xl">
                {item.icon}
              </span>
              <div>
                <div>{item.label}</div>
                <p className="text-xs text-warm-gray">{item.description}</p>
              </div>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}

