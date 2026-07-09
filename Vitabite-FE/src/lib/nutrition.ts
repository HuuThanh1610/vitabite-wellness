import { DietaryPreference, PrimaryGoal } from "../types";

export interface MacroTargets {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export function getMacroTargets(
  goal: PrimaryGoal,
  preference: DietaryPreference,
): MacroTargets {
  const isMuscleGain = goal === "Muscle gain";
  const isKeto = preference === "Keto";

  return {
    calories: isMuscleGain ? 2500 : 2000,
    protein: isMuscleGain ? 170 : 130,
    carbs: isKeto ? 40 : 210,
    fats: isKeto ? 150 : 70,
  };
}

export function getProgressPercentage(current: number, target: number) {
  if (target <= 0) return 0;
  return Math.min(100, Math.round((current / target) * 100));
}

export function getHydrationFillPercent(currentLiters: number, targetLiters = 3) {
  if (targetLiters <= 0) return 0;
  return Math.min(100, Math.round((currentLiters / targetLiters) * 100));
}

export function clampNumber(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function adjustHydration(currentLiters: number, deltaLiters: number) {
  return Number(clampNumber(currentLiters + deltaLiters, 0, 5).toFixed(2));
}
