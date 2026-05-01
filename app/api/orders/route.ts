import { NextResponse } from "next/server";
import { ulid } from "ulid";
import { computeOrderTotals } from "@/lib/order-totals";
import { orderInputSchema } from "@/lib/order-schema";
import {
  customerEmailBody,
  ownerSmsBody,
  pickupLabelFromIso,
} from "@/lib/order-messages";
import { sendCustomerEmail } from "@/lib/resend";
import { sendOwnerSms } from "@/lib/twilio";
import { getStripe, isStripeConfigured } from "@/lib/stripe";
import { PLANS } from "@/lib/pricing";
import { STYLE_LABEL } from "@/lib/meals";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = orderInputSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      {
        error: "Invalid order",
        issues: parsed.error.flatten(),
      },
      { status: 422 },
    );
  }
  const input = parsed.data;

  const totals = computeOrderTotals(input);
  if (totals.totalCents <= 0) {
    return NextResponse.json({ error: "Empty order" }, { status: 400 });
  }

  const orderId = ulid();
  const pickupLabel = pickupLabelFromIso(input.pickup.slotIso);

  if (input.payment === "stripe") {
    if (!isStripeConfigured()) {
      return NextResponse.json(
        {
          error:
            "Online payments aren't set up yet. Pick 'pay on pickup' or check back soon.",
        },
        { status: 503 },
      );
    }

    const stripe = getStripe();
    const baseUrl =
      process.env.NEXT_PUBLIC_SITE_URL ??
      req.headers.get("origin") ??
      "http://localhost:3000";

    const plan = PLANS.find((p) => p.id === input.plan);
    const description = `${plan?.label} · ${plan?.meals} meals · ${STYLE_LABEL[input.style]} · pickup ${pickupLabel}`;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      customer_email: input.customer.email,
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            product_data: {
              name: "Good Eats — weekly order",
              description,
            },
            unit_amount: totals.totalCents,
          },
        },
      ],
      success_url: `${baseUrl}/order/success?id=${orderId}&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/order?cancelled=1`,
      metadata: {
        orderId,
        plan: input.plan,
        style: input.style,
        breakfast: String(input.breakfast),
        pickupSlot: input.pickup.slotIso,
        customerName: input.customer.name,
        customerPhone: input.customer.phone,
        notes: input.notes ?? "",
      },
    });

    return NextResponse.json({ orderId, checkoutUrl: session.url });
  }

  // pay_on_pickup — fire SMS + email immediately
  await Promise.allSettled([
    sendOwnerSms(
      ownerSmsBody({
        orderId,
        input,
        totalCents: totals.totalCents,
        pickupLabel,
      }),
    ),
    sendCustomerEmail({
      to: input.customer.email,
      ...customerEmailBody({
        orderId,
        input,
        totalCents: totals.totalCents,
        pickupLabel,
      }),
    }),
  ]);

  return NextResponse.json({
    orderId,
    successPath: `/order/success?id=${orderId}`,
  });
}
