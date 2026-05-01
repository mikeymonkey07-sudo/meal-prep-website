# Good Eats — Brand System

The brand exists. The flyer below is the source of truth — translate it, don't reinvent it.

---

## The flyer (current source-of-truth marketing piece)

Bold, vertical, optimized for phone screens. Heavy contrast. Lots of color, but a tight palette. Three sections that map directly to the order flow:

1. **Pick your meal style** — Balanced (blue) / Fat Loss (green) / Power (orange). Each has a circular plated photo with a colored ring matching the style's accent.
2. **Choose your week plan** — Starter (7 meals, $7.50–$8.50/meal) / Core (10 meals, $7–$8/meal, "MOST POPULAR") / Pro (14 meals, $6.75–$7.75/meal, "BEST VALUE").
3. **Add breakfast & extras** — Breakfast tiered pricing (1 = $5.75, 3 = $16.50/$5.50ea, 5 = $5ea). Individual meals $8.25–$9.25. Beef +$0.50, Premium +$2.

Tagline at top: **"HEALTHY MEALS — NO COOKING. NO STRESS. Eat Right. Feel Amazing!"**
Three pillars under the tagline: **FRESH** (Never Frozen) · **MADE** (Weekly) · **BUILT** (For Your Goals)
Cutoff banner at the bottom: **"ORDER BEFORE THURSDAY 3PM TO LOCK IN DISCOUNTED PRICING!"**
Logo (circular badge asset, when supplied): "good eats." in lowercase script-meets-bold, "EST. 2017", "HEALTHY MEAL PREPS" around the rim, with a small fork/spoon mark.

**Typeset wordmark on the site** (header, footer, hero brand blocks): rendered in Anton as **"Good Eats."** in Title Case — lowercase reads too soft at large sizes; Title Case keeps the wordmark legible and feels deliberate. The round-badge asset itself stays lowercase as designed.

---

## Palette

Sampled directly from the flyer pixels. Use these *exact* hex values — don't let Tailwind defaults sneak in.

```ts
// Brand
navy:        '#00122A'   // Primary headlines, dark surfaces (flyer top band)
navy-deep:   '#000A1E'   // Footer, sticky bars
navy-mid:    '#001A40'   // Hover states on navy

orange:      '#FC6606'   // Primary CTA, "Power" surfaces (saturated vivid)
orange-lite: '#F07E12'   // Logo ring, hover, secondary accent

gold:        '#FCC024'   // Cutoff strip, "BEST VALUE" badge (flyer bottom band)

// Meal style accents
blue:        '#064ED8'   // Balanced — deep royal cobalt (NOT sky blue)
green:       '#4E9018'   // Fat Loss — olive/lime (NOT emerald)
power:       '#FC6606'   // Power (= orange — same color, different meaning)

// Plan tier accents (used on Plan Card top stripes)
plan-starter: '#1860E4'  // Starter — bright royal
plan-core:    '#FC3000'  // Core "Most Popular" — red-orange
plan-pro:     '#0C78FC'  // Pro "Best Value" — cobalt

// Surfaces
warm-white:  '#FFFDF9'   // Cards on dark
bg:          '#FCFCFC'   // Default page background (matches flyer)
border:      '#E2DBD0'   // Soft dividers

// Text
ink:         '#00122A'   // = navy. Body text.
muted:       '#6B7280'   // Secondary copy
```

**Don't introduce new colors without updating this file.** No purple, no teal, no slate-500. The brand is navy + orange + gold, full stop.

### Color usage rules

- **Backgrounds**: page bg is `#FCFCFC` (matches flyer). Never gray, never warm cream — flyer reads stark and confident, not editorial.
- **CTAs**: orange (`#FC6606`) on bg, navy on bg for secondary, navy outline for tertiary.
- **Cutoff strip**: gold (`#FCC024`) full-bleed band — flyer's bottom strip is the visual signature, not orange.
- **Section variety**: alternate bg → navy → bg → bg-with-photo. Never two navy sections in a row.
- **Meal-style accents** are *only* used to identify Balanced / Fat Loss / Power — never as decoration.
- **Plan tier accents** (`plan-starter` / `plan-core` / `plan-pro`) are *only* used on Plan Card stripes/ribbons — never elsewhere.

---

## Typography

The flyer uses bold display type and a clean sans for body. Translate as:

```ts
// Display — for hero, plan-tier numbers, big section labels
display: 'Anton'              // Free, Google Fonts. Tall, condensed, athletic.
                              // Alternative if Anton feels too rigid: 'Bebas Neue' or 'Archivo Black'.

// Body / UI — for paragraphs, buttons, inputs, labels
body:    'Inter'              // Free, Google Fonts. Reliable, clean.

// Accent script — for the "feel amazing" tagline only, sparingly
accent:  'Caveat'             // Free, Google Fonts. Hand-script.
                              // Use ONCE on the home page, in the tagline. Not as a header style.
```

### Type rules

- **Display sizes** (mobile → desktop):
  - Hero: `text-6xl` → `text-9xl` (be unafraid of huge type — the flyer is)
  - Section: `text-4xl` → `text-6xl`
  - Card: `text-2xl` → `text-3xl`
- **Body**: `text-base` (16px) default, `text-lg` for primary marketing paragraphs.
- **Tracking**: display type gets `tracking-tight`. ALL CAPS labels get `tracking-widest`.
- **Casing**: section eyebrow labels are ALL CAPS like the flyer ("PICK YOUR MEAL STYLE"). Headlines are sentence case. Don't ALL CAPS body text.
- **Numerals in plan tiers** ("10 MEALS") should be MASSIVE. The number is the visual.

---

## Voice

The owner is a real person running a real kitchen. The voice is direct, fitness-adjacent, no corporate softness.

**Yes**: "No cooking. No stress." · "Built for your goals." · "Order before Thursday 3pm." · "Beef +$0.50."
**No**: "We craft each meal with care to nourish your unique journey." · "Fuel your potential with our curated selections." · em-dashes for drama.

Numbers are concrete. Cutoff times are specific. Prices are visible, never hidden behind a CTA.

---

## Components — distinctive moves

To avoid generic-template feel, build these *specific* components and use them more than once:

1. **The Plan Card** — large card with the plan name in display orange, a TOWERING numeral for meal count, dollar range underneath, then a single descriptor ("Best for trying us out"). The "Most Popular" / "Best Value" badge is a tilted ribbon, not a centered chip.
2. **The Cutoff Strip** — a thin orange band that runs full-bleed somewhere on the home page and at the top of the order flow, mirroring the flyer's bottom strip. Always reads "ORDER BEFORE THURSDAY 3PM" with a clock icon.
3. **The Meal Plate** — circular crop of a real meal photo with a colored ring matching its meal style. Used in style pickers and the menu grid.
4. **The Pillar Trio** — Fresh / Made / Built. Three short stats with icons, side by side. Lifted directly from the flyer header, used once on the home page.

Avoid the standard "three icon-cards in a row." If you need three things side by side, find a more interesting treatment: stagger them, vary their sizes, run them on a colored background.

---

## Visual references — study these before designing

- **Trifecta Nutrition** (`trifectanutrition.com`) — primary reference. Athletic, bold, high-contrast meal-prep brand.
- **Factor** (`factor75.com`) — strong plan-comparison and meal-card treatment.
- **Magic Spoon** (`magicspoon.com`) — bold display type, playful product photography, restraint with color.
- **Sweetgreen** (`sweetgreen.com`) — warm food photography, generous whitespace.
- **Liquid Death** (`liquiddeath.com`) — for boldness lessons; not the aesthetic, but the *attitude* of the typography.

When generating layouts, don't say "modern, clean, minimalist." Say "Trifecta crossed with Factor's plan tiers." Specificity is the antidote to slop.

---

## Don'ts

- No food emojis (🍱 🥗 🥩) anywhere. Use real photos or icons.
- No gradient backgrounds. Solid colors only.
- No glassmorphism / frosted blur (the existing index.html uses backdrop-filter blur on the order bar — fine for that one element, nowhere else).
- No carousels for the menu. Show all the meals at once, the customer is here to scan.
- No video hero loops. Real photos do the work.
