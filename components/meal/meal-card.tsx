import Image from "next/image";
import { ADDONS } from "@/lib/pricing";
import { STYLE_LABEL, STYLE_RING_BG, type Meal } from "@/lib/meals";
import type { MealStyle } from "@/lib/pricing";

export function MealCard({
  meal,
  style,
}: {
  meal: Meal;
  style: MealStyle;
}) {
  const surcharge = meal.addons
    .map((a) => ADDONS[a])
    .filter(Boolean);

  return (
    <article className="group relative bg-warm-white border-2 border-navy h-full flex flex-col shadow-[6px_6px_0_0_var(--color-navy)] hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[8px_8px_0_0_var(--color-navy)] transition-all">
      <div className="relative aspect-square w-full overflow-hidden border-b-2 border-navy">
        <Image
          src={meal.image}
          alt={meal.name}
          fill
          sizes="(min-width: 1280px) 24vw, (min-width: 768px) 33vw, 50vw"
          className="object-cover"
        />
        <span
          className={[
            "absolute top-3 left-3 inline-flex items-center gap-2 px-3 py-1.5 rounded-full",
            "bg-warm-white border border-navy/20 shadow-[2px_2px_0_0_var(--color-navy)]",
            "font-sans text-[10px] tracking-[0.24em] uppercase text-navy",
          ].join(" ")}
        >
          <span
            aria-hidden
            className={`block h-2 w-2 rounded-full ${STYLE_RING_BG[style]}`}
          />
          {STYLE_LABEL[style]}
        </span>
      </div>

      <div className="px-5 sm:px-6 pt-5 pb-6 flex-1 flex flex-col">
        <p className="font-display tracking-tight uppercase text-navy text-xl sm:text-2xl leading-[0.95]">
          {meal.name}
        </p>

        <dl className="mt-4 grid grid-cols-4 gap-2 border-t border-border-soft pt-4">
          <Macro label="kcal" value={meal.macros.kcal} />
          <Macro label="protein" value={`${meal.macros.proteinG}g`} />
          <Macro label="carbs" value={`${meal.macros.carbG}g`} />
          <Macro label="fat" value={`${meal.macros.fatG}g`} />
        </dl>

        {meal.lowCarbSwap ? (
          <p className="mt-4 font-sans text-xs sm:text-sm text-navy/75">
            <span className="font-semibold tracking-wide uppercase text-[10px] text-style-fat-loss">
              Low-carb swap ·{" "}
            </span>
            {meal.lowCarbSwap}
          </p>
        ) : null}

        {surcharge.length > 0 ? (
          <ul className="mt-auto pt-5 flex flex-wrap gap-2">
            {surcharge.map(({ label, surchargeCents }) => (
              <li
                key={label}
                className="font-sans text-[10px] tracking-[0.18em] uppercase px-2.5 py-1 border border-orange text-orange leading-none"
              >
                {label} +${(surchargeCents / 100).toFixed(2)}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </article>
  );
}

function Macro({ label, value }: { label: string; value: string | number }) {
  return (
    <div>
      <dt className="font-sans text-[9px] tracking-[0.24em] uppercase text-navy/55">
        {label}
      </dt>
      <dd className="font-display tracking-tight text-lg sm:text-xl text-navy mt-0.5 leading-none">
        {value}
      </dd>
    </div>
  );
}
