"use client";

import { useMemo } from "react";
import Image from "next/image";
import { Minus, Plus } from "lucide-react";
import { ADDONS } from "@/lib/pricing";
import { STYLE_LABEL, STYLE_RING_BG, type Meal } from "@/lib/meals";
import type { MealStyle } from "@/lib/pricing";

type Pick = { slug: string; addons: ("beef" | "premium")[] };

export function WeekMealPicker({
  meals,
  style,
  picks,
  min,
  max,
  onChange,
}: {
  meals: Meal[];
  style: MealStyle;
  picks: Pick[];
  min: number;
  max: number;
  onChange: (next: Pick[]) => void;
}) {
  const grouped = useMemo(() => {
    const m = new Map<string, { qty: number; addons: Pick["addons"] }>();
    for (const p of picks) {
      const existing = m.get(p.slug);
      if (existing) existing.qty += 1;
      else m.set(p.slug, { qty: 1, addons: [...p.addons] });
    }
    return m;
  }, [picks]);

  const total = picks.length;
  const remainingToMin = Math.max(min - total, 0);
  const remainingToMax = Math.max(max - total, 0);
  const ratio = max > 0 ? Math.min(total / max, 1) : 0;
  const inRange = total >= min && total <= max;

  const available = meals.filter((m) => m.availableInStyles.includes(style));

  function rebuild(slug: string, qty: number, addons: Pick["addons"]) {
    const next: Pick[] = picks.filter((p) => p.slug !== slug);
    for (let i = 0; i < qty; i++) {
      next.push({ slug, addons: [...addons] });
    }
    onChange(next);
  }

  function inc(meal: Meal) {
    if (remainingToMax === 0) return;
    const cur = grouped.get(meal.slug);
    rebuild(meal.slug, (cur?.qty ?? 0) + 1, cur?.addons ?? []);
  }

  function dec(meal: Meal) {
    const cur = grouped.get(meal.slug);
    if (!cur || cur.qty === 0) return;
    rebuild(meal.slug, cur.qty - 1, cur.addons);
  }

  function toggleAddon(meal: Meal, addon: "beef" | "premium") {
    const cur = grouped.get(meal.slug);
    if (!cur || cur.qty === 0) return;
    const has = cur.addons.includes(addon);
    const next = has
      ? cur.addons.filter((a) => a !== addon)
      : [...cur.addons, addon];
    rebuild(meal.slug, cur.qty, next);
  }

  const minRatio = max > 0 ? min / max : 0;

  return (
    <div className="space-y-6">
      <div className="bg-warm-white border-2 border-navy px-5 sm:px-6 py-4 flex items-center gap-4 sm:gap-6">
        <span
          aria-hidden
          className={`block h-3 w-3 rounded-full ${STYLE_RING_BG[style]}`}
        />
        <div className="flex-1 min-w-0">
          <p className="font-display tracking-tight uppercase text-navy text-base sm:text-lg leading-none">
            {STYLE_LABEL[style]} · pick {min} to {max}
          </p>
          <div className="mt-2 h-2 w-full bg-border-soft relative overflow-hidden">
            <div
              aria-hidden
              className={`absolute inset-y-0 left-0 transition-[width] duration-300 ${inRange ? "bg-style-fat-loss" : "bg-orange"}`}
              style={{ width: `${ratio * 100}%` }}
            />
            <span
              aria-hidden
              className="absolute inset-y-0 w-px bg-navy/40"
              style={{ left: `${minRatio * 100}%` }}
            />
          </div>
        </div>
        <p className="font-display tracking-tight uppercase text-navy text-2xl sm:text-3xl leading-none whitespace-nowrap">
          {total}{" "}
          <span className="text-navy/40 text-base sm:text-lg">
            / {min}–{max}
          </span>
        </p>
      </div>

      <ul role="list" className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {available.map((meal) => {
          const cur = grouped.get(meal.slug) ?? { qty: 0, addons: [] };
          const supportsBeef = meal.addons.includes("beef");
          const supportsPremium = meal.addons.includes("premium");
          const isPicked = cur.qty > 0;
          return (
            <li key={meal.slug}>
              <article
                className={[
                  "border-2 transition-all h-full flex flex-col",
                  isPicked
                    ? "border-navy bg-warm-white shadow-[6px_6px_0_0_var(--color-navy)]"
                    : "border-navy/20 bg-warm-white/60",
                ].join(" ")}
              >
                <div className="relative aspect-[5/4] overflow-hidden border-b border-navy/15">
                  <Image
                    src={meal.image}
                    alt={meal.name}
                    fill
                    sizes="(min-width: 1024px) 30vw, 50vw"
                    className="object-cover"
                  />
                  {isPicked ? (
                    <span className="absolute top-2 left-2 bg-orange text-warm-white font-display tracking-tight uppercase text-xs px-2 py-1 leading-none shadow-[2px_2px_0_0_var(--color-navy)]">
                      ×{cur.qty}
                    </span>
                  ) : null}
                </div>

                <div className="px-4 pt-4 pb-4 flex-1 flex flex-col gap-3">
                  <div>
                    <p className="font-display tracking-tight uppercase text-navy text-base sm:text-lg leading-[1]">
                      {meal.name}
                    </p>
                    <p className="mt-1 font-sans text-[11px] tracking-[0.18em] uppercase text-navy/55">
                      {meal.macros.kcal} kcal · {meal.macros.proteinG}g
                    </p>
                  </div>

                  {(supportsBeef || supportsPremium) && isPicked ? (
                    <div className="flex flex-wrap gap-2 mt-1">
                      {supportsBeef ? (
                        <AddonToggle
                          on={cur.addons.includes("beef")}
                          onClick={() => toggleAddon(meal, "beef")}
                          label={`Beef +$${(ADDONS.beef.surchargeCents / 100).toFixed(2)}`}
                        />
                      ) : null}
                      {supportsPremium ? (
                        <AddonToggle
                          on={cur.addons.includes("premium")}
                          onClick={() => toggleAddon(meal, "premium")}
                          label={`Premium +$${(ADDONS.premium.surchargeCents / 100).toFixed(2)}`}
                        />
                      ) : null}
                    </div>
                  ) : null}

                  <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                    <div className="inline-flex items-center border-2 border-navy/30">
                      <button
                        type="button"
                        onClick={() => dec(meal)}
                        disabled={cur.qty === 0}
                        aria-label={`Remove one ${meal.name}`}
                        className="px-3 py-2 text-navy hover:bg-navy hover:text-warm-white transition-colors disabled:opacity-30 disabled:pointer-events-none"
                      >
                        <Minus className="h-4 w-4" strokeWidth={2.5} />
                      </button>
                      <span className="px-4 font-display tracking-tight text-navy text-lg leading-none min-w-[2ch] text-center">
                        {cur.qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => inc(meal)}
                        disabled={remainingToMax === 0}
                        aria-label={`Add one ${meal.name}`}
                        className="px-3 py-2 text-navy hover:bg-navy hover:text-warm-white transition-colors disabled:opacity-30 disabled:pointer-events-none"
                      >
                        <Plus className="h-4 w-4" strokeWidth={2.5} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ul>

      {total < min ? (
        <p className="font-sans text-sm text-navy/65">
          {min - total} more to reach the {min}-meal minimum. You can stack up
          to {max} total.
        </p>
      ) : remainingToMax > 0 ? (
        <p className="font-sans text-sm text-style-fat-loss">
          {total} meals locked in · room for {remainingToMax} more if you want
          to stack up.
        </p>
      ) : (
        <p className="font-sans text-sm text-style-fat-loss">
          Maxed out at {max} meals. Lower one to swap.
        </p>
      )}
    </div>
  );
}

function AddonToggle({
  on,
  onClick,
  label,
}: {
  on: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={on}
      className={[
        "font-sans text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 leading-none border transition-colors",
        on
          ? "bg-orange text-warm-white border-orange"
          : "border-orange/60 text-orange hover:border-orange",
      ].join(" ")}
    >
      {label}
    </button>
  );
}
