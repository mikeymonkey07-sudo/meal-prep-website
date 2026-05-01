# Good Eats — Project Brief

What we're building, what's in scope, what's not.

---

## Pages

### `/` — Home
- **Hero**: large meal photo, display headline pulled from flyer ("No cooking. No stress."), one primary CTA → "Order this week", one secondary → "See this week's menu".
- **The Pillar Trio** (Fresh / Made / Built): lifted from the flyer.
- **This Week's Peek**: 3–6 meals from the current weekly menu, each as a meal-plate card with style ring.
- **How It Works**: 3 steps — Pick style → Pick plan → Pick up Saturday. Use a non-generic layout (e.g. a vertical timeline, or a staggered grid — *not* three icon-cards in a row). **Pickup only — Good Eats does not deliver.**
- **Plan Tiers**: Starter / Core / Pro side-by-side. Big numerals. Tilted "Most Popular" ribbon on Core.
- **Cutoff Strip**: full-bleed orange band, "ORDER BEFORE THURSDAY 3PM TO LOCK IN DISCOUNTED PRICING."
- **About / Trust**: short paragraph about dad's kitchen, EST. 2017, real, owner-operated. One owner photo (when supplied).
- **Footer**: contact, IG handle (when supplied), repeat cutoff.

### `/menu` — This Week's Menu
- Tabbed by meal style: **Balanced · Fat Loss · Power**.
- Each meal: photo, name, short description, macros (kcal / P / C / F if available), tags (e.g. "Beef +$0.50", "Premium +$2").
- "Order Now" CTA pinned to bottom on mobile, sticky in sidebar on desktop.

### `/order` — Order Builder
The flow:
1. **Pick meal style** — Balanced / Fat Loss / Power.
2. **Pick plan** — Starter (7) / Core (10) / Pro (14).
3. **Add breakfast?** — 0 / 1 ($5.75) / 3 ($16.50) / 5 ($25 = $5 each).
4. **Individual meals** — optional, choose specific meals from this week's menu, $8.25–$9.25 each. Beef +$0.50, Premium +$2 surcharges auto-applied per item.
5. **Customer info** — name, phone, email.
6. **Pickup slot** — choose a pickup time from the available slots (pickup only — no delivery).
7. **Payment method** — **Pay online (Stripe Checkout)** or **Pay on pickup (cash / Cash App)**.
8. **Review & place order** — itemized summary, total, big confirm button.

Ordering should feel like a one-screen builder with collapsible sections rather than a multi-step wizard. The customer should always see the running total.

### `/order/success`
- Order number, summary of what they ordered, what to expect next, when their meals will be ready.
- "Add to Calendar" link for the pickup time.

### `/admin` (later — not v1)
- Simple list of incoming orders. Behind a single password env var. Defer until dad asks for it.

---

## Data model (in-memory / form payload, no DB v1)

```ts
type MealStyle = 'balanced' | 'fat_loss' | 'power';
type PlanTier  = 'starter' | 'core' | 'pro';      // 7 / 10 / 14 meals
type BreakfastTier = 0 | 1 | 3 | 5;
type PickupSlot = { slotIso: string };
type PaymentMethod = 'stripe' | 'pay_on_pickup';

type Order = {
  id: string;             // ULID, generated server-side
  createdAt: string;      // ISO
  customer: { name: string; phone: string; email: string };
  style: MealStyle;
  plan: PlanTier;
  breakfast: BreakfastTier;
  individualMeals: Array<{ slug: string; addons: ('beef'|'premium')[] }>;
  pickup: PickupSlot;
  payment: PaymentMethod;
  totals: { subtotal: number; addons: number; total: number };  // cents
};
```

---

## Pricing logic — `lib/pricing.ts`

Take the flyer prices as truth:
- **Plans** (price *per meal*, total = perMeal × meals):
  - Starter (7): default $8.50/meal, $7.50 with cutoff promo
  - Core (10): default $8/meal, $7 with cutoff promo
  - Pro (14): default $7.75/meal, $6.75 with cutoff promo
- **Breakfast**: 1 = $5.75, 3 = $16.50 ($5.50 each), 5 = $25 ($5.00 each)
- **Individual meals**: $9.25 default, $8.25 with cutoff promo
- **Add-ons per meal**: beef +$0.50, premium +$2.00

Cutoff promo applies if the order is placed **before Thursday 3pm America/Chicago** (confirm dad's timezone — defaulting to Central for now). Display the saved amount in the order summary.

All money handled in cents. Do not use floats for prices.

---

## Notification flow

```
order POST → validate (zod) → compute totals → branch on payment method:

  payment_method === 'stripe':
    → create Stripe Checkout Session with metadata.orderId
    → return { checkoutUrl }
    → on /api/stripe-webhook payment_intent.succeeded:
        → send SMS to dad (Twilio)
        → send confirmation email to customer (Resend)

  payment_method === 'pay_on_pickup':
    → send SMS to dad (Twilio) immediately
    → send confirmation email to customer (Resend) immediately
    → return { successPath: '/order/success?id=...' }
```

### SMS to dad — template

```
NEW ORDER #1042 — Maria Lopez
Plan: Core (10) Fat Loss
Breakfast: 3
Individual: 2 (beef, premium)
Pickup Sat 11:00 AM
PAY ON PICKUP — $87.50
Reply to confirm receipt.
```

Keep under 320 chars. One SMS = one segment costs less.

### Email to customer — template

Subject: "Your Good Eats order is in — see you Saturday"
Body: friendly confirmation, itemized list, pickup time/address, what to bring (cash if pay-on-pickup), reply-to set to dad's email.

---

## Environment variables

```
# .env.local (NOT committed)
RESEND_API_KEY=
RESEND_FROM_EMAIL=orders@goodeats.example
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_FROM_NUMBER=
TWILIO_DAD_NUMBER=
STRIPE_SECRET_KEY=                # use test key sk_test_... for now
STRIPE_PUBLIC_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ADMIN_PASSWORD=                   # for /admin later
ORDER_TIMEZONE=America/Chicago
ORDER_CUTOFF_DAY=thursday
ORDER_CUTOFF_HOUR=15
```

Provide a populated `.env.example` with these keys empty.

---

## Out of scope for v1

- User accounts / login
- Past order history for customers
- Loyalty / referrals
- Subscriptions (recurring weekly orders) — flag as "phase 2"
- Inventory / sold-out tracking
- Nutrition photo uploads (just text macros for now)

---

## Phase 2 / TODO

- **Multi-location orders.** Good Eats has two kitchens —
  **Brownsville** and **Harlingen**. Order builder needs a
  location picker (radio between the two), and the order API
  should route the owner SMS to that location's phone number
  (replace single `TWILIO_DAD_NUMBER` with
  `TWILIO_BROWNSVILLE_NUMBER` and `TWILIO_HARLINGEN_NUMBER`).
  Pickup label should also show the picked location's address.
  The customer SMS already covers the customer side.
- **Hi-res flyer export** for the landing page. Current source
  is ~1294×1998 and looks grainy at desktop widths; ask owner
  for a 2x or 3x export (or original Canva/Photoshop file) to
  re-crop and replace `public/flyer/good-eats-flyer.jpg`.
- **Breakfast meal picker.** Schema and order builder reserve
  breakfast slots, but the actual breakfast options menu hasn't
  been provided yet. Wire it the same way as WeekMealPicker once
  owner supplies the items + macros.
- **Owner portrait** for the About section (placeholder card is
  in place at `components/home/about.tsx`).
- **Real Instagram handle and phone numbers** in `SiteFooter`.

---

## Definition of done for v1

- Lighthouse Performance ≥ 90, Accessibility ≥ 95 on `/`, `/menu`, `/order`.
- Order flow tested end-to-end with: Stripe test card `4242 4242 4242 4242` and "pay on pickup" path.
- SMS arrives on a real test phone within 5 seconds of order placement.
- Email arrives in inbox (not spam) within 30 seconds.
- Mobile-first responsive — Test on iPhone SE (375px) and iPhone 15 Pro (393px).
- `design-critique` skill audit run on `/`, `/menu`, `/order` with no critical issues.
- README explains how to run locally and how to deploy to Vercel.
