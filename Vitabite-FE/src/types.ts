export type PrimaryGoal = "Weight loss" | "Muscle gain" | "Clean eating";

export type AppSection =
  | "landing"
  | "onboarding"
  | "dashboard"
  | "scanner"
  | "marketplace"
  | "planner";

export type MealType = "Breakfast" | "Lunch" | "Dinner" | "Snack";

export type ShoppingCategory =
  | "Dairy & Eggs"
  | "Produce"
  | "Proteins"
  | "Pantry"
  | "Bakery";

export type DietaryPreference =
  | "Vegan"
  | "Keto"
  | "Paleo"
  | "Vegetarian"
  | "Low Carb"
  | "Mediterranean"
  | "No Preference";

export interface OnboardingData {
  goal: PrimaryGoal;
  preference: DietaryPreference;
  allergies: string[];
  customRestrictions: string;
}

export interface MacroData {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface FoodSwap {
  original: string;
  replacement: string;
  savingCalories: number;
  addedProtein: number;
  benefit: string;
}

export interface Hotspot {
  id: string;
  name: string;
  x: number; // percentage from left
  y: number; // percentage from top
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  benefit: string;
}

export interface ScanResult {
  imageUrl: string;
  name: string;
  confidence: number;
  macros: MacroData;
  hotspots: Hotspot[];
  swaps: FoodSwap[];
  insights: string;
  protocol: string[];
}

export interface Expert {
  id: string;
  name: string;
  title: string;
  specialty: string;
  rate: number;
  rating: number;
  reviewsCount: number;
  availability: string;
  degrees: string[];
  tags: string[];
  avatarUrl: string;
  bio: string;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "expert";
  text: string;
  timestamp: Date;
}

export interface MealItem {
  id: string;
  name: string;
  type: MealType;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  image?: string;
}

export interface DayPlan {
  dayName: string;
  date: string;
  meals: MealItem[];
}

export interface ShoppingItem {
  id: string;
  name: string;
  category: ShoppingCategory;
  quantity: string;
  checked: boolean;
}
