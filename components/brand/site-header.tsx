import Link from "next/link";
import { Wordmark } from "./wordmark";

const NAV = [
  { href: "/menu", label: "This Week's Menu" },
  { href: "/order", label: "Plans & Pricing" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 bg-bg border-b border-border-soft">
      <div className="px-4 sm:px-8 lg:px-12 h-16 sm:h-20 flex items-center justify-between gap-6">
        <Wordmark size="md" className="text-navy" />

        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-8"
        >
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="font-sans text-[11px] tracking-[0.28em] uppercase text-navy/80 hover:text-orange transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link
          href="/order"
          className="inline-flex items-center gap-2 bg-orange text-warm-white font-display tracking-tight uppercase text-sm sm:text-base px-4 sm:px-6 py-2.5 sm:py-3 leading-none hover:bg-orange-lite transition-colors"
        >
          Order
          <span aria-hidden className="text-base sm:text-lg leading-none">
            →
          </span>
        </Link>
      </div>
    </header>
  );
}
