import { ADDONS, INDIVIDUAL_MEAL_CENTS, formatUsd } from "@/lib/pricing";
import { Reveal } from "@/components/motion/reveal";

export function SurchargeNote() {
  return (
    <section aria-labelledby="surcharge-heading" className="bg-bg">
      <Reveal className="px-6 sm:px-10 lg:px-16 py-16 sm:py-20 lg:py-24">
        <div className="grid lg:grid-cols-12 gap-y-6 lg:gap-x-12 items-end">
          <div className="lg:col-span-5">
            <p className="font-sans text-[11px] tracking-[0.34em] uppercase text-orange mb-3">
              Step 04 · Individual meals & extras
            </p>
            <h2
              id="surcharge-heading"
              className="font-display tracking-tight uppercase text-navy leading-[0.85] text-4xl sm:text-5xl lg:text-6xl"
            >
              Add a meal,
              <br />
              level up the protein.
            </h2>
          </div>

          <ul
            role="list"
            className="lg:col-span-7 grid sm:grid-cols-3 gap-4"
          >
            <li className="bg-warm-white border-2 border-navy p-5 shadow-[4px_4px_0_0_var(--color-navy)]">
              <p className="font-sans text-[10px] tracking-[0.32em] uppercase text-navy/55">
                Individual meals
              </p>
              <p className="font-display tracking-tight text-3xl sm:text-4xl text-navy mt-2 leading-none">
                {formatUsd(INDIVIDUAL_MEAL_CENTS.promo)}
                <span className="text-navy/50">
                  –{formatUsd(INDIVIDUAL_MEAL_CENTS.default)}
                </span>
              </p>
              <p className="mt-2 font-sans text-xs tracking-[0.18em] uppercase text-navy/65">
                Per meal
              </p>
            </li>

            <li className="bg-warm-white border-2 border-orange p-5 shadow-[4px_4px_0_0_var(--color-orange)]">
              <p className="font-sans text-[10px] tracking-[0.32em] uppercase text-orange">
                Beef upgrade
              </p>
              <p className="font-display tracking-tight text-3xl sm:text-4xl text-navy mt-2 leading-none">
                +{formatUsd(ADDONS.beef.surchargeCents)}
              </p>
              <p className="mt-2 font-sans text-xs tracking-[0.18em] uppercase text-navy/65">
                Per beef meal
              </p>
            </li>

            <li className="bg-warm-white border-2 border-orange p-5 shadow-[4px_4px_0_0_var(--color-orange)]">
              <p className="font-sans text-[10px] tracking-[0.32em] uppercase text-orange">
                Premium upgrade
              </p>
              <p className="font-display tracking-tight text-3xl sm:text-4xl text-navy mt-2 leading-none">
                +{formatUsd(ADDONS.premium.surchargeCents)}
              </p>
              <p className="mt-2 font-sans text-xs tracking-[0.18em] uppercase text-navy/65">
                Per premium meal
              </p>
            </li>
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
