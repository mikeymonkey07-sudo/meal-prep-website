import { CutoffStrip } from "@/components/brand/cutoff-strip";
import { OrderBuilder } from "@/components/order/order-builder";
import { currentWeek } from "@/lib/meals";
import { upcomingPickupSlots } from "@/lib/pickup-slots";
import type { MealStyle, PlanTier } from "@/lib/pricing";

export const metadata = {
  title: "Order This Week · Good Eats",
  description:
    "Pick a style, pick a plan, pick up Saturday. Pay online or pay on pickup.",
};

const STYLES: MealStyle[] = ["balanced", "fat_loss", "power"];
const PLAN_IDS: PlanTier[] = ["starter", "core", "pro"];

export default async function OrderPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const planParam = typeof sp.plan === "string" ? sp.plan : undefined;
  const styleParam = typeof sp.style === "string" ? sp.style : undefined;
  const initialPlan = PLAN_IDS.includes(planParam as PlanTier)
    ? (planParam as PlanTier)
    : undefined;
  const initialStyle = STYLES.includes(styleParam as MealStyle)
    ? (styleParam as MealStyle)
    : undefined;

  const slots = upcomingPickupSlots();

  return (
    <>
      <section className="bg-bg">
        <div className="px-6 sm:px-10 lg:px-16 pt-12 sm:pt-16 lg:pt-20 pb-10 sm:pb-12 grid lg:grid-cols-12 gap-y-6 items-end">
          <div className="lg:col-span-9">
            <p className="font-sans text-[11px] sm:text-xs tracking-[0.34em] uppercase text-navy/65 mb-4">
              Order this week
            </p>
            <h1 className="font-display tracking-tight uppercase text-navy leading-[0.85] text-5xl sm:text-6xl lg:text-7xl xl:text-8xl">
              Build your week.
            </h1>
          </div>
          <p className="lg:col-span-3 font-sans text-base leading-relaxed text-navy/75 max-w-md lg:justify-self-end">
            Total updates as you go. Pickup is Saturday morning at the kitchen.
          </p>
        </div>
      </section>

      <CutoffStrip variant="compact" />

      <OrderBuilder
        initialPlan={initialPlan}
        initialStyle={initialStyle}
        pickupSlots={slots}
        meals={currentWeek.meals}
      />
    </>
  );
}
