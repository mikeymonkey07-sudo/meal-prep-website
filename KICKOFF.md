# Claude Code kickoff

Step-by-step to start building.

---

## 1. Install the design plugin

In Claude Code, run:

```
/plugin
```

Search for and install:

- **design** (from knowledge-work-plugins) — gives you `design-critique`, `design-handoff`, accessibility audits, UX writing.
- **figma** (from knowledge-work-plugins) — *optional*, only if you want to mock in Figma first.

The design plugin is the single biggest quality lever you have. Run `design-critique` after every meaningful UI change.

---

## 2. Move the legacy file aside

The existing `index.html` is from the prior attempt. Don't extend it. Move it out of the way before scaffolding:

```bash
mkdir -p _legacy
mv index.html _legacy/old-attempt.html
```

The `_legacy/` folder is for reference only — never imported, never deployed.

---

## 3. Scaffold Next.js (run inside Claude Code)

Tell Claude Code:

> Read CLAUDE.md, BRAND.md, and PROJECT_BRIEF.md. Then scaffold a Next.js 15 + TypeScript + Tailwind v4 + shadcn project at the repo root, **co-located** with the existing files (don't create a subfolder). Set up the file structure described in CLAUDE.md. Add the brand colors to `tailwind.config.ts` using the exact hex values from BRAND.md. Wire up Anton + Inter + Caveat fonts. Initialize shadcn and install: button, input, label, dialog, sonner, badge, separator, radio-group, select. Don't build any pages yet — I want to review the foundation first.

When that lands, commit it as `chore: scaffold next + tailwind + shadcn`.

---

## 4. Build in this order

Each step is one Claude Code session. Review and commit after each.

1. **Layout + design tokens** — `app/layout.tsx` with fonts, metadata, the warm-cream body, and a basic header/footer. Verify the warm-cream-not-white background reads correctly.
2. **Home hero + pillar trio + cutoff strip** — get the *visual feel* right before any other content. Run `design-critique` here.
3. **Plan tier cards** — these are the centerpiece. Tilted ribbons, towering numerals.
4. **This-week's-menu peek** — meal-plate component with style ring.
5. **`/menu` page** — full menu, tabbed by style. Real meal photos required (placeholder until owner supplies).
6. **`/order` builder** — react-hook-form + zod, running total, both payment paths.
7. **API routes** — `POST /api/orders`, `POST /api/stripe-webhook`. Twilio + Resend wired up.
8. **`/order/success` page**.
9. **End-to-end test** with Stripe test card on a deployed Vercel preview.

---

## 5. The first prompt to paste into Claude Code

Once the frontend-design plugin is installed and `_legacy/` is set up:

```
Read CLAUDE.md, BRAND.md, and PROJECT_BRIEF.md in full before doing anything else.

Then scaffold a Next.js 15 App Router project (TypeScript, React 19, Tailwind CSS v4) at this repo root, co-located with the existing markdown files. Initialize shadcn/ui with the components listed in PROJECT_BRIEF. Configure tailwind.config.ts with the exact brand palette from BRAND.md (no Tailwind defaults sneaking in for navy/orange/cream — use the literal hex values). Set up Google Fonts loaders for Anton (display), Inter (body), and Caveat (accent) in app/layout.tsx with proper next/font/google imports.

Once the project is scaffolded:
1. Move the 11 photos from /_photos-inbox/named/ into /public/meals/ (the filenames already match the slugs in content/meals/2026-W18.json).
2. Read content/meals/2026-W18.json — that's the live menu data. Don't generate placeholder meals; this is real.
3. Create a stub app/page.tsx that just renders the brand wordmark on the warm-cream background so I can verify fonts and colors before we build anything else.

Note on the photos: each has the meal name + macros + a "low-carb swap" label baked in via Typorama. They're great for v1 but eventually I want to ask dad for clean food-only shots so the website can render its own typography. For now, use them as-is in any spot that benefits from the bold-card look (hero, social proof, the home-page peek), and use the macros from the JSON when rendering text-only meal cards.

When done, run the frontend-design skill on the stub and report back what it flagged.
```

---

## 6. Photography — the single most important asset

The v1 site will live or die by the meal photos. Before launch:

- Get **5–10 meal hero shots** from dad — phone camera is fine if shot in daylight against a clean surface.
- Get **1 portrait of dad in the kitchen** for the about section.
- Get the **logo as a transparent PNG/SVG** (the circular badge from the flyer).

Drop these in `public/meals/` and `public/brand/`. Tell Claude Code about them by name in PROJECT_BRIEF.md once they exist.

If photos aren't ready yet, use clearly-marked placeholders (`public/meals/_placeholder/`) so it's obvious they need replacement and they don't accidentally ship.
