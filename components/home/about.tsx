import { Reveal } from "@/components/motion/reveal";

const STATS = [
  { value: "2017", label: "Est." },
  { value: "8 yrs", label: "Cooking" },
  { value: "11", label: "Meals this week" },
  { value: "0", label: "Mystery boxes" },
];

export function About() {
  return (
    <section
      aria-labelledby="about-heading"
      className="bg-bg relative"
    >
      <Reveal className="px-6 sm:px-10 lg:px-16 pt-20 sm:pt-24 lg:pt-28 pb-20 sm:pb-24 lg:pb-28">
        <div className="grid lg:grid-cols-12 gap-y-12 lg:gap-x-12 items-start">
          <figure className="lg:col-span-5 relative">
            <div
              aria-hidden
              className="absolute -top-3 -left-3 sm:-top-5 sm:-left-5 w-[60%] h-[35%] bg-gold rotate-[-3deg] origin-top-left pointer-events-none"
            />
            <div className="relative aspect-[4/5] w-full bg-navy border-4 border-navy text-warm-white overflow-hidden flex flex-col justify-end">
              <div className="absolute inset-0 flex items-center justify-center px-6 text-center">
                <p className="font-display tracking-tight uppercase text-warm-white/30 text-2xl sm:text-3xl leading-tight max-w-[12rem]">
                  Owner portrait coming soon
                </p>
              </div>
              <div className="relative z-10 px-6 sm:px-8 py-5 sm:py-6 bg-navy-deep border-t border-warm-white/15 flex items-center justify-between gap-4">
                <p className="font-display tracking-tight uppercase text-base sm:text-lg leading-none">
                  The owner
                </p>
                <p className="font-sans text-[10px] sm:text-[11px] tracking-[0.28em] uppercase text-warm-white/65">
                  Behind every prep
                </p>
              </div>
            </div>
          </figure>

          <div className="lg:col-span-7 lg:pt-4">
            <p className="font-sans text-[11px] sm:text-xs tracking-[0.34em] uppercase text-navy/65 mb-5">
              Owner-operated · Est. 2017
            </p>
            <h2
              id="about-heading"
              className="font-display tracking-tight uppercase text-navy leading-[0.85] text-5xl sm:text-6xl lg:text-7xl xl:text-8xl"
            >
              Cooked by your neighbor.
              <br />
              <span className="text-orange">Not a warehouse.</span>
            </h2>

            <div className="mt-8 space-y-5 max-w-2xl font-sans text-base sm:text-lg leading-relaxed text-navy/85">
              <p>
                Good Eats has been a one-kitchen operation since 2017. Same
                hands every prep. Same recipes our regulars learned by heart.
                No commissary, no franchise, no shortcuts.
              </p>
              <p>
                Every Saturday we cook from a fresh menu. Same protein across
                all three styles, sides scale to fit the goal. You order
                online, pick up Sunday between 7am and 5pm, eat right for the
                week.
              </p>
            </div>

            <dl className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-y-6 gap-x-4 border-t border-border-soft pt-8">
              {STATS.map(({ value, label }) => (
                <div key={label} className="border-l-2 border-orange pl-4">
                  <dt className="font-sans text-[10px] tracking-[0.3em] uppercase text-navy/55">
                    {label}
                  </dt>
                  <dd className="font-display tracking-tight uppercase text-3xl sm:text-4xl text-navy mt-1 leading-none">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
