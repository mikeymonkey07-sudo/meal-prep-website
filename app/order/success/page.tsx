import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { PICKUP_LABEL } from "@/lib/pickup";

export const metadata = {
  title: "Order placed · Good Eats",
  description: `Your Good Eats order is in. Pickup ${PICKUP_LABEL}.`,
};

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const sp = await searchParams;
  const id = typeof sp.id === "string" ? sp.id : "";
  const shortId = id ? id.slice(-6).toUpperCase() : "—";

  return (
    <section className="bg-bg">
      <div className="px-6 sm:px-10 lg:px-16 pt-20 sm:pt-24 lg:pt-32 pb-24 lg:pb-32 grid lg:grid-cols-12 gap-y-12 lg:gap-x-12">
        <div className="lg:col-span-7">
          <p className="font-sans text-[11px] sm:text-xs tracking-[0.34em] uppercase text-style-fat-loss mb-5 inline-flex items-center gap-2">
            <CheckCircle2 aria-hidden className="h-4 w-4" strokeWidth={2.5} />
            Order placed
          </p>
          <h1 className="font-display tracking-tight uppercase text-navy leading-[0.85] text-6xl sm:text-7xl lg:text-8xl xl:text-[9rem]">
            We got it.
          </h1>
          <p className="mt-6 font-accent text-orange text-4xl sm:text-5xl rotate-[-2deg] origin-left inline-block">
            see you sunday.
          </p>

          <p className="mt-10 max-w-lg font-sans text-base sm:text-lg leading-relaxed text-navy/80">
            Your bag is on the prep list. We text you Sunday morning when
            it&apos;s ready for pickup. Stop in any time between 7am and 5pm.
            If you paid online, you&apos;re all set. If you picked
            pay-on-pickup, bring cash or have Cash App ready.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
            <Link
              href="/menu"
              className="group inline-flex items-center justify-center gap-3 bg-navy text-warm-white font-display tracking-tight uppercase text-base sm:text-lg px-7 py-4 leading-none hover:bg-orange transition-colors"
            >
              See this week&apos;s menu
              <ArrowRight aria-hidden className="h-5 w-5" strokeWidth={2.5} />
            </Link>
            <Link
              href="/"
              className="group inline-flex items-center gap-2 font-sans text-sm tracking-[0.24em] uppercase text-navy/80 hover:text-orange transition-colors"
            >
              <span className="border-b border-navy/40 group-hover:border-orange pb-1">
                Back home
              </span>
            </Link>
          </div>
        </div>

        <aside className="lg:col-span-5 lg:pt-2">
          <div className="bg-warm-white border-2 border-navy shadow-[8px_8px_0_0_var(--color-orange)] p-6 sm:p-8">
            <p className="font-sans text-[10px] tracking-[0.34em] uppercase text-navy/55">
              Order
            </p>
            <p className="font-display tracking-tight uppercase text-navy text-4xl sm:text-5xl mt-1 leading-none">
              #{shortId}
            </p>

            <ul className="mt-8 space-y-4 font-sans text-sm">
              <Step
                n="01"
                title="Now"
                body="SMS confirmation to your phone and to the kitchen."
              />
              <Step
                n="02"
                title="Saturday"
                body="We prep your meals fresh in the kitchen."
              />
              <Step
                n="03"
                title="Sunday 7am–5pm"
                body="We text when your bag is ready. Stop in any time in the window."
              />
            </ul>

            <p className="mt-8 font-sans text-xs text-navy/55 leading-relaxed border-t border-border-soft pt-5">
              Need to change something? Reply to the confirmation SMS and
              we&apos;ll sort it out.
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Step({
  n,
  title,
  body,
}: {
  n: string;
  title: string;
  body: string;
}) {
  return (
    <li className="flex items-start gap-4">
      <span className="font-display tracking-tight text-orange text-lg leading-none shrink-0 mt-0.5">
        {n}
      </span>
      <div>
        <p className="font-display tracking-tight uppercase text-navy text-base leading-none">
          {title}
        </p>
        <p className="mt-1 text-navy/70 leading-relaxed">{body}</p>
      </div>
    </li>
  );
}
