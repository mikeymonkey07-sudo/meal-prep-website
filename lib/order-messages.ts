import "server-only";
import { ADDONS, BREAKFAST_TIERS, PLANS, formatUsd, type BreakfastTier } from "@/lib/pricing";
import { STYLE_LABEL } from "@/lib/meals";
import type { OrderInput } from "@/lib/order-schema";

export function ownerSmsBody({
  orderId,
  input,
  totalCents,
  pickupLabel,
}: {
  orderId: string;
  input: OrderInput;
  totalCents: number;
  pickupLabel: string;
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
    `Pickup ${pickupLabel}`,
    `${payment} · ${formatUsd(totalCents)}`,
    input.customer.phone,
  ].join("\n");
}

export function customerEmailBody({
  orderId,
  input,
  totalCents,
  pickupLabel,
}: {
  orderId: string;
  input: OrderInput;
  totalCents: number;
  pickupLabel: string;
}): { subject: string; html: string; text: string } {
  const plan = PLANS.find((p) => p.id === input.plan);
  const subject = `Your Good Eats order is in — ${pickupLabel}`;

  const lines = [
    `Hey ${input.customer.name},`,
    "",
    `Order confirmed. Pickup: ${pickupLabel}.`,
    `Plan: ${plan?.label} (${plan?.meals} meals) · ${STYLE_LABEL[input.style]}`,
    input.breakfast > 0 ? `Breakfast: ${input.breakfast}` : null,
    `Total: ${formatUsd(totalCents)} (${input.payment === "stripe" ? "paid online" : "pay on pickup — bring cash or Cash App"})`,
    "",
    "We'll text you when your bag is ready.",
    "",
    "Eat right. Feel amazing.",
    "Good Eats",
  ].filter(Boolean);

  const text = lines.join("\n");
  const html = `<!doctype html><html><body style="font-family: ui-sans-serif, system-ui, sans-serif; color:#00122A; background:#FCFCFC; padding:24px;">
<p style="font-size:11px; letter-spacing:0.32em; text-transform:uppercase; color:#6B7280; margin:0 0 8px;">Order confirmed · #${orderId.slice(-6).toUpperCase()}</p>
<h1 style="font-size:32px; margin:0 0 16px; line-height:1; text-transform:uppercase;">Your Good Eats order is in.</h1>
<p style="font-size:16px; line-height:1.6; margin:0 0 16px;">Hey ${input.customer.name}, we got it.</p>
<table style="border-collapse:collapse; width:100%; margin:16px 0;">
  <tr><td style="padding:8px 0; color:#6B7280; text-transform:uppercase; font-size:11px; letter-spacing:0.18em;">Plan</td><td style="padding:8px 0; font-weight:600;">${plan?.label} · ${plan?.meals} meals · ${STYLE_LABEL[input.style]}</td></tr>
  ${input.breakfast > 0 ? `<tr><td style="padding:8px 0; color:#6B7280; text-transform:uppercase; font-size:11px; letter-spacing:0.18em;">Breakfast</td><td style="padding:8px 0; font-weight:600;">${input.breakfast}</td></tr>` : ""}
  <tr><td style="padding:8px 0; color:#6B7280; text-transform:uppercase; font-size:11px; letter-spacing:0.18em;">Pickup</td><td style="padding:8px 0; font-weight:600;">${pickupLabel}</td></tr>
  <tr><td style="padding:8px 0; color:#6B7280; text-transform:uppercase; font-size:11px; letter-spacing:0.18em;">Total</td><td style="padding:8px 0; font-weight:600;">${formatUsd(totalCents)} · ${input.payment === "stripe" ? "Paid online" : "Pay on pickup"}</td></tr>
</table>
<p style="font-size:14px; line-height:1.6; margin:16px 0;">${input.payment === "stripe" ? "Card charged. " : "Bring cash or Cash App at pickup. "}We'll text you when the bag is ready.</p>
<p style="font-size:14px; line-height:1.6; color:#6B7280;">Eat right. Feel amazing. — Good Eats</p>
</body></html>`;

  return { subject, html, text };
}

export function pickupLabelFromIso(iso: string): string {
  try {
    const dt = new Date(iso);
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: process.env.ORDER_TIMEZONE ?? "America/Chicago",
      weekday: "short",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    return fmt.format(dt);
  } catch {
    return iso;
  }
}
