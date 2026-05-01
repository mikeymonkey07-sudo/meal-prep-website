import { NextResponse } from "next/server";
import type Stripe from "stripe";
import { getStripe, isStripeConfigured } from "@/lib/stripe";
import { sendCustomerSms, sendOwnerSms } from "@/lib/twilio";
import { customerSmsBody, ownerSmsBody } from "@/lib/order-messages";
import { STYLE_LABEL } from "@/lib/meals";
import {
  mealStyleSchema,
  planTierSchema,
  breakfastTierSchema,
} from "@/lib/order-schema";

export const runtime = "nodejs";

export async function POST(req: Request) {
  if (!isStripeConfigured()) {
    return NextResponse.json(
      { error: "Stripe not configured" },
      { status: 503 },
    );
  }
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: "Webhook secret missing" },
      { status: 500 },
    );
  }

  const sig = req.headers.get("stripe-signature");
  if (!sig) {
    return NextResponse.json({ error: "No signature" }, { status: 400 });
  }

  const body = await req.text();
  const stripe = getStripe();

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, secret);
  } catch (err) {
    return NextResponse.json(
      { error: `Invalid signature: ${(err as Error).message}` },
      { status: 400 },
    );
  }

  if (
    event.type === "checkout.session.completed" ||
    event.type === "payment_intent.succeeded"
  ) {
    const session = event.data.object as
      | Stripe.Checkout.Session
      | Stripe.PaymentIntent;
    const md = (session.metadata ?? {}) as Record<string, string>;
    const orderId = md.orderId;
    if (!orderId) {
      return NextResponse.json({ received: true });
    }

    const customerEmail =
      (session as Stripe.Checkout.Session).customer_details?.email ??
      (session as Stripe.Checkout.Session).customer_email ??
      undefined;

    const planParse = planTierSchema.safeParse(md.plan);
    const styleParse = mealStyleSchema.safeParse(md.style);
    const breakfastParse = breakfastTierSchema.safeParse(Number(md.breakfast));
    if (!planParse.success || !styleParse.success || !breakfastParse.success) {
      console.warn("[stripe-webhook] bad metadata", md);
      return NextResponse.json({ received: true });
    }

    const totalCents =
      "amount_total" in session
        ? (session.amount_total ?? 0)
        : "amount" in session
          ? session.amount
          : 0;

    const input = {
      customer: {
        name: md.customerName ?? "Customer",
        phone: md.customerPhone ?? "",
        email: customerEmail ?? "",
      },
      style: styleParse.data,
      plan: planParse.data,
      breakfast: breakfastParse.data,
      weekMeals: [],
      breakfastMeals: [],
      payment: "stripe" as const,
      notes: md.notes ?? "",
    };

    await Promise.allSettled([
      sendOwnerSms(ownerSmsBody({ orderId, input, totalCents })),
      input.customer.phone
        ? sendCustomerSms(
            input.customer.phone,
            customerSmsBody({ orderId, input, totalCents }),
          )
        : Promise.resolve(),
    ]);

    console.log(
      `[stripe-webhook] order ${orderId} (${STYLE_LABEL[styleParse.data]}) confirmed`,
    );
  }

  return NextResponse.json({ received: true });
}
