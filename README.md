# Good Eats

Production website for Good Eats, a one-kitchen healthy meal-prep
business (est. 2017). Pickup-only · weekly menu · order online or
pay on pickup.

Stack: Next.js 16 · TypeScript · Tailwind v4 · shadcn/ui · Motion ·
react-hook-form + zod · Stripe · Twilio · Resend · Vercel.

## Run locally

```bash
npm install
cp .env.example .env.local   # fill in keys you need
npm run dev
```

Site comes up on `http://localhost:3000` (or the next free port).

You can browse `/`, `/menu`, and `/order` without any env keys —
the order builder will show a friendly error if you try to submit
an online-pay order without `STRIPE_SECRET_KEY`. "Pay on pickup"
orders post and try to send SMS + email; missing env keys log a
warning and skip the side effect (the order still records).

## Build + start production

```bash
npm run build
npm run start
```

## Environment

Copy `.env.example` → `.env.local` and fill in:

- **Stripe** — `STRIPE_SECRET_KEY` (`sk_test_...` for dev),
  `STRIPE_PUBLIC_KEY`, `STRIPE_WEBHOOK_SECRET`.
- **Twilio** — `TWILIO_ACCOUNT_SID`, `TWILIO_AUTH_TOKEN`,
  `TWILIO_FROM_NUMBER`, `TWILIO_DAD_NUMBER` (the owner's number).
- **Resend** — `RESEND_API_KEY`, `RESEND_FROM_EMAIL`.
- **Site** — `NEXT_PUBLIC_SITE_URL` (used for Stripe success/cancel
  URLs).
- **Cutoff** — `ORDER_TIMEZONE` (default `America/Chicago`),
  `ORDER_CUTOFF_DAY` (`thursday`), `ORDER_CUTOFF_HOUR` (`15`).

`.env*` files are gitignored.

## Routes

- `/` — Home: hero, pillar trio, this-week peek, how-it-works,
  plan tiers, about.
- `/menu` — Full weekly menu, filterable by Balanced / Fat Loss /
  Power.
- `/order` — Order builder. Reads `?plan=core&style=balanced` to
  pre-select.
- `/order/success` — Confirmation. Linked from the API route or
  Stripe success URL.
- `/api/orders` (POST) — Validates with zod, computes totals,
  creates a Stripe Checkout session OR sends SMS + email
  immediately for pay-on-pickup orders.
- `/api/stripe-webhook` (POST) — Verifies signature, fires SMS +
  email on `checkout.session.completed` /
  `payment_intent.succeeded`.

## Deploy to Vercel

1. Push the repo to GitHub.
2. In Vercel, **Import Project** → pick the repo.
3. Framework: Next.js (auto-detected).
4. Add the environment variables from `.env.example` in the Vercel
   dashboard (Settings → Environment Variables) for **Production**
   and **Preview**.
5. After the first deploy, copy the deployment URL into Stripe's
   webhook config (Stripe Dashboard → Developers → Webhooks → Add
   endpoint → `https://<your-domain>/api/stripe-webhook`,
   subscribe to `checkout.session.completed`). Save the signing
   secret as `STRIPE_WEBHOOK_SECRET` in Vercel.
6. Verify locally with the Stripe CLI:
   ```bash
   stripe listen --forward-to localhost:3000/api/stripe-webhook
   ```
   then place a test order with card `4242 4242 4242 4242`.

## Source-of-truth docs

- `BRAND.md` — palette, type, voice, distinctive components,
  references.
- `PROJECT_BRIEF.md` — page list, data model, pricing, notification
  templates, definition of done.
- `CLAUDE.md` — context for AI pair-programming sessions.
- `KICKOFF.md` — original step-by-step build plan.
