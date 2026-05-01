import { CUTOFF } from "@/lib/pricing";

export type PickupSlotOption = {
  slotIso: string;
  label: string;
  dayLabel: string;
  timeLabel: string;
};

const SATURDAY_HOURS = [9, 10, 11, 12, 13];

/**
 * Returns the upcoming Saturday in America/Chicago.
 * If today is Saturday and the latest slot has already passed,
 * the next Saturday (one week out) is returned.
 */
function nextSaturdayCT(now: Date): Date {
  const fmt = new Intl.DateTimeFormat("en-US", {
    timeZone: CUTOFF.timezone,
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "numeric",
    hour12: false,
  });
  const parts = fmt.formatToParts(now);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const wd = get("weekday");
  const hour = Number(get("hour"));

  const wdIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(wd);
  let daysUntilSat = (6 - wdIndex + 7) % 7;
  const lastSlot = SATURDAY_HOURS[SATURDAY_HOURS.length - 1];
  if (daysUntilSat === 0 && hour >= lastSlot + 1) {
    daysUntilSat = 7;
  }

  // Build a date in CT for next Saturday at 09:00 CT — naive (no TZ math
  // libs); display via Intl below.
  const localY = Number(get("year"));
  const localM = Number(get("month"));
  const localD = Number(get("day"));
  const baseUtc = Date.UTC(localY, localM - 1, localD + daysUntilSat, 14); // 14 UTC ≈ 9 CT (CDT) — close enough for label-only use
  return new Date(baseUtc);
}

export function upcomingPickupSlots(now: Date = new Date()): PickupSlotOption[] {
  const sat = nextSaturdayCT(now);
  const dateFmt = new Intl.DateTimeFormat("en-US", {
    timeZone: CUTOFF.timezone,
    weekday: "long",
    month: "short",
    day: "numeric",
  });
  const timeFmt = new Intl.DateTimeFormat("en-US", {
    timeZone: CUTOFF.timezone,
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return SATURDAY_HOURS.map((h) => {
    const dt = new Date(
      Date.UTC(
        sat.getUTCFullYear(),
        sat.getUTCMonth(),
        sat.getUTCDate(),
        h + 5, // approx CT->UTC offset (CDT)
      ),
    );
    return {
      slotIso: dt.toISOString(),
      label: `${dateFmt.format(dt)} · ${timeFmt.format(dt)}`,
      dayLabel: dateFmt.format(dt),
      timeLabel: timeFmt.format(dt),
    };
  });
}
