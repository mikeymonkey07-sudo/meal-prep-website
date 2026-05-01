import { Reveal } from "@/components/motion/reveal";

const PILLARS = [
  {
    n: "01",
    label: "Fresh",
    sub: "Never Frozen",
    body: "Cooked in our kitchen, packed the same day, refrigerated. Not flash-frozen and shipped from a warehouse.",
    accent: "bg-style-balanced",
  },
  {
    n: "02",
    label: "Made",
    sub: "Weekly",
    body: "New menu every week. We prep on Saturday, pickup runs Sunday 7am to 5pm.",
    accent: "bg-orange",
  },
  {
    n: "03",
    label: "Built",
    sub: "For Your Goals",
    body: "Pick a style · Balanced, Fat Loss, or Power. Same protein, different sides and macros.",
    accent: "bg-gold",
  },
] as const;

export function PillarTrio() {
  return (
    <section
      aria-labelledby="pillars-heading"
      className="bg-navy text-warm-white relative overflow-hidden"
    >
      <Reveal className="px-6 sm:px-10 lg:px-16 py-16 sm:py-20 lg:py-28">
        <div className="flex items-baseline justify-between gap-6 mb-12 sm:mb-16">
          <p
            id="pillars-heading"
            className="font-sans text-[11px] sm:text-xs tracking-[0.34em] uppercase text-warm-white/65"
          >
            Why Good Eats
          </p>
          <span className="font-sans text-[11px] tracking-[0.32em] uppercase text-warm-white/45 hidden sm:inline">
            Three things we don&apos;t compromise on
          </span>
        </div>

        <ol className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-10">
          {PILLARS.map(({ n, label, sub, body, accent }, idx) => (
            <li
              key={label}
              className={[
                "lg:col-span-4 relative",
                idx === 1 ? "lg:mt-12" : "",
                idx === 2 ? "lg:mt-24" : "",
              ].join(" ")}
            >
              <div className="flex items-baseline gap-4">
                <span
                  aria-hidden
                  className="font-sans text-[10px] tracking-[0.32em] uppercase text-warm-white/55"
                >
                  {n}
                </span>
                <span
                  aria-hidden
                  className={`block h-[3px] w-12 ${accent}`}
                />
              </div>

              <p className="font-display tracking-tight uppercase leading-[0.85] mt-4 text-7xl sm:text-8xl lg:text-[7rem] xl:text-[8rem]">
                {label}
              </p>

              <p className="mt-3 font-sans text-base tracking-[0.18em] uppercase text-gold">
                {sub}
              </p>

              <p className="mt-5 font-sans text-base sm:text-[17px] leading-relaxed text-warm-white/80 max-w-sm">
                {body}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
