import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section
      aria-label="Welcome"
      className="relative bg-bg overflow-hidden"
    >
      <div className="px-6 sm:px-10 lg:px-16 pt-12 sm:pt-16 lg:pt-20 pb-16 lg:pb-28 grid lg:grid-cols-12 gap-y-14 lg:gap-x-12 items-end">
        <div className="lg:col-span-7 relative">
          <p className="font-sans text-[11px] sm:text-xs tracking-[0.34em] uppercase text-navy/70 mb-5 sm:mb-7">
            est. 2017 · healthy meal preps
          </p>

          <h1 className="font-display tracking-tight uppercase text-navy leading-[0.85] text-[3.75rem] sm:text-7xl md:text-8xl lg:text-[8.5rem] xl:text-[10.5rem]">
            No cooking.
            <br />
            <span className="inline-block">
              No stress.
              <span aria-hidden className="text-orange">
                .
              </span>
            </span>
          </h1>

          <p className="font-accent text-orange text-4xl sm:text-5xl lg:text-6xl mt-2 sm:mt-3 -ml-1 rotate-[-2deg] origin-left inline-block">
            eat right. feel amazing!
          </p>

          <p className="mt-8 sm:mt-10 max-w-md font-sans text-base sm:text-lg leading-relaxed text-navy/80">
            Fresh, never-frozen meals made weekly in our kitchen. Built around
            your goals · Balanced, Fat Loss, or Power. Order online, pick up
            Sunday 7am–5pm.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
            <Link
              href="/order"
              className="group inline-flex items-center justify-center gap-3 bg-orange text-warm-white font-display tracking-tight uppercase text-lg sm:text-xl px-8 sm:px-10 py-5 leading-none shadow-[6px_6px_0_0_var(--color-navy)] hover:shadow-[3px_3px_0_0_var(--color-navy)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all"
            >
              Order this week
              <ArrowRight
                aria-hidden
                className="h-5 w-5 group-hover:translate-x-1 transition-transform"
                strokeWidth={2.5}
              />
            </Link>
            <Link
              href="/menu"
              className="group inline-flex items-center gap-2 font-sans text-sm tracking-[0.24em] uppercase text-navy/80 hover:text-orange transition-colors self-start sm:self-auto"
            >
              <span className="border-b border-navy/40 group-hover:border-orange pb-1">
                See this week&apos;s menu
              </span>
              <ArrowRight
                aria-hidden
                className="h-4 w-4 group-hover:translate-x-1 transition-transform"
                strokeWidth={2}
              />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 relative w-full pt-6 sm:pt-8 lg:pt-10">
          <div
            aria-hidden
            className="absolute top-0 -right-2 sm:-right-4 lg:-right-6 w-[72%] h-[72%] bg-gold rotate-[3deg] origin-top-right pointer-events-none"
          >
            <span className="absolute top-2 right-3 font-sans text-[10px] sm:text-[11px] tracking-[0.34em] uppercase text-navy/85">
              Week 18 · 11 meals
            </span>
          </div>

          <div className="relative aspect-square w-full border-4 border-navy bg-warm-white">
            <Image
              src="/meals/korean-bbq-beef.jpg"
              alt="Korean BBQ Beef — featured meal this week"
              fill
              priority
              sizes="(min-width: 1024px) 41vw, 100vw"
              className="object-cover"
            />
          </div>

          <div
            aria-hidden
            className="absolute top-12 sm:top-14 -left-3 sm:-left-5 z-10 bg-navy text-warm-white px-3 sm:px-4 py-2 rotate-[-6deg] pointer-events-none shadow-[3px_3px_0_0_var(--color-orange)]"
          >
            <span className="font-display tracking-tight uppercase text-sm sm:text-base leading-none">
              Live now
            </span>
          </div>

          <div className="mt-6 sm:mt-8 flex items-center justify-between gap-4 font-sans text-[11px] tracking-[0.28em] uppercase text-navy/65">
            <span>Featured this week</span>
            <span>Korean BBQ Beef · 415 kcal</span>
          </div>
        </div>
      </div>
    </section>
  );
}
