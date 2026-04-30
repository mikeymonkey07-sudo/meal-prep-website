const swatches: Array<{ name: string; hex: string; tone: "light" | "dark" }> = [
  { name: "navy", hex: "#00122A", tone: "dark" },
  { name: "navy-deep", hex: "#000A1E", tone: "dark" },
  { name: "navy-mid", hex: "#001A40", tone: "dark" },
  { name: "orange", hex: "#FC6606", tone: "dark" },
  { name: "orange-lite", hex: "#F07E12", tone: "dark" },
  { name: "gold", hex: "#FCC024", tone: "dark" },
  { name: "balanced", hex: "#064ED8", tone: "dark" },
  { name: "fat-loss", hex: "#4E9018", tone: "dark" },
  { name: "power", hex: "#FC6606", tone: "dark" },
  { name: "plan-starter", hex: "#1860E4", tone: "dark" },
  { name: "plan-core", hex: "#FC3000", tone: "dark" },
  { name: "plan-pro", hex: "#0C78FC", tone: "dark" },
  { name: "warm-white", hex: "#FFFDF9", tone: "light" },
  { name: "bg", hex: "#FCFCFC", tone: "light" },
  { name: "border-soft", hex: "#E2DBD0", tone: "light" },
  { name: "muted-ink", hex: "#6B7280", tone: "dark" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-bg text-ink flex flex-col">
      <section className="flex-1 px-6 sm:px-10 lg:px-16 pt-24 pb-16 grid lg:grid-cols-12 gap-y-12 gap-x-10 items-end">
        <div className="lg:col-span-9">
          <p className="font-sans text-xs tracking-[0.32em] uppercase text-muted-ink mb-6">
            est. 2017 · healthy meal preps
          </p>
          <h1 className="font-display tracking-tight leading-[0.82] text-7xl sm:text-8xl lg:text-[10rem] xl:text-[13rem] text-navy">
            good eats.
          </h1>
          <p className="font-accent text-orange text-4xl sm:text-5xl lg:text-6xl mt-4 -ml-1">
            feel amazing.
          </p>
        </div>

        <div className="lg:col-span-3">
          <div className="border-l-2 border-orange pl-5 max-w-xs">
            <p className="font-sans text-base sm:text-lg leading-relaxed text-ink/85">
              Stub page · verifying fonts + colors before any real UI ships.
              Body copy renders in <span className="font-semibold">Inter</span>,
              the wordmark in <span className="font-semibold">Anton</span>,
              the accent line in <span className="font-semibold">Caveat</span>.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border-soft px-6 sm:px-10 lg:px-16 py-10">
        <p className="font-sans text-[11px] tracking-[0.3em] uppercase text-muted-ink mb-5">
          Palette check
        </p>
        <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
          {swatches.map(({ name, hex, tone }) => (
            <li
              key={name}
              className="rounded-sm border border-border-soft overflow-hidden"
            >
              <div
                className="h-16 flex items-end justify-start px-3 pb-2"
                style={{ backgroundColor: hex }}
              >
                <span
                  className={`font-sans text-[10px] tracking-[0.18em] uppercase ${
                    tone === "dark" ? "text-warm-white" : "text-ink"
                  }`}
                >
                  {name}
                </span>
              </div>
              <div className="bg-warm-white px-3 py-2">
                <span className="font-mono text-[11px] text-muted-ink">
                  {hex}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <footer className="px-6 sm:px-10 lg:px-16 py-6 border-t border-border-soft">
        <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-muted-ink">
          v0 stub · scaffold verified · next: hero + pillar trio + cutoff strip
        </p>
      </footer>
    </main>
  );
}
