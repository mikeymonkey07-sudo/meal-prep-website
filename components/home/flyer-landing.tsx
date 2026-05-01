"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import {
  Clock,
  Snowflake,
  CalendarDays,
  Dumbbell,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { MealPlate } from "@/components/meal/meal-plate";
import { currentWeek, STYLE_LABEL } from "@/lib/meals";
import { BREAKFAST_TIERS, formatUsd } from "@/lib/pricing";
import type { MealStyle } from "@/lib/pricing";

const STYLES: Array<{
  id: MealStyle;
  pitch: string;
  hint: string;
  hero: string;
}> = [
  {
    id: "balanced",
    pitch: "Standard portions",
    hint: "Perfectly portioned · grain, veggies, protein for everyday healthy eating.",
    hero: "korean-bbq-beef",
  },
  {
    id: "fat_loss",
    pitch: "Less rice, more meat & veggies",
    hint: "High-protein, lower-carb · designed to help you burn fat and stay full.",
    hero: "cilantro-lime-tilapia",
  },
  {
    id: "power",
    pitch: "More rice, more meat, more veggies",
    hint: "High-protein, high-carb · meals to fuel workouts and recovery.",
    hero: "southwest-beef-pepper",
  },
];

const PLANS = [
  {
    id: "starter",
    label: "Starter",
    meals: 7,
    mealsMax: 9,
    promo: 750,
    standard: 850,
    pitch: "Best for trying us out · stack up to 9",
    badge: null,
    accent: "bg-style-balanced",
  },
  {
    id: "core",
    label: "Core",
    meals: 10,
    mealsMax: 13,
    promo: 700,
    standard: 800,
    pitch: "Best for consistency · stack up to 13",
    badge: { label: "Most Popular", classes: "bg-orange text-warm-white" },
    accent: "bg-orange",
  },
  {
    id: "pro",
    label: "Pro",
    meals: 14,
    mealsMax: 17,
    promo: 675,
    standard: 775,
    pitch: "Best cost per meal · stack up to 17",
    badge: { label: "Best Value", classes: "bg-gold text-navy" },
    accent: "bg-plan-pro",
  },
] as const;

const BREAKFAST = [
  { count: 1 as const, eachLabel: null },
  { count: 3 as const, eachLabel: "$5.50 each", popular: true },
  { count: 5 as const, eachLabel: "$5.00 each" },
];

export function FlyerLanding() {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [selectedStyle, setSelectedStyle] = useState<MealStyle | null>(null);

  function pickStyle(id: MealStyle) {
    setSelectedStyle(id);
    if (typeof window !== "undefined") {
      const planSection = document.getElementById("flyer-plan-heading");
      if (planSection) {
        planSection.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function pickPlan(planId: string) {
    if (!selectedStyle) return;
    const url = `/order?style=${selectedStyle}&plan=${planId}`;
    startTransition(() => router.push(url));
  }

  return (
    <article className="bg-bg text-navy">
      {/* Top tagline + logo */}
      <header className="bg-navy text-warm-white relative overflow-hidden">
        <div className="px-6 sm:px-10 lg:px-16 pt-12 sm:pt-16 lg:pt-20 pb-12 lg:pb-16 grid lg:grid-cols-12 gap-y-10 lg:gap-x-10 items-center">
          <div className="lg:col-span-9 relative">
            <p className="font-display tracking-tight uppercase text-warm-white text-3xl sm:text-4xl lg:text-5xl leading-none">
              Healthy Meals
            </p>
            <h1 className="mt-2 font-display tracking-tight uppercase text-warm-white leading-[0.85] text-5xl sm:text-7xl lg:text-8xl xl:text-[8rem]">
              No Cooking.
              <br />
              <span>
                No Stress.
                <span aria-hidden className="text-orange">
                  .
                </span>
              </span>
            </h1>
            <p className="mt-3 sm:mt-4 font-accent text-orange text-4xl sm:text-5xl lg:text-6xl rotate-[-2deg] origin-left inline-block">
              Eat Right. Feel Amazing!
            </p>
          </div>

          <div className="lg:col-span-3 flex lg:justify-end">
            <LogoBadge />
          </div>
        </div>

        {/* Pillar trio inline */}
        <ul
          role="list"
          className="px-6 sm:px-10 lg:px-16 pb-8 sm:pb-10 grid grid-cols-3 gap-3 sm:gap-6 border-t border-warm-white/15 pt-6 sm:pt-7"
        >
          <Pillar
            icon={<Snowflake className="h-5 w-5" strokeWidth={2.5} />}
            label="Fresh"
            sub="Never Frozen"
            accent="text-style-balanced"
          />
          <Pillar
            icon={<CalendarDays className="h-5 w-5" strokeWidth={2.5} />}
            label="Made"
            sub="Weekly"
            accent="text-orange"
          />
          <Pillar
            icon={<Dumbbell className="h-5 w-5" strokeWidth={2.5} />}
            label="Built"
            sub="For Your Goals"
            accent="text-gold"
          />
        </ul>
      </header>

      {/* ① Pick your meal style */}
      <section
        aria-labelledby="flyer-style-heading"
        className="bg-bg px-6 sm:px-10 lg:px-16 pt-14 sm:pt-20 pb-12 sm:pb-16"
      >
        <SectionHeading
          number="1"
          title="Pick your meal style"
          id="flyer-style-heading"
        />
        <p className="mt-4 font-sans text-sm sm:text-base text-navy/65 max-w-2xl">
          Tap a style to lock it in. Plans below will use your pick.
        </p>

        <ul
          role="list"
          className="mt-10 sm:mt-14 grid sm:grid-cols-3 gap-y-12 gap-x-6"
        >
          {STYLES.map(({ id, pitch, hint, hero }) => {
            const meal = currentWeek.meals.find((m) => m.slug === hero);
            const active = selectedStyle === id;
            const dimmed = selectedStyle !== null && !active;
            return (
              <li key={id}>
                <button
                  type="button"
                  onClick={() => pickStyle(id)}
                  aria-pressed={active}
                  className={[
                    "w-full block group relative text-center transition-all rounded-sm",
                    "px-4 pt-5 pb-7",
                    active
                      ? "bg-warm-white border-2 border-navy shadow-[6px_6px_0_0_var(--color-navy)] -translate-y-1"
                      : "bg-bg border-2 border-transparent hover:-translate-y-1",
                    dimmed ? "opacity-50" : "opacity-100",
                  ].join(" ")}
                >
                  {active ? (
                    <span
                      aria-hidden
                      className="absolute top-3 right-3 inline-flex items-center gap-1 bg-orange text-warm-white font-display tracking-tight uppercase text-[10px] px-2 py-1 leading-none shadow-[2px_2px_0_0_var(--color-navy)]"
                    >
                      <CheckCircle2 className="h-3 w-3" strokeWidth={2.5} />
                      Picked
                    </span>
                  ) : null}

                  <div className="flex justify-center">
                    {meal ? (
                      <MealPlate meal={meal} style={id} size="lg" />
                    ) : null}
                  </div>
                  <p className="mt-7 font-display tracking-tight uppercase text-navy text-3xl sm:text-4xl leading-none">
                    {STYLE_LABEL[id]}
                  </p>
                  <p className="mt-3 font-sans text-sm sm:text-base font-semibold tracking-wide uppercase text-orange">
                    {pitch}
                  </p>
                  <p className="mt-3 font-sans text-base text-navy/75 leading-relaxed max-w-[18rem] mx-auto">
                    {hint}
                  </p>
                  <span
                    className={[
                      "mt-5 inline-block font-sans text-[11px] tracking-[0.3em] uppercase pb-1 border-b-2",
                      active
                        ? "text-orange border-orange"
                        : "text-navy/55 border-navy/40 group-hover:text-orange group-hover:border-orange",
                    ].join(" ")}
                  >
                    {active ? "Locked in" : "Tap to pick"}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ② Choose your week plan */}
      <section
        aria-labelledby="flyer-plan-heading"
        className="bg-warm-white px-6 sm:px-10 lg:px-16 pt-14 sm:pt-20 pb-14 sm:pb-20 border-y border-border-soft scroll-mt-24"
      >
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mb-10 sm:mb-14">
          <SectionHeading
            number="2"
            title="Choose your week plan"
            id="flyer-plan-heading"
          />
          <span className="font-display tracking-tight uppercase text-orange text-base sm:text-lg leading-none rotate-[-2deg] origin-left inline-block sm:self-end">
            Save more when you order more!
          </span>
        </div>

        <AnimatePresence>
          {selectedStyle ? (
            <motion.p
              key="plan-style-confirmed"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-6 inline-flex items-center gap-2 font-sans text-[11px] tracking-[0.3em] uppercase text-style-fat-loss"
            >
              <CheckCircle2 className="h-4 w-4" strokeWidth={2.5} />
              {STYLE_LABEL[selectedStyle]} locked in · pick a plan to keep
              going
            </motion.p>
          ) : (
            <motion.p
              key="plan-style-pending"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-6 font-sans text-[11px] tracking-[0.3em] uppercase text-orange"
            >
              Pick a meal style first to unlock plans →
            </motion.p>
          )}
        </AnimatePresence>

        <ul role="list" className="grid sm:grid-cols-3 gap-5 sm:gap-6">
          {PLANS.map((plan) => {
            const disabled = !selectedStyle || pending;
            return (
              <li key={plan.id} className="relative">
                <button
                  type="button"
                  onClick={() => pickPlan(plan.id)}
                  disabled={disabled}
                  className={[
                    "group block w-full text-left",
                    pending && selectedStyle ? "cursor-progress" : "",
                    disabled && !pending ? "cursor-not-allowed" : "",
                  ].join(" ")}
                >
                  <article
                    className={[
                      "relative bg-warm-white border-2 border-navy h-full flex flex-col shadow-[8px_8px_0_0_var(--color-navy)] transition-all",
                      disabled
                        ? "opacity-60"
                        : "group-hover:-translate-x-[2px] group-hover:-translate-y-[2px] group-hover:shadow-[10px_10px_0_0_var(--color-navy)]",
                    ].join(" ")}
                  >
                    <div className={`h-3 ${plan.accent}`} aria-hidden />
                    {plan.badge ? (
                      <span
                        aria-hidden
                        className={[
                          "absolute top-7 -right-3 sm:-right-4 z-10",
                          "rotate-[6deg] origin-top-right px-4 sm:px-5 py-2",
                          "font-display tracking-tight uppercase text-sm sm:text-base leading-none",
                          "shadow-[3px_3px_0_0_var(--color-navy)]",
                          plan.badge.classes,
                        ].join(" ")}
                      >
                        {plan.badge.label}
                      </span>
                    ) : null}
                    <div className="px-7 pt-9 pb-8 flex-1 flex flex-col">
                      <p className="font-display tracking-tight uppercase text-orange text-3xl sm:text-4xl leading-none">
                        {plan.label}
                      </p>
                      <p
                        aria-label={`${plan.meals} to ${plan.mealsMax} meals`}
                        className="font-display tracking-tighter text-navy text-[7rem] sm:text-[9rem] mt-2 leading-[0.85]"
                      >
                        {plan.meals}
                      </p>
                      <p className="font-sans text-[11px] tracking-[0.34em] uppercase text-navy/65 mt-2">
                        {plan.meals}–{plan.mealsMax} meals per week
                      </p>
                      <div className="mt-6 border-t-2 border-navy pt-5">
                        <p className="font-display tracking-tight text-2xl sm:text-3xl text-navy leading-none">
                          {formatUsd(plan.promo)}–{formatUsd(plan.standard)}
                          <span className="font-sans font-normal text-base text-navy/60 tracking-normal ml-1">
                            / meal
                          </span>
                        </p>
                        <p className="mt-3 font-sans text-sm text-navy/70">
                          {plan.pitch}
                        </p>
                      </div>
                      <span className="mt-7 font-sans text-[11px] tracking-[0.3em] uppercase text-orange inline-flex items-center gap-2">
                        {pending ? (
                          <>
                            <Loader2
                              className="h-4 w-4 animate-spin"
                              strokeWidth={2.5}
                            />
                            Loading
                          </>
                        ) : selectedStyle ? (
                          <>Pick → continue to order</>
                        ) : (
                          <>Pick a style first</>
                        )}
                      </span>
                    </div>
                  </article>
                </button>
              </li>
            );
          })}
        </ul>
      </section>

      {/* ③ Add breakfast */}
      <section
        aria-labelledby="flyer-breakfast-heading"
        className="bg-bg px-6 sm:px-10 lg:px-16 pt-14 sm:pt-20 pb-14 sm:pb-20"
      >
        <SectionHeading
          number="3"
          title="Add breakfast & save your mornings"
          id="flyer-breakfast-heading"
        />

        <ul
          role="list"
          className="mt-10 sm:mt-14 grid sm:grid-cols-3 gap-5 sm:gap-6"
        >
          {BREAKFAST.map(({ count, eachLabel, popular }) => {
            const tier = BREAKFAST_TIERS[count];
            return (
              <li key={count}>
                <Link
                  href={{
                    pathname: "/order",
                    query: { breakfast: String(count) },
                  }}
                  className="group block"
                >
                  <article
                    className={[
                      "relative h-full p-7 sm:p-8 border-2 flex flex-col transition-transform group-hover:-translate-y-1",
                      popular
                        ? "bg-gold text-navy border-gold shadow-[6px_6px_0_0_var(--color-navy)]"
                        : "bg-warm-white text-navy border-navy/20 shadow-[6px_6px_0_0_var(--color-navy)]",
                    ].join(" ")}
                  >
                    {popular ? (
                      <span
                        aria-hidden
                        className="absolute -top-3 -right-3 bg-orange text-warm-white font-display tracking-tight uppercase text-[10px] px-2 py-1 leading-none rotate-[6deg] shadow-[2px_2px_0_0_var(--color-navy)]"
                      >
                        Most Popular
                      </span>
                    ) : null}
                    <p
                      className={`font-sans text-[10px] tracking-[0.32em] uppercase ${popular ? "text-navy/65" : "text-navy/55"}`}
                    >
                      Tier
                    </p>
                    <p className="font-display tracking-tight uppercase text-2xl sm:text-3xl mt-1 leading-none">
                      {count} breakfast{count === 1 ? "" : "s"}
                    </p>
                    <p className="font-display tracking-tighter text-7xl sm:text-8xl mt-5 leading-none">
                      {formatUsd(tier.totalCents)}
                    </p>
                    <p
                      className={`mt-2 font-sans text-sm ${popular ? "text-navy/70" : "text-navy/65"}`}
                    >
                      {eachLabel ?? "Save your mornings"}
                    </p>
                    <span
                      className={`mt-6 font-sans text-[11px] tracking-[0.3em] uppercase ${popular ? "text-navy/70" : "text-orange"} group-hover:translate-x-1 transition-transform`}
                    >
                      Tap to add →
                    </span>
                  </article>
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Individual + Beef + Premium */}
      <section className="bg-warm-white px-6 sm:px-10 lg:px-16 pt-14 sm:pt-20 pb-14 sm:pb-20 border-t border-border-soft">
        <div className="grid lg:grid-cols-12 gap-y-8 lg:gap-x-12 items-center">
          <Link href="/order" className="lg:col-span-6 group block">
            <article className="relative bg-warm-white border-2 border-navy p-6 sm:p-8 shadow-[6px_6px_0_0_var(--color-navy)] group-hover:-translate-y-1 transition-transform">
              <p className="font-sans text-[10px] tracking-[0.32em] uppercase text-navy/55">
                Individual meals
              </p>
              <p className="font-display tracking-tight uppercase text-orange text-4xl sm:text-5xl leading-none mt-2">
                $8.25–$9.25
              </p>
              <p className="mt-3 font-sans text-sm sm:text-base text-navy/70 leading-relaxed">
                Stack on extras up to your plan&apos;s max. Same fresh kitchen,
                same per-meal price.
              </p>
              <span className="mt-5 inline-block font-sans text-[11px] tracking-[0.3em] uppercase text-navy/55 group-hover:text-orange transition-colors">
                Add to order →
              </span>
            </article>
          </Link>

          <ul role="list" className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-5">
            <li>
              <article className="bg-warm-white border-2 border-orange p-5 shadow-[4px_4px_0_0_var(--color-orange)] h-full">
                <p className="font-sans text-[10px] tracking-[0.32em] uppercase text-orange">
                  Beef extra
                </p>
                <p className="font-display tracking-tight text-3xl sm:text-4xl text-navy mt-2 leading-none">
                  +$0.50
                </p>
                <p className="mt-2 font-sans text-xs text-navy/65 leading-relaxed">
                  Per meal · upgrade chicken to beef
                </p>
              </article>
            </li>
            <li>
              <article className="bg-warm-white border-2 border-orange p-5 shadow-[4px_4px_0_0_var(--color-orange)] h-full">
                <p className="font-sans text-[10px] tracking-[0.32em] uppercase text-orange">
                  Premium extra
                </p>
                <p className="font-display tracking-tight text-3xl sm:text-4xl text-navy mt-2 leading-none">
                  +$2.00
                </p>
                <p className="mt-2 font-sans text-xs text-navy/65 leading-relaxed">
                  Per meal · steak, fish, premium cuts
                </p>
              </article>
            </li>
          </ul>
        </div>
      </section>

      {/* Cutoff strip */}
      <Link
        href="/order"
        aria-label="Order before Thursday 3pm to lock in the discount"
        className="block group"
      >
        <div className="bg-gold text-navy py-5 sm:py-7 px-4 sm:px-8 flex items-center justify-center gap-3 sm:gap-5 text-center group-hover:bg-orange-lite transition-colors">
          <Clock
            aria-hidden
            strokeWidth={2.5}
            className="h-6 w-6 sm:h-8 sm:w-8 shrink-0"
          />
          <p className="font-display tracking-tight uppercase leading-none text-xl sm:text-3xl md:text-4xl">
            Order before Thursday 3pm
            <span aria-hidden className="mx-3 sm:mx-4 opacity-60">
              |
            </span>
            Lock in the discount!
          </p>
        </div>
      </Link>
    </article>
  );
}

function SectionHeading({
  number,
  title,
  id,
}: {
  number: string;
  title: string;
  id: string;
}) {
  return (
    <div className="flex items-baseline gap-4 sm:gap-6">
      <span
        aria-hidden
        className="bg-orange text-warm-white font-display tracking-tight uppercase text-2xl sm:text-3xl lg:text-4xl leading-none w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 flex items-center justify-center shrink-0 shadow-[3px_3px_0_0_var(--color-navy)]"
      >
        {number}
      </span>
      <h2
        id={id}
        className="font-display tracking-tight uppercase text-navy leading-[0.9] text-3xl sm:text-4xl lg:text-5xl xl:text-6xl"
      >
        {title}
      </h2>
    </div>
  );
}

function Pillar({
  icon,
  label,
  sub,
  accent,
}: {
  icon: React.ReactNode;
  label: string;
  sub: string;
  accent: string;
}) {
  return (
    <li className="flex flex-col items-start gap-2">
      <span aria-hidden className={accent}>
        {icon}
      </span>
      <p className="font-display tracking-tight uppercase text-2xl sm:text-3xl leading-none">
        {label}
      </p>
      <p className="font-sans text-[10px] sm:text-xs tracking-[0.28em] uppercase text-warm-white/65">
        {sub}
      </p>
    </li>
  );
}

function LogoBadge() {
  return (
    <div className="relative">
      <div className="relative w-32 h-32 sm:w-40 sm:h-40 lg:w-44 lg:h-44 rounded-full bg-orange border-4 border-warm-white shadow-[6px_6px_0_0_rgba(255,253,249,0.15)] flex items-center justify-center text-center px-3">
        <div>
          <p className="font-sans text-[8px] sm:text-[9px] tracking-[0.28em] uppercase text-warm-white/85">
            Est. 2017
          </p>
          <p className="font-display tracking-tight text-warm-white text-2xl sm:text-3xl lg:text-4xl leading-[0.9] mt-1">
            good
            <br />
            eats.
          </p>
          <p className="mt-1 font-sans text-[7px] sm:text-[8px] tracking-[0.28em] uppercase text-warm-white/85">
            Healthy Meal Preps
          </p>
        </div>
      </div>
    </div>
  );
}
