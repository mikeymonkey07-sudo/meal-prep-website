import {
  ADDONS,
  BREAKFAST_TIERS,
  PLANS,
  isCutoffActive,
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

  const planCents =
    (promo ? plan.perMealCents.promo : plan.perMealCents.default) * plan.meals;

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
