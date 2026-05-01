import { CutoffStrip } from "@/components/brand/cutoff-strip";
import { About } from "@/components/home/about";
import { Hero } from "@/components/home/hero";
import { HowItWorks } from "@/components/home/how-it-works";
import { PillarTrio } from "@/components/home/pillar-trio";
import { PlanTiers } from "@/components/home/plan-tiers";
import { ThisWeekPeek } from "@/components/home/this-week-peek";

export default function Home() {
  return (
    <>
      <Hero />
      <CutoffStrip />
      <PillarTrio />
      <ThisWeekPeek />
      <HowItWorks />
      <PlanTiers />
      <About />
    </>
  );
}
