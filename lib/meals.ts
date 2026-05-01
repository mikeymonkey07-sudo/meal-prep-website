import weekData from "@/content/meals/2026-W18.json";
import type { MealStyle } from "./pricing";

export type MealAddon = "beef" | "premium";

export type Meal = {
  slug: string;
  name: string;
  image: string;
  imageHasOverlay: boolean;
  macros: { kcal: number; proteinG: number; carbG: number; fatG: number };
  lowCarbSwap: string;
  tags: string[];
  addons: MealAddon[];
  availableInStyles: MealStyle[];
};

export type WeekMenu = {
  weekIso: string;
  weekLabel: string;
  meals: Meal[];
};

export const currentWeek: WeekMenu = {
  weekIso: weekData.weekIso,
  weekLabel: weekData.weekLabel,
  meals: weekData.meals as Meal[],
};

export const STYLE_LABEL: Record<MealStyle, string> = {
  balanced: "Balanced",
  fat_loss: "Fat Loss",
  power: "Power",
};

export const STYLE_RING_BG: Record<MealStyle, string> = {
  balanced: "bg-style-balanced",
  fat_loss: "bg-style-fat-loss",
  power: "bg-style-power",
};

export const STYLE_TEXT: Record<MealStyle, string> = {
  balanced: "text-style-balanced",
  fat_loss: "text-style-fat-loss",
  power: "text-style-power",
};
