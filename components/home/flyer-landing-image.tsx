"use client";

import Image from "next/image";
import Link from "next/link";

type Hotspot = {
  href: string;
  label: string;
  top: string;
  left: string;
  width: string;
  height: string;
};

const HOTSPOTS: Hotspot[] = [
  // ① Pick your meal style — three circular plates
  {
    href: "/order?style=balanced",
    label: "Pick Balanced — standard portions",
    top: "21.5%",
    left: "3%",
    width: "30%",
    height: "11%",
  },
  {
    href: "/order?style=fat_loss",
    label: "Pick Fat Loss — less rice, more meat and veggies",
    top: "21.5%",
    left: "35%",
    width: "30%",
    height: "11%",
  },
  {
    href: "/order?style=power",
    label: "Pick Power — more rice, more meat, more veggies",
    top: "21.5%",
    left: "66%",
    width: "30%",
    height: "11%",
  },
  // ② Choose your week plan — three plan cards
  {
    href: "/order?plan=starter",
    label: "Pick Starter — 7 to 9 meals per week",
    top: "42%",
    left: "3%",
    width: "30%",
    height: "31%",
  },
  {
    href: "/order?plan=core",
    label: "Pick Core — 10 to 13 meals per week, most popular",
    top: "42%",
    left: "35%",
    width: "30%",
    height: "31%",
  },
  {
    href: "/order?plan=pro",
    label: "Pick Pro — 14 to 17 meals per week, best value",
    top: "42%",
    left: "67%",
    width: "30%",
    height: "31%",
  },
  // ③ Add breakfast — three tiers
  {
    href: "/order?breakfast=1",
    label: "Add 1 breakfast",
    top: "74.5%",
    left: "3%",
    width: "27%",
    height: "9%",
  },
  {
    href: "/order?breakfast=3",
    label: "Add 3 breakfasts — most popular",
    top: "74.5%",
    left: "32%",
    width: "33%",
    height: "9%",
  },
  {
    href: "/order?breakfast=5",
    label: "Add 5 breakfasts",
    top: "74.5%",
    left: "67%",
    width: "30%",
    height: "9%",
  },
  // Individual meals + Beef + Premium
  {
    href: "/order",
    label: "Add an individual meal",
    top: "85%",
    left: "3%",
    width: "47%",
    height: "9%",
  },
  {
    href: "/order",
    label: "Beef and premium upgrades",
    top: "85%",
    left: "52%",
    width: "45%",
    height: "9%",
  },
  // Cutoff strip
  {
    href: "/order",
    label: "Order before Thursday 3pm to lock in the discount",
    top: "94%",
    left: "0%",
    width: "100%",
    height: "6%",
  },
];

export function FlyerLandingImage() {
  return (
    <section
      aria-label="Good Eats flyer — tap a meal style, plan, or breakfast tier to start your order"
      className="bg-bg w-full"
    >
      <div className="relative mx-auto w-full max-w-[720px]">
        <Image
          src="/flyer/good-eats-flyer.jpg"
          alt="Good Eats menu — Healthy Meals, no cooking, no stress. Pick a meal style, choose a week plan, add breakfast. Order before Thursday 3pm."
          width={1294}
          height={1998}
          priority
          sizes="(min-width: 720px) 720px, 100vw"
          className="block w-full h-auto"
        />

        {HOTSPOTS.map((spot, i) => (
          <Link
            key={i}
            href={spot.href}
            aria-label={spot.label}
            className="absolute group focus-visible:outline-2 focus-visible:outline-orange focus-visible:outline-offset-2"
            style={{
              top: spot.top,
              left: spot.left,
              width: spot.width,
              height: spot.height,
            }}
          >
            <span
              aria-hidden
              className="absolute inset-0 rounded-sm bg-orange/0 ring-0 ring-orange transition-all duration-200 group-hover:bg-orange/10 group-hover:ring-2 group-active:bg-orange/20"
            />
          </Link>
        ))}
      </div>

      <div className="px-6 sm:px-10 lg:px-16 pt-10 pb-6 max-w-[720px] mx-auto text-center">
        <p className="font-sans text-[11px] sm:text-xs tracking-[0.32em] uppercase text-navy/55">
          Tap any meal style, plan, or breakfast tier to start your order
        </p>
      </div>
    </section>
  );
}
