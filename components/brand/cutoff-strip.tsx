import { Clock } from "lucide-react";

type Variant = "default" | "compact";

export function CutoffStrip({ variant = "default" }: { variant?: Variant }) {
  const isCompact = variant === "compact";
  return (
    <div
      role="note"
      aria-label="Weekly order cutoff"
      className={[
        "w-full bg-gold text-navy font-display tracking-tight",
        isCompact ? "py-2" : "py-3 sm:py-4",
      ].join(" ")}
    >
      <div className="px-4 sm:px-8 flex items-center justify-center gap-3 sm:gap-4 text-center">
        <Clock
          aria-hidden
          strokeWidth={2.5}
          className={isCompact ? "h-4 w-4" : "h-5 w-5 sm:h-6 sm:w-6"}
        />
        <p
          className={[
            "uppercase leading-none",
            isCompact
              ? "text-sm sm:text-base"
              : "text-base sm:text-xl md:text-2xl",
          ].join(" ")}
        >
          Order before Thursday 3pm{" "}
          <span className="font-sans font-semibold tracking-normal normal-case opacity-90">
            to lock in discounted pricing
          </span>
        </p>
      </div>
    </div>
  );
}
