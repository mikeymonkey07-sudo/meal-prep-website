import { CutoffStrip } from "@/components/brand/cutoff-strip";
import { About } from "@/components/home/about";
import { BreakfastTiers } from "@/components/home/breakfast-tiers";
import { Hero } from "@/components/home/hero";
import { HeroPillarStrip } from "@/components/home/hero-pillar-strip";
import { MealStyles } from "@/components/home/meal-styles";
import { PlanTiers } from "@/components/home/plan-tiers";
import { SurchargeNote } from "@/components/home/surcharge-note";

export default function Home() {
  return (
    <>
      <Hero />
      <HeroPillarStrip />
      <CutoffStrip />
      <MealStyles />
      <PlanTiers />
      <BreakfastTiers />
      <SurchargeNote />
      <About />
    </>
  );
}
