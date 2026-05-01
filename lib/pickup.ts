// Static pickup window. Good Eats is pickup-only, Sundays 7am–5pm
// at the kitchen. No slot booking — customers come within the
// window. Used in copy and notification messages.
export const PICKUP_WINDOW = {
  day: "Sunday",
  startLabel: "7am",
  endLabel: "5pm",
} as const;

export const PICKUP_LABEL = `${PICKUP_WINDOW.day} ${PICKUP_WINDOW.startLabel}–${PICKUP_WINDOW.endLabel}`;
