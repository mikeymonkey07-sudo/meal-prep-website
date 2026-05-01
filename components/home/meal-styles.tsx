import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MealPlate } from "@/components/meal/meal-plate";
import { Reveal } from "@/components/motion/reveal";
import { currentWeek, STYLE_LABEL } from "@/lib/meals";
import type { MealStyle } from "@/lib/pricing";

const STYLE_CONFIG: Array<{
  id: MealStyle;
  pitch: string;
  hint: string;
  hero: string;
}> = [
  {
    id: "balanced",
    pitch: "Standard portions",
    hint: "Grain, veggies, protein. Perfectly portioned for everyday healthy eating.",
    hero: "korean-bbq-beef",
  },
  {
    id: "fat_loss",
    pitch: "Less rice, more meat & veggies",
    hint: "High-protein, low-carb. Designed to help you burn fat and stay full.",
    hero: "cilantro-lime-tilapia",
  },
  {
    id: "power",
    pitch: "More rice, more meat, more veggies",
    hint: "High-protein and high-carb meals to fuel workouts and recovery.",
    hero: "southwest-beef-pepper",
  },
];

export function MealStyles() {
  return (
    <section
      aria-labelledby="meal-styles-heading"
      className="bg-bg relative"
    >
      <Reveal className="px-6 sm:px-10 lg:px-16 pt-20 sm:pt-24 lg:pt-28 pb-20 sm:pb-24">
        <div className="grid lg:grid-cols-12 gap-y-6 items-end mb-14 sm:mb-20">
          <div className="lg:col-span-8">
            <p className="font-sans text-[11px] sm:text-xs tracking-[0.34em] uppercase text-orange mb-4">
              Step 01 · Pick your meal style
            </p>
            <h2
              id="meal-styles-heading"
              className="font-display tracking-tight uppercase text-navy leading-[0.85] text-5xl sm:text-6xl lg:text-7xl xl:text-8xl"
            >
              Three styles.
              <br />
              Same fresh protein.
            </h2>
          </div>
          <p className="lg:col-span-4 font-sans text-base sm:text-lg leading-relaxed text-navy/75 max-w-md lg:justify-self-end">
            Pick the style that fits your goal · the side adjusts, the protein
            stays. Tap a style to start your order.
          </p>
        </div>

        <ul role="list" className="grid sm:grid-cols-3 gap-x-6 lg:gap-x-10 gap-y-14">
          {STYLE_CONFIG.map(({ id, pitch, hint, hero }) => {
            const meal = currentWeek.meals.find((m) => m.slug === hero);
            return (
              <li key={id} className="flex flex-col items-center text-center">
                {meal ? <MealPlate meal={meal} style={id} size="lg" /> : null}
                <p className="mt-8 font-display tracking-tight uppercase text-navy text-3xl sm:text-4xl leading-none">
                  {STYLE_LABEL[id]}
                </p>
                <p className="mt-3 font-sans text-sm sm:text-base font-semibold tracking-wide uppercase text-orange">
                  {pitch}
                </p>
                <p className="mt-3 font-sans text-base text-navy/75 leading-relaxed max-w-[18rem]">
                  {hint}
                </p>
                <Link
                  href={{ pathname: "/order", query: { style: id } }}
                  className="mt-6 group inline-flex items-center gap-2 border-2 border-navy text-navy font-display tracking-tight uppercase text-sm px-5 py-3 leading-none hover:bg-navy hover:text-warm-white transition-colors"
                >
                  Pick {STYLE_LABEL[id]}
                  <ArrowRight
                    aria-hidden
                    className="h-4 w-4 group-hover:translate-x-1 transition-transform"
                    strokeWidth={2.5}
                  />
                </Link>
              </li>
            );
          })}
        </ul>
      </Reveal>
    </section>
  );
}
