import Image from "next/image";
import { STYLE_LABEL, STYLE_RING_BG, type Meal } from "@/lib/meals";
import type { MealStyle } from "@/lib/pricing";

type Size = "sm" | "md" | "lg";

const SIZE_PLATE: Record<Size, string> = {
  sm: "w-32 sm:w-36",
  md: "w-44 sm:w-52",
  lg: "w-56 sm:w-72",
};

const SIZE_TITLE: Record<Size, string> = {
  sm: "text-base sm:text-lg",
  md: "text-lg sm:text-xl",
  lg: "text-xl sm:text-2xl",
};

const RING_THICKNESS: Record<Size, string> = {
  sm: "p-[6px]",
  md: "p-[8px]",
  lg: "p-[10px]",
};

export function MealPlate({
  meal,
  style,
  size = "md",
  className = "",
}: {
  meal: Meal;
  style: MealStyle;
  size?: Size;
  className?: string;
}) {
  return (
    <figure className={`flex flex-col items-center text-center ${className}`}>
      <div
        className={[
          "relative aspect-square rounded-full",
          SIZE_PLATE[size],
          RING_THICKNESS[size],
          STYLE_RING_BG[style],
        ].join(" ")}
      >
        <div className="relative w-full h-full rounded-full overflow-hidden bg-warm-white border-[3px] border-warm-white">
          <Image
            src={meal.image}
            alt={meal.name}
            fill
            sizes="(min-width: 1024px) 240px, 200px"
            className="object-cover"
          />
        </div>
        <span
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 px-3 py-[3px] rounded-full bg-warm-white border border-navy/10 font-sans text-[10px] tracking-[0.24em] uppercase text-navy whitespace-nowrap shadow-[2px_2px_0_0_var(--color-navy)]"
        >
          {STYLE_LABEL[style]}
        </span>
      </div>

      <figcaption className="mt-7 sm:mt-8 px-2 max-w-[14rem]">
        <p
          className={`font-display tracking-tight uppercase text-navy leading-[0.95] ${SIZE_TITLE[size]}`}
        >
          {meal.name}
        </p>
        <p className="mt-2 font-sans text-[12px] tracking-[0.18em] uppercase text-navy/65">
          {meal.macros.kcal} kcal · {meal.macros.proteinG}g protein
        </p>
      </figcaption>
    </figure>
  );
}
