import Link from "next/link";
import { CutoffStrip } from "./cutoff-strip";

export function SiteFooter() {
  return (
    <footer className="mt-auto">
      <CutoffStrip />

      <div className="bg-navy text-warm-white">
        <div className="px-6 sm:px-10 lg:px-16 py-14 sm:py-20 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display tracking-tight leading-[0.85] text-5xl sm:text-6xl lg:text-7xl">
              Good Eats.
            </p>
            <p className="mt-4 font-sans text-[11px] tracking-[0.32em] uppercase text-gold">
              Healthy meal preps · Est. 2017
            </p>
            <p className="mt-6 max-w-md font-sans text-sm leading-relaxed text-warm-white/75">
              Fresh, never-frozen meal preps made weekly. Built around your
              goals. Owner-operated.
            </p>
          </div>

          <div className="lg:col-span-3">
            <p className="font-sans text-[11px] tracking-[0.32em] uppercase text-warm-white/60 mb-4">
              Order
            </p>
            <ul className="space-y-3 font-sans text-base">
              <li>
                <Link
                  href="/menu"
                  className="hover:text-gold transition-colors"
                >
                  This Week&apos;s Menu
                </Link>
              </li>
              <li>
                <Link
                  href="/order"
                  className="hover:text-gold transition-colors"
                >
                  Plans &amp; Pricing
                </Link>
              </li>
              <li>
                <Link
                  href="/order"
                  className="hover:text-gold transition-colors"
                >
                  Pickup &amp; Delivery
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="font-sans text-[11px] tracking-[0.32em] uppercase text-warm-white/60 mb-4">
              Get in touch
            </p>
            <ul className="space-y-3 font-sans text-base">
              <li className="text-warm-white/80">Instagram · coming soon</li>
              <li className="text-warm-white/80">Phone · coming soon</li>
              <li className="text-warm-white/80">orders@goodeats.example</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-warm-white/10 px-6 sm:px-10 lg:px-16 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-warm-white/55">
            &copy; {new Date().getFullYear()} Good Eats · Est. 2017
          </p>
          <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-warm-white/55">
            Healthy meal preps · Made weekly
          </p>
        </div>
      </div>
    </footer>
  );
}
