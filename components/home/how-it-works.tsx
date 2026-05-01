import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

const STEPS = [
  {
    n: "01",
    title: "Pick your style",
    body: "Balanced, Fat Loss, or Power. Same protein every week. Fat Loss is less rice with more meat and veggies. Power is more of everything · rice, meat, veggies.",
    accentToken: "balanced" as const,
  },
  {
    n: "02",
    title: "Pick your week",
    body: "Starter (7), Core (10), or Pro (14). More meals means a lower per-meal price. Order before Thursday 3pm to lock in the discount.",
    accentToken: "core" as const,
  },
  {
    n: "03",
    title: "Pick up Sunday",
    body: "We prep on Saturday and pickup runs Sunday 7am to 5pm at the kitchen. Stop in any time in the window. Pay online or pay on pickup · your call.",
    accentToken: "pro" as const,
  },
];

const ACCENT_BG = {
  balanced: "bg-style-balanced",
  core: "bg-orange",
  pro: "bg-gold",
} as const;

const ACCENT_TEXT = {
  balanced: "text-style-balanced",
  core: "text-orange",
  pro: "text-gold",
} as const;

export function HowItWorks() {
  return (
    <section
      aria-labelledby="how-it-works-heading"
      className="bg-navy text-warm-white relative overflow-hidden"
    >
      <Reveal className="px-6 sm:px-10 lg:px-16 pt-20 sm:pt-24 lg:pt-28 pb-20 sm:pb-24 lg:pb-32">
        <div className="grid lg:grid-cols-12 gap-y-6 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-8">
            <p className="font-sans text-[11px] sm:text-xs tracking-[0.34em] uppercase text-warm-white/55 mb-4">
              How it works
            </p>
            <h2
              id="how-it-works-heading"
              className="font-display tracking-tight uppercase leading-[0.85] text-5xl sm:text-6xl lg:text-7xl xl:text-8xl"
            >
              Three picks.
              <br />
              No cooking after.
            </h2>
          </div>
          <p className="lg:col-span-4 font-sans text-base sm:text-lg leading-relaxed text-warm-white/75 max-w-md lg:justify-self-end">
            From order to fridge in two days. No subscription, no app, no
            mystery boxes. Just real food made by a real person.
          </p>
        </div>

        <ol className="space-y-12 sm:space-y-16 lg:space-y-20">
          {STEPS.map(({ n, title, body, accentToken }, idx) => {
            const reversed = idx % 2 === 1;
            return (
              <li
                key={n}
                className={[
                  "grid lg:grid-cols-12 items-baseline gap-y-6 lg:gap-x-10",
                  reversed ? "lg:[&>*:first-child]:order-2" : "",
                ].join(" ")}
              >
                <div className="lg:col-span-5">
                  <div
                    className={[
                      "flex items-baseline gap-4 mb-2",
                      reversed ? "lg:justify-end lg:flex-row-reverse" : "",
                    ].join(" ")}
                  >
                    <span
                      aria-hidden
                      className="font-sans text-[10px] tracking-[0.32em] uppercase text-warm-white/55"
                    >
                      Step {n}
                    </span>
                    <span
                      aria-hidden
                      className={`block h-[3px] w-12 ${ACCENT_BG[accentToken]}`}
                    />
                  </div>
                  <p
                    className={[
                      "font-display tracking-tight uppercase leading-[0.82]",
                      "text-[5rem] sm:text-[7rem] lg:text-[9rem] xl:text-[11rem]",
                      ACCENT_TEXT[accentToken],
                      reversed ? "lg:text-right" : "",
                    ].join(" ")}
                  >
                    {n}
                  </p>
                </div>

                <div
                  className={[
                    "lg:col-span-7 lg:pt-6",
                    reversed ? "lg:pr-6" : "lg:pl-6",
                  ].join(" ")}
                >
                  <p className="font-display tracking-tight uppercase text-2xl sm:text-3xl lg:text-4xl text-warm-white">
                    {title}
                  </p>
                  <p className="mt-4 font-sans text-base sm:text-lg leading-relaxed text-warm-white/80 max-w-xl">
                    {body}
                  </p>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="mt-16 sm:mt-20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border-t border-warm-white/15 pt-10">
          <p className="font-sans text-sm tracking-[0.18em] uppercase text-warm-white/65">
            Ready to set this week?
          </p>
          <Link
            href="/order"
            className="group inline-flex items-center justify-center gap-3 bg-orange text-warm-white font-display tracking-tight uppercase text-base sm:text-lg px-7 sm:px-9 py-4 leading-none shadow-[6px_6px_0_0_var(--color-warm-white)] hover:shadow-[3px_3px_0_0_var(--color-warm-white)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all self-start sm:self-auto"
          >
            Start an order
            <ArrowRight aria-hidden className="h-5 w-5" strokeWidth={2.5} />
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
