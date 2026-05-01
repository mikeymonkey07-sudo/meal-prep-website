import { Clock } from "lucide-react";

type Variant = "default" | "compact";

const REPEAT = 8;

export function CutoffStrip({ variant = "default" }: { variant?: Variant }) {
  const isCompact = variant === "compact";
  return (
    <div
      role="note"
      aria-label="Order before Thursday 3pm to lock in the discount"
      className={[
        "relative w-full bg-gold text-navy overflow-hidden",
        isCompact ? "py-2" : "py-3 sm:py-4",
      ].join(" ")}
    >
      <span className="sr-only">
        Order before Thursday 3pm to lock in the discount
      </span>
      <div
        aria-hidden
        className="flex w-max items-center animate-marquee will-change-transform"
      >
        {Array.from({ length: REPEAT }).map((_, i) => (
          <CutoffItem key={i} compact={isCompact} />
        ))}
      </div>
    </div>
  );
}

function CutoffItem({ compact }: { compact: boolean }) {
  return (
    <span
      className={[
        "flex items-center gap-4 sm:gap-6 px-6 sm:px-10 font-display tracking-tight uppercase whitespace-nowrap leading-none",
        compact ? "text-sm sm:text-base" : "text-lg sm:text-2xl md:text-3xl",
      ].join(" ")}
    >
      <Clock
        aria-hidden
        strokeWidth={2.5}
        className={compact ? "h-4 w-4 shrink-0" : "h-5 w-5 sm:h-6 sm:w-6 shrink-0"}
      />
      Order before Thursday 3pm
      <span aria-hidden className="opacity-50">
        |
      </span>
      Lock in the discount
      <span aria-hidden className="text-navy/40">
        ★
      </span>
    </span>
  );
}
