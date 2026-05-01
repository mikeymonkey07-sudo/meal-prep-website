import { z } from "zod";
import { PLANS } from "@/lib/pricing";

export const mealStyleSchema = z.enum(["balanced", "fat_loss", "power"]);
export const planTierSchema = z.enum(["starter", "core", "pro"]);
export const breakfastTierSchema = z.union([
  z.literal(0),
  z.literal(1),
  z.literal(3),
  z.literal(5),
]);
export const addonSchema = z.enum(["beef", "premium"]);
export const paymentMethodSchema = z.enum(["stripe", "pay_on_pickup"]);

export const customerSchema = z.object({
  name: z.string().min(2, "Name is too short").max(80),
  phone: z
    .string()
    .min(7, "Phone is too short")
    .max(20)
    .regex(/^[+()\-\s\d]+$/, "Use digits, spaces, and + ( ) -"),
  email: z.string().email("Enter a valid email"),
});

export const mealPickSchema = z.object({
  slug: z.string().min(1),
  addons: z.array(addonSchema),
});

export const pickupSlotSchema = z.object({
  slotIso: z.string().datetime({ offset: true, message: "Pick a slot" }),
});

export const orderInputSchema = z
  .object({
    customer: customerSchema,
    style: mealStyleSchema,
    plan: planTierSchema,
    breakfast: breakfastTierSchema,
    weekMeals: z.array(mealPickSchema),
    breakfastMeals: z.array(mealPickSchema),
    pickup: pickupSlotSchema,
    payment: paymentMethodSchema,
    notes: z.string().max(500).optional(),
  })
  .superRefine((val, ctx) => {
    const plan = PLANS.find((p) => p.id === val.plan);
    if (!plan) return;
    if (val.weekMeals.length !== plan.meals) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["weekMeals"],
        message: `Pick exactly ${plan.meals} meals for the ${plan.label} plan.`,
      });
    }
    // breakfastMeals validation deferred — owner will supply breakfast options.
    // For now, breakfastMeals can stay empty even if breakfast count > 0.
  });

export type OrderInput = z.infer<typeof orderInputSchema>;

export const orderTotalsSchema = z.object({
  subtotalCents: z.number().int().nonnegative(),
  addonsCents: z.number().int().nonnegative(),
  totalCents: z.number().int().nonnegative(),
  cutoffActive: z.boolean(),
});

export type OrderTotals = z.infer<typeof orderTotalsSchema>;
