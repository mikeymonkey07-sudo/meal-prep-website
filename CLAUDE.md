# Good Eats — Project Context for Claude Code

You are helping build the website for **Good Eats**, a healthy meal-prep business owned by the user's father. This file is read every session — keep it short, current, and decision-oriented.

---

## What this is

A production website for Good Eats meal preps. It must:

1. Showcase the brand (not look generic).
2. Display the **weekly menu** that rotates each week.
3. Take **online orders** (meal style + plan tier + add-ons + scheduled pickup time). **Pickup only — Good Eats does not deliver.**
4. **Notify the owner via SMS** the moment an order is placed.
5. **Email the customer** an order confirmation.
6. Support **both online payment (Stripe)** *and* **pay-on-pickup (cash / Cash App)**, customer's choice.

The customer is also acting as the developer's first portfolio piece for a freelance web-design practice. Quality bar is high.

---

## Decisions already made (don't re-litigate)

| Area | Decision |
|---|---|
| Framework | **Next.js 15 App Router**, TypeScript, React 19 |
| Styling | **Tailwind CSS v4** + **shadcn/ui** components |
| Forms | **react-hook-form** + **zod** validation |
| Email | **Resend** (free tier — 3,000/mo) |
| SMS | **Twilio** (free trial credit covers months of orders) |
| Payments | **Stripe Checkout** (Test Mode initially — no money in flight until dad approves going live) |
| Hosting | **Vercel** (free tier) |
| Database | None to start — orders go straight to email + SMS + Stripe. Add Postgres (Supabase) only when admin dashboard becomes necessary. |
| Image strategy | Use real meal photos from the owner. **Do not use AI-generated food imagery.** Stock food imagery only as a temporary placeholder, clearly marked. |
| Animation | **Framer Motion**, used sparingly — fade/slide on scroll only, no flashy hero animations. |
| Visual reference | **Trifecta-style** — bold, athletic, high-contrast. NOT minimalist editorial. |

---

## Quality bar: avoid AI-generated-looking output

Before you ship any UI change, check it against this list. If three or more apply, the design is slop and needs rework:

- [ ] Hero is full-width photo + centered headline + 2 buttons (the default "AI hero")
- [ ] Three identical feature cards with rounded corners and Lucide icons
- [ ] Default Tailwind purple/indigo/violet appears anywhere
- [ ] Same vertical rhythm in every section (everything py-20)
- [ ] Only one font family used across the whole site
- [ ] Generic copy: "Healthy meals delivered to your door", "Eat better, feel better", etc.
- [ ] Lorem ipsum or placeholder text shipped to git
- [ ] No real meal photography (or AI-generated food photos)
- [ ] All buttons the same shape/size, all cards the same width
- [ ] No section breaks the grid — everything is a centered max-w-6xl

**Antidotes**: asymmetric layouts, oversized typography, real photographs taking up real space, off-grid section breaks (e.g. one full-bleed photo section between content sections), one section with a distinctly different background treatment.

After every meaningful UI change, run the **frontend-design** skill (from the `frontend-design` plugin) and address its feedback before moving on.

---

## File structure (target)

```
app/
  layout.tsx              # Root layout, fonts, metadata
  page.tsx                # Home: hero, this-week's-menu peek, how-it-works, order CTA
  menu/page.tsx           # Full weekly menu by meal style
  order/page.tsx          # Order builder: style → plan → add-ons → checkout
  order/success/page.tsx  # Confirmation page
  api/
    orders/route.ts       # POST: validate, create Stripe session OR mark pay-on-pickup, send SMS to dad, send confirmation email
    stripe-webhook/route.ts  # On payment_intent.succeeded → fire SMS + email
components/
  ui/                     # shadcn components (button, dialog, input, etc.)
  brand/                  # Logo, hero, section dividers, custom brand pieces
  order/                  # MealStylePicker, PlanPicker, BreakfastAddon, OrderSummary
content/
  meals/2026-W18.json     # This week's meals (Balanced/FatLoss/Power × 7 entries each)
  config.ts               # Pricing tiers, cutoff, business hours
lib/
  stripe.ts
  twilio.ts
  resend.ts
  pricing.ts              # Plan math, breakfast tiering, beef/premium upcharges
public/
  meals/                  # Real photos of dad's meals
  brand/                  # Logo, badge, marks
BRAND.md
PROJECT_BRIEF.md
```

---

## How to behave in this repo

- **Don't** create new top-level docs without asking. Add to BRAND.md / PROJECT_BRIEF.md instead.
- **Don't** install a UI library that competes with shadcn (no Chakra, MUI, daisyUI, etc.).
- **Don't** commit `.env.local`. Use `.env.example` for keys, populated with empty values.
- **Do** prefer real product copy over generic marketing language. If you need a tagline, pull from the flyer ("No cooking. No stress. Eat right. Feel amazing.") rather than inventing one.
- **Do** keep components in single files unless they cross 300 lines.
- **Do** test the order flow end-to-end (form → Stripe test card → webhook → SMS to a test number → email to a test address) before declaring "done."
- When in doubt about scope, read PROJECT_BRIEF.md.
- When in doubt about look-and-feel, read BRAND.md.

---

## Legacy

There's a 1,368-line single-file `index.html` from an earlier attempt. It's a useful reference for the brand palette / fonts the owner liked, but **don't extend it**. Start the Next.js project clean and migrate the good ideas.
