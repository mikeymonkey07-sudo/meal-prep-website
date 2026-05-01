import Link from "next/link";

export function Wordmark({
  className = "",
  size = "md",
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
}) {
  const sizing =
    size === "sm"
      ? "text-2xl"
      : size === "lg"
        ? "text-5xl sm:text-6xl"
        : "text-3xl sm:text-4xl";
  return (
    <Link
      href="/"
      aria-label="Good Eats — home"
      className={`inline-flex items-baseline gap-2 ${className}`}
    >
      <span
        className={`font-display tracking-tight leading-none lowercase ${sizing}`}
      >
        good eats.
      </span>
    </Link>
  );
}
