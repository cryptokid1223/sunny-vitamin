import Link from "next/link";

const columns = {
  Products: [
    { href: "/products", label: "All Products" },
    { href: "/products#tub", label: "The Sunny Tub" },
    { href: "/products#travel", label: "The Travel Pack" },
    { href: "/products#bundle", label: "The Sunny Bundle" },
  ],
  Company: [
    { href: "/about", label: "About" },
    { href: "/blog", label: "Blog" },
    { href: "/faq", label: "FAQ" },
  ],
  Support: [
    { href: "/contact", label: "Contact" },
    { href: "/shipping", label: "Shipping" },
    { href: "/returns", label: "Returns" },
  ],
  Connect: [
    { href: "https://instagram.com", label: "Instagram" },
    { href: "https://tiktok.com", label: "TikTok" },
    { href: "https://facebook.com", label: "Facebook" },
  ],
};

export function Footer() {
  return (
    <footer className="mt-24 border-t border-cream-200 bg-cream-50">
      <div className="page-container py-12">
        <div className="grid gap-10 md:grid-cols-[2fr,3fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="font-heading text-2xl font-semibold lowercase text-navy-900">
                sunny
              </span>
              <span
                aria-hidden
                className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-sun-400"
              >
                <span className="block h-2 w-2 rounded-full bg-white" />
              </span>
            </div>
            <p className="max-w-md text-sm text-warm-gray">
              Clean, science-backed kids vitamins that make daily nutrition feel
              like a bright spot in the day.
            </p>
            <form className="mt-4 flex flex-col gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-button border border-cream-200 bg-white px-4 py-3 text-sm outline-none ring-sun-200/40 focus:ring-2"
                aria-label="Email address"
              />
              <button
                type="submit"
                className="rounded-button bg-sun-400 px-6 py-3 text-sm font-semibold text-navy-900 shadow-sun-soft transition hover:scale-[1.02]"
              >
                Join the sunshine ☀️
              </button>
            </form>
          </div>
          <div className="grid grid-cols-2 gap-6 text-sm md:grid-cols-4">
            {Object.entries(columns).map(([heading, links]) => (
              <div key={heading}>
                <h3 className="mb-3 font-heading text-xs font-semibold uppercase tracking-[0.16em] text-navy-800">
                  {heading}
                </h3>
                <ul className="space-y-2 text-warm-gray">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="transition hover:text-navy-900"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-cream-200 pt-4 text-xs text-warm-gray">
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
            <p>
              © 2025 Sunny Vitamin Co. ·{" "}
              <Link href="/privacy" className="underline-offset-2 hover:underline">
                Privacy
              </Link>{" "}
              ·{" "}
              <Link href="/terms" className="underline-offset-2 hover:underline">
                Terms
              </Link>
            </p>
            <p>Made with love in the USA. Pediatrician approved. Third-party tested.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

