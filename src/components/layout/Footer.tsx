import Link from "next/link";

const footerLinks = {
  Shop: [
    { href: "/shop", label: "All Products" },
    { href: "/shop?filter=tubs", label: "Tubs" },
    { href: "/shop?filter=travel", label: "Travel Packs" },
  ],
  About: [
    { href: "/about", label: "Our Story" },
    { href: "/about#team", label: "Team" },
    { href: "/about#values", label: "Values" },
  ],
  Support: [
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
    { href: "/cart", label: "Order Help" },
  ],
  Legal: [
    { href: "/terms", label: "Terms" },
    { href: "/privacy", label: "Privacy" },
  ],
};

export function Footer() {
  return (
    <footer className="mt-16 border-t border-black/5 bg-cloud-white">
      <div className="page-container py-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-2xl bg-sunny-yellow shadow-sm">
                <span aria-hidden>☀️</span>
              </div>
              <span className="font-heading text-lg font-semibold text-deep-navy">
                Sunny Vitamin
              </span>
            </div>
            <p className="text-sm text-warm-gray">
              Clean, delicious vitamin powder that makes healthy habits feel like
              a celebration — for kids and parents.
            </p>
            <form className="mt-4 flex flex-col gap-2 sm:flex-row">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-full border border-black/5 bg-soft-cream px-4 py-2 text-sm outline-none ring-sunny-yellow/30 focus:ring-2"
                aria-label="Email address"
              />
              <button
                type="submit"
                className="whitespace-nowrap rounded-full bg-sunny-orange px-4 py-2 text-sm font-semibold text-deep-navy shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                Join the Sunshine Club
              </button>
            </form>
          </div>

          <div className="grid flex-1 grid-cols-2 gap-6 text-sm sm:grid-cols-4">
            {Object.entries(footerLinks).map(([section, links]) => (
              <div key={section}>
                <h3 className="font-heading text-xs font-semibold uppercase tracking-wide text-deep-navy">
                  {section}
                </h3>
                <ul className="mt-3 space-y-2 text-warm-gray">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="transition hover:text-deep-navy"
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

        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-black/5 pt-4 text-xs text-warm-gray sm:flex-row">
          <p>© 2025 Sunny Vitamin. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-medium uppercase tracking-wide">
              Follow us
            </span>
            <div className="flex gap-2">
              {["IG", "FB", "TT"].map((label) => (
                <div
                  key={label}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-soft-cream text-[10px] font-semibold text-deep-navy shadow-sm"
                  aria-hidden
                >
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

