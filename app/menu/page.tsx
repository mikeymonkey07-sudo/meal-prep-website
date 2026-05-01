import { CutoffStrip } from "@/components/brand/cutoff-strip";
import { MenuExplorer } from "@/components/menu/menu-explorer";
import { currentWeek } from "@/lib/meals";

export const metadata = {
  title: "This Week's Menu · Good Eats",
  description:
    "Fresh, never-frozen meals made weekly. Pick a style and pick up Sunday 7am–5pm.",
};

export default function MenuPage() {
  return (
    <>
      <section className="bg-bg">
        <div className="px-6 sm:px-10 lg:px-16 pt-12 sm:pt-16 lg:pt-20 pb-10 sm:pb-12 grid lg:grid-cols-12 gap-y-6 items-end">
          <div className="lg:col-span-9">
            <p className="font-sans text-[11px] sm:text-xs tracking-[0.34em] uppercase text-navy/65 mb-4">
              {currentWeek.weekLabel} · {currentWeek.meals.length} meals
            </p>
            <h1 className="font-display tracking-tight uppercase text-navy leading-[0.85] text-6xl sm:text-7xl lg:text-8xl xl:text-[10rem]">
              This week&apos;s menu.
            </h1>
          </div>
          <p className="lg:col-span-3 font-sans text-base sm:text-lg leading-relaxed text-navy/75 max-w-md lg:justify-self-end">
            Same protein in every style. Fat Loss is less rice with more meat
            and veggies. Power scales it all up · more rice, more meat, more
            veggies.
          </p>
        </div>
      </section>

      <CutoffStrip variant="compact" />

      <MenuExplorer meals={currentWeek.meals} />
    </>
  );
}
