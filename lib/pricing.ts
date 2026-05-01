// All money in cents. Never use floats for prices.

export type PlanTier = "starter" | "core" | "pro";
export type MealStyle = "balanced" | "fat_loss" | "power";
export type BreakfastTier = 0 | 1 | 3 | 5;
export type AddonId = "beef" | "premium";

export type PlanDef = {
  id: PlanTier;
  label: string;
  /** Base meal count. The headline number on the flyer. */
  meals: number;
  /** Maximum meals you can stack onto this plan in the picker. */
  mealsMax: number;
  perMealCents: { default: number; promo: number };
  badge?: "most_popular" | "best_value";
  pitch: string;
  accentToken: "plan-starter" | "plan-core" | "plan-pro";
};

export const PLANS: readonly PlanDef[] = [
  {
    id: "starter",
    label: "Starter",
    meals: 7,
    mealsMax: 9,
    perMealCents: { default: 850, promo: 750 },
    pitch: "Best for trying us out",
    accentToken: "plan-starter",
  },
  {
    id: "core",
    label: "Core",
    meals: 10,
    mealsMax: 13,
    perMealCents: { default: 800, promo: 700 },
    badge: "most_popular",
    pitch: "Best for consistency",
    accentToken: "plan-core",
  },
  {
    id: "pro",
    label: "Pro",
    meals: 14,
    mealsMax: 17,
    perMealCents: { default: 775, promo: 675 },
    badge: "best_value",
    pitch: "Best cost per meal",
    accentToken: "plan-pro",
  },
] as const;

export const BREAKFAST_TIERS: Record<
  Exclude<BreakfastTier, 0>,
  { count: BreakfastTier; totalCents: number; eachCents: number }
> = {
  1: { count: 1, totalCents: 575, eachCents: 575 },
  3: { count: 3, totalCents: 1650, eachCents: 550 },
  5: { count: 5, totalCents: 2500, eachCents: 500 },
};

export const INDIVIDUAL_MEAL_CENTS = { default: 925, promo: 825 } as const;

export const ADDONS: Record<AddonId, { label: string; surchargeCents: number }> = {
  beef: { label: "Beef", surchargeCents: 50 },
  premium: { label: "Premium", surchargeCents: 200 },
};

export const CUTOFF = {
  timezone: "America/Chicago",
  dayOfWeek: 4, // Thursday (0 = Sunday)
  hour: 15,
} as const;

/**
 * Is the cutoff promo currently active?
 *
 * Active window each week: Sun 00:00 CT through Thu 15:00 CT.
 * After Thu 15:00 CT through Sat 23:59 CT, the promo is locked
 * and prices fall back to the default tier.
 */
export function isCutoffActive(now: Date = new Date()): boolean {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: CUTOFF.timezone,
    weekday: "short",
    hour: "numeric",
    hour12: false,
  });
  const parts = fmt.formatToParts(now);
  const wd = parts.find((p) => p.type === "weekday")?.value;
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);

  if (wd === "Fri" || wd === "Sat") return false;
  if (wd === "Thu") return hour < CUTOFF.hour;
  return true;
}

/**
 * Resolve the per-meal price for a given plan + style + cutoff state.
 * Balanced is always promo-priced (standard portions, simpler cooking).
 * Fat Loss / Power switch between promo and default based on the
 * weekly Thursday cutoff.
 */
export function perMealCentsFor(
  plan: PlanDef,
  style: MealStyle,
  promoActive: boolean,
): number {
  if (style === "balanced") return plan.perMealCents.promo;
  return promoActive ? plan.perMealCents.promo : plan.perMealCents.default;
}

export function planTotalCents(
  plan: PlanDef,
  count: number,
  style: MealStyle,
  promoActive: boolean,
): number {
  return perMealCentsFor(plan, style, promoActive) * count;
}

export function formatUsd(cents: number): string {
  const whole = Math.floor(cents / 100);
  const frac = (cents % 100).toString().padStart(2, "0");
  return `$${whole}.${frac}`;
}

export function formatPerMealRange(plan: PlanDef): string {
  return `${formatUsd(plan.perMealCents.promo)}–${formatUsd(plan.perMealCents.default)}`;
}

/**
 * Per-meal label for a given style: a single price for Balanced
 * (always promo) and a range for Fat Loss / Power.
 */
export function formatPerMealForStyle(
  plan: PlanDef,
  style: MealStyle,
): string {
  if (style === "balanced") return formatUsd(plan.perMealCents.promo);
  return formatPerMealRange(plan);
}
