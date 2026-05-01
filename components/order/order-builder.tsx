"use client";

import { useEffect, useMemo, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  BREAKFAST_TIERS,
  PLANS,
  formatUsd,
  type BreakfastTier,
  type PlanTier,
  type MealStyle,
} from "@/lib/pricing";
import {
  STYLE_LABEL,
  STYLE_RING_BG,
  type Meal,
} from "@/lib/meals";
import {
  orderInputSchema,
  type OrderInput,
} from "@/lib/order-schema";
import { computeOrderTotals } from "@/lib/order-totals";
import type { PickupSlotOption } from "@/lib/pickup-slots";
import { WeekMealPicker } from "./week-meal-picker";

const STYLE_OPTIONS: Array<{ id: MealStyle; pitch: string }> = [
  { id: "balanced", pitch: "Standard portions · grain, veggies, protein" },
  { id: "fat_loss", pitch: "Less rice, more meat, more veggies" },
  { id: "power", pitch: "More rice, more meat, more veggies" },
];

const BREAKFAST_OPTIONS: Array<{
  count: BreakfastTier;
  label: string;
  detail: string;
}> = [
  { count: 0, label: "None", detail: "Skip breakfast this week" },
  { count: 1, label: "1 breakfast", detail: "$5.75" },
  { count: 3, label: "3 breakfasts", detail: "$16.50 ($5.50 ea)" },
  { count: 5, label: "5 breakfasts", detail: "$25.00 ($5.00 ea)" },
];

export function OrderBuilder({
  initialPlan,
  initialStyle,
  pickupSlots,
  meals,
}: {
  initialPlan?: PlanTier;
  initialStyle?: MealStyle;
  pickupSlots: PickupSlotOption[];
  meals: Meal[];
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<OrderInput>({
    resolver: zodResolver(orderInputSchema),
    defaultValues: {
      customer: { name: "", phone: "", email: "" },
      style: initialStyle ?? "balanced",
      plan: initialPlan ?? "core",
      breakfast: 0,
      weekMeals: [],
      breakfastMeals: [],
      pickup: { slotIso: pickupSlots[0]?.slotIso ?? "" },
      payment: "stripe",
      notes: "",
    },
    mode: "onTouched",
  });

  const values = form.watch();
  const totals = useMemo(() => {
    try {
      return computeOrderTotals(values);
    } catch {
      return null;
    }
  }, [values]);

  const planMealCount = useMemo(
    () => PLANS.find((p) => p.id === values.plan)?.meals ?? 0,
    [values.plan],
  );

  // Reset weekMeals when style changes or plan target shrinks below current count.
  const lastStyleRef = useRef(values.style);
  const lastPlanRef = useRef(values.plan);
  useEffect(() => {
    if (lastStyleRef.current !== values.style) {
      lastStyleRef.current = values.style;
      form.setValue("weekMeals", [], { shouldValidate: false });
      return;
    }
    if (lastPlanRef.current !== values.plan) {
      lastPlanRef.current = values.plan;
      const current = form.getValues("weekMeals");
      if (current.length > planMealCount) {
        form.setValue("weekMeals", current.slice(0, planMealCount), {
          shouldValidate: false,
        });
      }
    }
  }, [values.style, values.plan, planMealCount, form]);

  async function onSubmit(input: OrderInput) {
    setSubmitting(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error ?? "Something went wrong. Try again?");
        setSubmitting(false);
        return;
      }
      if (data.checkoutUrl) {
        window.location.assign(data.checkoutUrl);
        return;
      }
      if (data.successPath) {
        startTransition(() => {
          router.push(data.successPath);
        });
        return;
      }
      toast.error("Unexpected response. Try again.");
      setSubmitting(false);
    } catch {
      toast.error("Network error. Try again.");
      setSubmitting(false);
    }
  }

  const isBusy = submitting || pending;

  return (
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-12 px-6 sm:px-10 lg:px-16 pt-12 sm:pt-16 pb-32 sm:pb-24"
    >
      <div className="lg:col-span-8 space-y-14 sm:space-y-16">
        <Section eyebrow="Step 01" title="Pick your style">
          <fieldset className="grid sm:grid-cols-3 gap-3 sm:gap-4">
            <legend className="sr-only">Meal style</legend>
            {STYLE_OPTIONS.map(({ id, pitch }) => (
              <RadioCard
                key={id}
                name="style"
                value={id}
                checked={values.style === id}
                onChange={() =>
                  form.setValue("style", id, { shouldDirty: true })
                }
                title={STYLE_LABEL[id]}
                detail={pitch}
                accent={
                  <span
                    aria-hidden
                    className={`block h-3 w-3 rounded-full ${STYLE_RING_BG[id]}`}
                  />
                }
              />
            ))}
          </fieldset>
        </Section>

        <Section eyebrow="Step 02" title="Pick your week plan">
          <fieldset className="grid sm:grid-cols-3 gap-3 sm:gap-4">
            <legend className="sr-only">Plan tier</legend>
            {PLANS.map((p) => (
              <RadioCard
                key={p.id}
                name="plan"
                value={p.id}
                checked={values.plan === p.id}
                onChange={() =>
                  form.setValue("plan", p.id, { shouldDirty: true })
                }
                title={`${p.label} · ${p.meals} meals`}
                detail={`${formatUsd(p.perMealCents.promo)}–${formatUsd(p.perMealCents.default)} / meal`}
                badge={
                  p.badge === "most_popular"
                    ? "Most Popular"
                    : p.badge === "best_value"
                      ? "Best Value"
                      : undefined
                }
              />
            ))}
          </fieldset>
        </Section>

        <Section
          eyebrow="Step 03"
          title={`Pick your ${planMealCount} meals`}
          subtitle="Use + and − to set how many of each you want this week. Add beef or premium toppings on the meals that allow it."
        >
          {form.formState.errors.weekMeals?.message ? (
            <p className="mb-4 font-sans text-sm text-orange">
              {form.formState.errors.weekMeals.message as string}
            </p>
          ) : null}
          <WeekMealPicker
            meals={meals}
            style={values.style}
            target={planMealCount}
            picks={values.weekMeals}
            onChange={(next) =>
              form.setValue("weekMeals", next, {
                shouldDirty: true,
                shouldValidate: true,
              })
            }
          />
        </Section>

        <Section
          eyebrow="Step 04"
          title="Add breakfast?"
          subtitle="Optional · breakfast bowls priced per quantity"
        >
          <fieldset className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            <legend className="sr-only">Breakfast quantity</legend>
            {BREAKFAST_OPTIONS.map(({ count, label, detail }) => (
              <RadioCard
                key={count}
                name="breakfast"
                value={String(count)}
                checked={values.breakfast === count}
                onChange={() =>
                  form.setValue("breakfast", count, { shouldDirty: true })
                }
                title={label}
                detail={detail}
                compact
              />
            ))}
          </fieldset>

          {values.breakfast > 0 ? (
            <div className="mt-5 bg-warm-white border-2 border-dashed border-navy/30 px-5 sm:px-6 py-4 sm:py-5">
              <p className="font-display tracking-tight uppercase text-navy text-base sm:text-lg leading-none">
                Breakfast picker · coming soon
              </p>
              <p className="mt-2 font-sans text-sm sm:text-base text-navy/70 leading-relaxed">
                {values.breakfast} breakfast slot
                {values.breakfast === 1 ? "" : "s"} reserved on this order. The
                breakfast menu drops Friday morning · we&apos;ll text you to
                lock in your picks before pickup.
              </p>
            </div>
          ) : null}
        </Section>

        <Section eyebrow="Step 05" title="Your info">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field
              label="Full name"
              error={form.formState.errors.customer?.name?.message}
            >
              <input
                type="text"
                autoComplete="name"
                {...form.register("customer.name")}
                className={inputCls}
              />
            </Field>
            <Field
              label="Phone"
              error={form.formState.errors.customer?.phone?.message}
            >
              <input
                type="tel"
                autoComplete="tel"
                {...form.register("customer.phone")}
                className={inputCls}
              />
            </Field>
            <Field
              label="Email"
              error={form.formState.errors.customer?.email?.message}
              className="sm:col-span-2"
            >
              <input
                type="email"
                autoComplete="email"
                {...form.register("customer.email")}
                className={inputCls}
              />
            </Field>
          </div>
        </Section>

        <Section
          eyebrow="Step 06"
          title="Pick a pickup time"
          subtitle="Saturday morning at the kitchen · we text you when your bag is ready"
        >
          <fieldset className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            <legend className="sr-only">Pickup time</legend>
            {pickupSlots.map((slot) => (
              <RadioCard
                key={slot.slotIso}
                name="pickup"
                value={slot.slotIso}
                checked={values.pickup.slotIso === slot.slotIso}
                onChange={() =>
                  form.setValue(
                    "pickup",
                    { slotIso: slot.slotIso },
                    { shouldDirty: true },
                  )
                }
                title={slot.timeLabel}
                detail={slot.dayLabel}
                compact
              />
            ))}
          </fieldset>
        </Section>

        <Section eyebrow="Step 07" title="How are you paying?">
          <fieldset className="grid sm:grid-cols-2 gap-3 sm:gap-4">
            <legend className="sr-only">Payment method</legend>
            <RadioCard
              name="payment"
              value="stripe"
              checked={values.payment === "stripe"}
              onChange={() =>
                form.setValue("payment", "stripe", { shouldDirty: true })
              }
              title="Pay online (card)"
              detail="Stripe Checkout · charged when you confirm"
            />
            <RadioCard
              name="payment"
              value="pay_on_pickup"
              checked={values.payment === "pay_on_pickup"}
              onChange={() =>
                form.setValue("payment", "pay_on_pickup", { shouldDirty: true })
              }
              title="Pay on pickup"
              detail="Cash or Cash App at the kitchen"
            />
          </fieldset>
        </Section>

        <Section
          eyebrow="Step 08"
          title="Notes (optional)"
          subtitle="Allergies, special requests, anything we should know"
        >
          <textarea
            {...form.register("notes")}
            rows={3}
            className={`${inputCls} min-h-[6rem] resize-y`}
            placeholder="Optional notes for the kitchen"
          />
        </Section>
      </div>

      <aside className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start lg:max-h-[calc(100vh-7rem)] lg:overflow-auto">
        <SummaryPanel
          values={values}
          totalsCents={totals?.totalCents ?? 0}
          subtotalCents={totals?.subtotalCents ?? 0}
          addonsCents={totals?.addonsCents ?? 0}
          cutoffActive={!!totals?.cutoffActive}
        />
        <button
          type="submit"
          disabled={isBusy || !form.formState.isValid}
          className="mt-6 w-full inline-flex items-center justify-center gap-3 bg-orange text-warm-white font-display tracking-tight uppercase text-base sm:text-lg px-7 py-4 leading-none shadow-[6px_6px_0_0_var(--color-navy)] hover:shadow-[3px_3px_0_0_var(--color-navy)] hover:translate-x-[3px] hover:translate-y-[3px] transition-all disabled:opacity-60 disabled:pointer-events-none"
        >
          {isBusy ? (
            <>
              <Loader2 aria-hidden className="h-5 w-5 animate-spin" />
              Placing order
            </>
          ) : (
            <>
              {values.payment === "stripe"
                ? "Place order · pay online"
                : "Place order · pay on pickup"}
              <ArrowRight aria-hidden className="h-5 w-5" strokeWidth={2.5} />
            </>
          )}
        </button>
        <p className="mt-3 font-sans text-[11px] tracking-[0.24em] uppercase text-navy/55 text-center">
          {values.payment === "stripe"
            ? "We use Stripe Checkout · we never see your card"
            : "Confirmation goes out as soon as you submit"}
        </p>
      </aside>
    </form>
  );
}

const inputCls =
  "w-full bg-warm-white border-2 border-navy/30 text-navy font-sans text-base px-4 py-3 leading-none focus:outline-none focus:border-orange transition-colors";

function Section({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-t-2 border-navy pt-8">
      <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.32em] uppercase text-navy/55">
        {eyebrow}
      </p>
      <h3 className="font-display tracking-tight uppercase text-navy text-3xl sm:text-4xl mt-2">
        {title}
      </h3>
      {subtitle ? (
        <p className="mt-2 font-sans text-sm sm:text-base text-navy/65">
          {subtitle}
        </p>
      ) : null}
      <div className="mt-6 sm:mt-8">{children}</div>
    </section>
  );
}

function Field({
  label,
  error,
  children,
  className = "",
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <label className={`block ${className}`}>
      <span className="block font-sans text-[10px] tracking-[0.32em] uppercase text-navy/65 mb-2">
        {label}
      </span>
      {children}
      {error ? (
        <span className="block mt-1 font-sans text-xs text-orange">
          {error}
        </span>
      ) : null}
    </label>
  );
}

function RadioCard({
  name,
  value,
  checked,
  onChange,
  title,
  detail,
  badge,
  accent,
  compact = false,
}: {
  name: string;
  value: string;
  checked: boolean;
  onChange: () => void;
  title: string;
  detail?: string;
  badge?: string;
  accent?: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <label
      className={[
        "relative block cursor-pointer transition-all",
        "border-2",
        checked
          ? "border-navy bg-warm-white shadow-[6px_6px_0_0_var(--color-navy)]"
          : "border-navy/20 bg-warm-white/60 hover:border-navy/60",
        compact ? "px-4 py-3" : "px-5 py-5",
      ].join(" ")}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="sr-only"
      />
      <div className="flex items-start gap-3">
        {accent ? <span className="mt-1.5">{accent}</span> : null}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-3">
            <span
              className={[
                "font-display tracking-tight uppercase text-navy",
                compact ? "text-base" : "text-lg",
              ].join(" ")}
            >
              {title}
            </span>
            {checked ? (
              <CheckCircle2
                aria-hidden
                className="h-5 w-5 text-orange shrink-0"
                strokeWidth={2.5}
              />
            ) : null}
          </div>
          {detail ? (
            <p
              className={[
                "font-sans text-navy/65",
                compact ? "text-xs mt-1" : "text-sm mt-1.5",
              ].join(" ")}
            >
              {detail}
            </p>
          ) : null}
        </div>
      </div>
      {badge ? (
        <span
          aria-hidden
          className="absolute -top-2 right-3 bg-orange text-warm-white font-display tracking-tight uppercase text-[10px] px-2 py-1 leading-none rotate-[4deg] shadow-[2px_2px_0_0_var(--color-navy)]"
        >
          {badge}
        </span>
      ) : null}
    </label>
  );
}

function SummaryPanel({
  values,
  totalsCents,
  subtotalCents,
  addonsCents,
  cutoffActive,
}: {
  values: OrderInput;
  totalsCents: number;
  subtotalCents: number;
  addonsCents: number;
  cutoffActive: boolean;
}) {
  const plan = PLANS.find((p) => p.id === values.plan);
  const breakfastDef =
    values.breakfast === 0
      ? null
      : BREAKFAST_TIERS[values.breakfast as Exclude<BreakfastTier, 0>];

  return (
    <div className="bg-navy text-warm-white p-6 sm:p-8 shadow-[6px_6px_0_0_var(--color-orange)]">
      <p className="font-sans text-[11px] tracking-[0.32em] uppercase text-warm-white/60">
        Your order
      </p>
      <p className="mt-2 font-display tracking-tight uppercase text-3xl sm:text-4xl leading-[0.9]">
        {plan?.label} · {plan?.meals} meals
        <br />
        <span className="text-gold">{STYLE_LABEL[values.style]}</span>
      </p>

      <dl className="mt-6 space-y-3 font-sans text-sm">
        <Row label="Plan" value={plan ? `${plan.meals} meals` : "—"} />
        <Row
          label="Per meal"
          value={
            plan
              ? formatUsd(
                  cutoffActive
                    ? plan.perMealCents.promo
                    : plan.perMealCents.default,
                )
              : "—"
          }
        />
        {breakfastDef ? (
          <Row
            label={`Breakfast (${breakfastDef.count})`}
            value={formatUsd(breakfastDef.totalCents)}
          />
        ) : null}
        {values.weekMeals.length > 0 ? (
          <Row
            label={`Meals picked`}
            value={`${values.weekMeals.length} / ${plan?.meals ?? 0}`}
          />
        ) : null}
        <div className="border-t border-warm-white/15 pt-3 space-y-2">
          <Row label="Subtotal" value={formatUsd(subtotalCents)} subdued />
          {addonsCents > 0 ? (
            <Row label="Add-ons" value={formatUsd(addonsCents)} subdued />
          ) : null}
        </div>
      </dl>

      <div className="mt-5 border-t-2 border-warm-white/30 pt-5 flex items-end justify-between">
        <span className="font-sans text-[10px] tracking-[0.32em] uppercase text-warm-white/60">
          Total
        </span>
        <span className="font-display tracking-tight text-4xl sm:text-5xl">
          {formatUsd(totalsCents)}
        </span>
      </div>

      <p className="mt-4 font-sans text-xs text-warm-white/65 leading-relaxed">
        {cutoffActive
          ? "Cutoff promo locked in. Orders placed after Thursday 3pm CT roll to next week's pricing."
          : "Cutoff has passed for this week. Default pricing applies."}
      </p>
    </div>
  );
}

function Row({
  label,
  value,
  subdued = false,
}: {
  label: string;
  value: string;
  subdued?: boolean;
}) {
  return (
    <div className={`flex items-center justify-between ${subdued ? "text-warm-white/70" : ""}`}>
      <dt>{label}</dt>
      <dd className="font-display tracking-tight">{value}</dd>
    </div>
  );
}
