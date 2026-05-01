import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MealPlate } from "@/components/meal/meal-plate";
import { Reveal } from "@/components/motion/reveal";
import { currentWeek } from "@/lib/meals";
import type { MealStyle } from "@/lib/pricing";

const PEEK_PLAN: Array<{ slug: string; ring: MealStyle }> = [
  { slug: "korean-bbq-beef", ring: "power" },
  { slug: "creamy-cilantro-chicken", ring: "balanced" },
  { slug: "southwest-chicken-salad", ring: "fat_loss" },
  { slug: "cilantro-lime-tilapia", ring: "fat_loss" },
  { slug: "monterey-jack-bbq-chicken", ring: "balanced" },
  { slug: "southwest-beef-pepper", ring: "power" },
];

export function ThisWeekPeek() {
  const featured = PEEK_PLAN.map(({ slug, ring }) => {
    const meal = currentWeek.meals.find((m) => m.slug === slug);
    return meal ? { meal, ring } : null;
  }).filter((x): x is { meal: NonNullable<typeof x>["meal"]; ring: MealStyle } => x !== null);

  return (
    <section
      aria-labelledby="this-week-heading"
      className="bg-bg relative"
    >
      <Reveal className="px-6 sm:px-10 lg:px-16 pt-20 sm:pt-24 lg:pt-28 pb-20 sm:pb-24">
        <div className="grid lg:grid-cols-12 gap-y-8 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-8">
            <p className="font-sans text-[11px] sm:text-xs tracking-[0.34em] uppercase text-navy/65 mb-4">
              {currentWeek.weekLabel}
            </p>
            <h2
              id="this-week-heading"
              className="font-display tracking-tight uppercase text-navy leading-[0.85] text-5xl sm:text-6xl lg:text-7xl xl:text-8xl"
            >
              This week,
              <br />
              {currentWeek.meals.length} meals on the menu.
            </h2>
          </div>
          <Link
            href="/menu"
            className="lg:col-span-4 lg:justify-self-end group inline-flex items-center gap-2 font-sans text-sm tracking-[0.24em] uppercase text-navy/80 hover:text-orange transition-colors self-start"
          >
            <span className="border-b border-navy/40 group-hover:border-orange pb-1">
              See the full menu
            </span>
            <ArrowRight
              aria-hidden
              className="h-4 w-4 group-hover:translate-x-1 transition-transform"
              strokeWidth={2}
            />
          </Link>
        </div>

        <ul
          role="list"
          className="grid grid-cols-2 sm:grid-cols-3 gap-y-14 sm:gap-y-16 lg:gap-y-20 gap-x-6 sm:gap-x-10 lg:gap-x-12"
        >
          {featured.map(({ meal, ring }, idx) => (
            <li
              key={meal.slug}
              className={[
                "flex justify-center",
                idx >= 3 ? "lg:translate-x-[8%]" : "",
              ].join(" ")}
            >
              <MealPlate meal={meal} style={ring} size="md" />
            </li>
          ))}
        </ul>

        <div className="mt-14 sm:mt-20 flex items-center justify-center gap-3 font-sans text-[11px] tracking-[0.32em] uppercase text-navy/60">
          <span aria-hidden className="block h-px w-10 bg-navy/30" />
          <span>Same protein, three style swaps · sides change with the goal</span>
          <span aria-hidden className="block h-px w-10 bg-navy/30" />
        </div>
      </Reveal>
    </section>
  );
}
