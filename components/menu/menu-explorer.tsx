"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { MealCard } from "@/components/meal/meal-card";
import {
  STYLE_LABEL,
  STYLE_RING_BG,
  type Meal,
} from "@/lib/meals";
import type { MealStyle } from "@/lib/pricing";

type Filter = "all" | MealStyle;

const STYLE_ORDER: MealStyle[] = ["balanced", "fat_loss", "power"];

export function MenuExplorer({ meals }: { meals: Meal[] }) {
  const [filter, setFilter] = useState<Filter>("all");

  const counts = useMemo(() => {
    const c: Record<Filter, number> = {
      all: meals.length,
      balanced: 0,
      fat_loss: 0,
      power: 0,
    };
    for (const m of meals) {
      for (const s of m.availableInStyles) c[s] += 1;
    }
    return c;
  }, [meals]);

  const filtered = useMemo(() => {
    if (filter === "all") return meals;
    return meals.filter((m) => m.availableInStyles.includes(filter));
  }, [meals, filter]);

  const ringStyleFor = (m: Meal): MealStyle =>
    filter === "all" ? m.availableInStyles[0] : filter;

  return (
    <>
      <nav
        aria-label="Meal style filter"
        className="sticky top-16 sm:top-20 z-30 bg-bg/95 border-b border-border-soft"
      >
        <div className="px-6 sm:px-10 lg:px-16 py-4 flex flex-wrap items-center gap-3 sm:gap-4">
          <FilterPill
            active={filter === "all"}
            onSelect={() => setFilter("all")}
            label={`All`}
            count={counts.all}
            tone="navy"
          />
          {STYLE_ORDER.map((s) => (
            <FilterPill
              key={s}
              active={filter === s}
              onSelect={() => setFilter(s)}
              label={STYLE_LABEL[s]}
              count={counts[s]}
              tone={s}
            />
          ))}
          <span className="ml-auto hidden sm:inline font-sans text-[11px] tracking-[0.28em] uppercase text-navy/55">
            Pickup Saturday morning
          </span>
        </div>
      </nav>

      <div className="px-6 sm:px-10 lg:px-16 pt-12 sm:pt-16 pb-32 sm:pb-28">
        <AnimatePresence mode="wait">
          <motion.ul
            role="list"
            key={filter}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="grid sm:grid-cols-2 xl:grid-cols-3 gap-6 sm:gap-8"
          >
            {filtered.map((meal) => (
              <li key={meal.slug} className="h-full">
                <MealCard meal={meal} style={ringStyleFor(meal)} />
              </li>
            ))}
          </motion.ul>
        </AnimatePresence>

        {filtered.length === 0 ? (
          <p className="mt-12 text-center font-sans text-base text-navy/65">
            No meals match this style this week.
          </p>
        ) : null}
      </div>

      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-bg/95 backdrop-blur-sm border-t-2 border-navy px-4 py-3">
        <Link
          href="/order"
          className="flex items-center justify-between gap-3 bg-orange text-warm-white font-display tracking-tight uppercase text-base px-5 py-3 leading-none shadow-[4px_4px_0_0_var(--color-navy)]"
        >
          Order this week
          <ArrowRight aria-hidden className="h-5 w-5" strokeWidth={2.5} />
        </Link>
      </div>
    </>
  );
}

function FilterPill({
  active,
  onSelect,
  label,
  count,
  tone,
}: {
  active: boolean;
  onSelect: () => void;
  label: string;
  count: number;
  tone: "navy" | MealStyle;
}) {
  const dot =
    tone === "navy"
      ? "bg-navy"
      : STYLE_RING_BG[tone as MealStyle];
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      className={[
        "group inline-flex items-center gap-2 px-4 py-2 leading-none font-display tracking-tight uppercase text-sm sm:text-base border-2 transition-colors",
        active
          ? "bg-navy text-warm-white border-navy"
          : "bg-bg text-navy border-navy/30 hover:border-navy",
      ].join(" ")}
    >
      <span aria-hidden className={`block h-2 w-2 rounded-full ${dot}`} />
      {label}
      <span
        className={[
          "ml-1 font-sans font-medium tracking-normal text-[11px]",
          active ? "text-warm-white/75" : "text-navy/55",
        ].join(" ")}
      >
        {count}
      </span>
    </button>
  );
}
