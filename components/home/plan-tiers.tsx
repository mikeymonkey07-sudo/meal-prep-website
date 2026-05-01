import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import {
  PLANS,
  formatPerMealRange,
  type PlanDef,
} from "@/lib/pricing";

const ACCENT_BG: Record<PlanDef["accentToken"], string> = {
  "plan-starter": "bg-plan-starter",
  "plan-core": "bg-plan-core",
  "plan-pro": "bg-plan-pro",
};

const BADGE: Record<NonNullable<PlanDef["badge"]>, { label: string; classes: string }> = {
  most_popular: {
    label: "Most Popular",
    classes: "bg-orange text-warm-white",
  },
  best_value: {
    label: "Best Value",
    classes: "bg-gold text-navy",
  },
};

export function PlanTiers() {
  return (
    <section
      aria-labelledby="plans-heading"
      className="bg-bg relative"
    >
      <Reveal className="px-6 sm:px-10 lg:px-16 pt-20 sm:pt-24 lg:pt-28 pb-20 sm:pb-24 lg:pb-32">
        <div className="grid lg:grid-cols-12 gap-y-6 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-8">
            <p className="font-sans text-[11px] sm:text-xs tracking-[0.34em] uppercase text-orange mb-4">
              Step 02 · Choose your week plan
            </p>
            <h2
              id="plans-heading"
              className="font-display tracking-tight uppercase text-navy leading-[0.85] text-5xl sm:text-6xl lg:text-7xl xl:text-8xl"
            >
              Pick the plan,
              <br />
              we&apos;ll do the rest.
            </h2>
          </div>
          <p className="lg:col-span-4 font-sans text-base sm:text-lg leading-relaxed text-navy/75 max-w-md lg:justify-self-end">
            Lower price per meal the more meals you grab. Order before Thursday
            3pm and lock in the discount on every plan.
          </p>
        </div>

        <ol className="grid lg:grid-cols-3 gap-6 sm:gap-8">
          {PLANS.map((plan) => (
            <li key={plan.id} className="relative">
              <PlanCard plan={plan} />
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}

function PlanCard({ plan }: { plan: PlanDef }) {
  const badge = plan.badge ? BADGE[plan.badge] : null;
  return (
    <article className="relative bg-warm-white border-2 border-navy h-full flex flex-col shadow-[8px_8px_0_0_var(--color-navy)]">
      <div className={`h-3 ${ACCENT_BG[plan.accentToken]}`} aria-hidden />

      {badge ? (
        <div
          aria-hidden
          className={[
            "absolute top-8 -right-3 sm:-right-4 z-10",
            "rotate-[6deg] origin-top-right",
            "px-4 sm:px-5 py-2",
            "font-display tracking-tight uppercase text-sm sm:text-base leading-none",
            "shadow-[3px_3px_0_0_var(--color-navy)]",
            badge.classes,
          ].join(" ")}
        >
          {badge.label}
        </div>
      ) : null}

      <div className="px-7 sm:px-9 pt-10 pb-9 flex-1 flex flex-col">
        <p className="font-display tracking-tight uppercase text-orange text-3xl sm:text-4xl leading-none">
          {plan.label}
        </p>

        <p
          aria-label={`${plan.meals} meals`}
          className="font-display tracking-tighter leading-[0.85] text-navy text-[8rem] sm:text-[9.5rem] xl:text-[11rem] mt-3"
        >
          <CountUp
            value={plan.meals}
            ariaLabel={`${plan.meals} meals`}
          />
        </p>
        <p className="font-sans text-[11px] tracking-[0.34em] uppercase text-navy/65 mt-3">
          Meals per week
        </p>

        <div className="mt-7 border-t-2 border-navy pt-6">
          <p className="font-display tracking-tight text-3xl sm:text-4xl text-navy leading-none">
            {formatPerMealRange(plan)}
            <span className="font-sans font-normal text-base text-navy/60 tracking-normal ml-1">
              / meal
            </span>
          </p>
          <p className="mt-3 font-sans text-sm text-navy/70">{plan.pitch}</p>
        </div>

        <Link
          href={{ pathname: "/order", query: { plan: plan.id } }}
          className="mt-9 group inline-flex items-center justify-between gap-3 bg-navy text-warm-white font-display tracking-tight uppercase text-base px-6 py-4 leading-none hover:bg-orange transition-colors"
        >
          Choose {plan.label}
          <ArrowRight
            aria-hidden
            className="h-5 w-5 group-hover:translate-x-1 transition-transform"
            strokeWidth={2.5}
          />
        </Link>
      </div>
    </article>
  );
}
