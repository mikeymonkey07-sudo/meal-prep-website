import { CutoffStrip } from "@/components/brand/cutoff-strip";
import { Hero } from "@/components/home/hero";
import { PillarTrio } from "@/components/home/pillar-trio";
import { PlanTiers } from "@/components/home/plan-tiers";

export default function Home() {
  return (
    <>
      <Hero />
      <CutoffStrip />
      <PillarTrio />
      <PlanTiers />
    </>
  );
}
