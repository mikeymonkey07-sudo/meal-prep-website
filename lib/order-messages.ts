import "server-only";
import {
  ADDONS,
  BREAKFAST_TIERS,
  PLANS,
  formatUsd,
  type BreakfastTier,
} from "@/lib/pricing";
import { STYLE_LABEL } from "@/lib/meals";
import { PICKUP_LABEL } from "@/lib/pickup";
import type { OrderInput } from "@/lib/order-schema";

export function ownerSmsBody({
  orderId,
  input,
  totalCents,
}: {
  orderId: string;
  input: OrderInput;
  totalCents: number;
}): string {
  const plan = PLANS.find((p) => p.id === input.plan);
  const breakfast =
    input.breakfast === 0
      ? "0"
      : `${input.breakfast} ($${(BREAKFAST_TIERS[input.breakfast as Exclude<BreakfastTier, 0>].totalCents / 100).toFixed(2)})`;
  const surcharges = input.weekMeals.flatMap((m) =>
    m.addons.map((a) => ADDONS[a].label),
  );
  const addonSummary =
    surcharges.length === 0 ? "none" : surcharges.join(", ");
  const payment = input.payment === "stripe" ? "PAID ONLINE" : "PAY ON PICKUP";

  return [
    `NEW ORDER ${orderId.slice(-6).toUpperCase()} · ${input.customer.name}`,
    `Plan: ${plan?.label} (${plan?.meals}) ${STYLE_LABEL[input.style]}`,
    `Breakfast: ${breakfast}`,
    `Add-ons: ${addonSummary}`,
    `Pickup ${PICKUP_LABEL}`,
    `${payment} · ${formatUsd(totalCents)}`,
    input.customer.phone,
  ].join("\n");
}

export function customerSmsBody({
  orderId,
  input,
  totalCents,
}: {
  orderId: string;
  input: OrderInput;
  totalCents: number;
}): string {
  const plan = PLANS.find((p) => p.id === input.plan);
  const breakfast =
    input.breakfast === 0 ? null : `Breakfast: ${input.breakfast}`;
  const payment =
    input.payment === "stripe"
      ? "Paid online · all set"
      : "Pay at pickup · cash or Cash App";

  return [
    `Good Eats — order ${orderId.slice(-6).toUpperCase()} confirmed.`,
    `${plan?.label} (${plan?.meals}) ${STYLE_LABEL[input.style]}${breakfast ? ` · ${breakfast}` : ""}`,
    `Pickup ${PICKUP_LABEL} at the kitchen.`,
    `Total ${formatUsd(totalCents)} · ${payment}.`,
    `Reply with any changes — we'll text you when your bag is ready.`,
  ].join("\n");
}
