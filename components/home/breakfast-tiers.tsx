import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { BREAKFAST_TIERS, formatUsd } from "@/lib/pricing";

const TIERS: Array<{
  count: 1 | 3 | 5;
  label: string;
  perEachLabel: string;
  highlight?: boolean;
}> = [
  { count: 1, label: "1 breakfast", perEachLabel: "" },
  { count: 3, label: "3 breakfasts", perEachLabel: "$5.50 each", highlight: true },
  { count: 5, label: "5 breakfasts", perEachLabel: "$5.00 each" },
];

export function BreakfastTiers() {
  return (
    <section
      aria-labelledby="breakfast-heading"
      className="bg-navy text-warm-white relative"
    >
      <Reveal className="px-6 sm:px-10 lg:px-16 pt-20 sm:pt-24 lg:pt-28 pb-20 sm:pb-24">
        <div className="grid lg:grid-cols-12 gap-y-6 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-8">
            <p className="font-sans text-[11px] sm:text-xs tracking-[0.34em] uppercase text-gold mb-4">
              Step 03 · Add breakfast & save your mornings
            </p>
            <h2
              id="breakfast-heading"
              className="font-display tracking-tight uppercase leading-[0.85] text-5xl sm:text-6xl lg:text-7xl xl:text-8xl"
            >
              Stack on breakfasts.
              <br />
              <span className="text-gold">Less per meal as you go.</span>
            </h2>
          </div>
          <p className="lg:col-span-4 font-sans text-base sm:text-lg leading-relaxed text-warm-white/75 max-w-md lg:justify-self-end">
            Three breakfast bundles · the more you grab, the lower the per-meal
            price. Picker for the actual breakfast options drops Friday.
          </p>
        </div>

        <ul role="list" className="grid sm:grid-cols-3 gap-5 sm:gap-6">
          {TIERS.map(({ count, label, perEachLabel, highlight }) => {
            const tier = BREAKFAST_TIERS[count];
            return (
              <li key={count}>
                <article
                  className={[
                    "relative h-full p-7 sm:p-8 border-2 flex flex-col",
                    highlight
                      ? "bg-gold text-navy border-gold shadow-[8px_8px_0_0_var(--color-warm-white)]"
                      : "bg-navy-deep text-warm-white border-warm-white/15",
                  ].join(" ")}
                >
                  {highlight ? (
                    <span
                      aria-hidden
                      className="absolute -top-3 -right-3 bg-orange text-warm-white font-display tracking-tight uppercase text-[10px] px-2 py-1 leading-none rotate-[6deg] shadow-[2px_2px_0_0_var(--color-navy)]"
                    >
                      Most Popular
                    </span>
                  ) : null}

                  <p className={`font-sans text-[10px] tracking-[0.32em] uppercase ${highlight ? "text-navy/65" : "text-warm-white/55"}`}>
                    Tier
                  </p>
                  <p className="font-display tracking-tight uppercase text-2xl sm:text-3xl mt-1 leading-none">
                    {label}
                  </p>

                  <p
                    className={`font-display tracking-tighter ${highlight ? "text-navy" : "text-warm-white"} text-7xl sm:text-8xl mt-6 leading-none`}
                  >
                    {formatUsd(tier.totalCents)}
                  </p>

                  {perEachLabel ? (
                    <p
                      className={`font-sans text-sm mt-3 ${highlight ? "text-navy/70" : "text-warm-white/70"}`}
                    >
                      {perEachLabel}
                    </p>
                  ) : null}
                </article>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 sm:mt-14 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
          <p className="font-sans text-sm tracking-[0.18em] uppercase text-warm-white/65">
            Skip breakfast? Order without · just pick zero in the builder.
          </p>
          <Link
            href="/order"
            className="group inline-flex items-center justify-center gap-3 bg-orange text-warm-white font-display tracking-tight uppercase text-base px-6 sm:px-7 py-4 leading-none shadow-[6px_6px_0_0_var(--color-warm-white)] hover:shadow-[3px_3px_0_0_var(--color-warm-white)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all self-start sm:self-auto"
          >
            Build your week
            <ArrowRight aria-hidden className="h-5 w-5" strokeWidth={2.5} />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
