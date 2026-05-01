const PILLARS = [
  { label: "Fresh", sub: "Never Frozen", accent: "bg-style-balanced" },
  { label: "Made", sub: "Weekly", accent: "bg-orange" },
  { label: "Built", sub: "For Your Goals", accent: "bg-gold" },
];

export function HeroPillarStrip() {
  return (
    <section
      aria-label="Brand pillars"
      className="bg-navy text-warm-white"
    >
      <ul
        role="list"
        className="px-6 sm:px-10 lg:px-16 py-6 sm:py-7 grid grid-cols-3 divide-x divide-warm-white/15"
      >
        {PILLARS.map(({ label, sub, accent }, idx) => (
          <li
            key={label}
            className={`flex flex-col items-start gap-1 ${idx === 0 ? "pl-0 pr-3 sm:pr-6" : "px-3 sm:px-6"}`}
          >
            <span
              aria-hidden
              className={`block h-[3px] w-8 sm:w-10 ${accent}`}
            />
            <p className="font-display tracking-tight uppercase text-2xl sm:text-3xl lg:text-4xl leading-none mt-2">
              {label}
            </p>
            <p className="font-sans text-[10px] sm:text-xs tracking-[0.28em] uppercase text-warm-white/65">
              {sub}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
