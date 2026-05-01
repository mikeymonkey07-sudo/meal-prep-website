import {
  ADDONS,
  BREAKFAST_TIERS,
  PLANS,
  isCutoffActive,
  perMealCentsFor,
  type BreakfastTier,
} from "@/lib/pricing";
import type { OrderInput, OrderTotals } from "@/lib/order-schema";

export function computeOrderTotals(
  input: OrderInput,
  now: Date = new Date(),
): OrderTotals {
  const promo = isCutoffActive(now);

  const plan = PLANS.find((p) => p.id === input.plan);
  if (!plan) throw new Error(`Unknown plan: ${input.plan}`);

  // Charge per actual meals picked (within plan range), at the
  // style-aware per-meal rate. Until the picker has anything in it,
  // fall back to the plan's base count so the summary panel shows a
  // running total before the customer touches the picker.
  const mealCount =
    input.weekMeals.length > 0 ? input.weekMeals.length : plan.meals;
  const perMeal = perMealCentsFor(plan, input.style, promo);
  const planCents = perMeal * mealCount;

  const breakfastCents =
    input.breakfast === 0
      ? 0
      : BREAKFAST_TIERS[input.breakfast as Exclude<BreakfastTier, 0>].totalCents;

  let addonsCents = 0;
  for (const item of input.weekMeals) {
    for (const a of item.addons) {
      addonsCents += ADDONS[a].surchargeCents;
    }
  }

  const subtotalCents = planCents + breakfastCents;
  const totalCents = subtotalCents + addonsCents;

  return {
    subtotalCents,
    addonsCents,
    totalCents,
    cutoffActive: promo,
  };
}
