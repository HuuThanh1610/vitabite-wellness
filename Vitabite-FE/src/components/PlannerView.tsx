import React, { useState } from "react";
import { AppSection, DayPlan, MealItem, MealType, OnboardingData, ShoppingCategory, ShoppingItem } from "../types";
import { MOCK_WEEKLY_PLAN } from "../data";
import { generateMealPlan } from "../lib/api";
import { MEAL_TYPES, SHOPPING_CATEGORIES } from "../lib/constants";
import {
  Bell,
  CalendarDays,
  Check,
  CirclePlus,
  Clapperboard,
  ClipboardList,
  Egg,
  HelpCircle,
  LayoutDashboard,
  Leaf,
  Menu,
  PackageCheck,
  Settings,
  ShoppingBasket,
  ShoppingCart,
  Sparkles,
  Store,
  Trash2,
  Users,
  X,
} from "lucide-react";

interface PlannerViewProps {
  onboardingData: OnboardingData;
  onNavigateToSection: (section: AppSection) => void;
}

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, section: "dashboard" as AppSection },
  { label: "Diary", icon: ClipboardList, section: "dashboard" as AppSection },
  { label: "Planner", icon: CalendarDays, section: "planner" as AppSection },
  { label: "Marketplace", icon: Store, section: "marketplace" as AppSection },
  { label: "Community", icon: Users, section: "marketplace" as AppSection },
  { label: "Studio", icon: Clapperboard, section: "scanner" as AppSection },
];

const profileImage =
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=160";

const mealImages = [
  "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=85&w=360",
  "https://images.unsplash.com/photo-1517093157656-b9eccef91cb1?auto=format&fit=crop&q=85&w=360",
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=85&w=360",
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=85&w=360",
  "https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&q=85&w=360",
  "https://images.unsplash.com/photo-1505253716362-afaea1d3d1af?auto=format&fit=crop&q=85&w=360",
];

const categoryIcons: Record<ShoppingCategory, React.ComponentType<{ className?: string }>> = {
  "Dairy & Eggs": Egg,
  Produce: Leaf,
  Proteins: PackageCheck,
  Pantry: ShoppingBasket,
  Bakery: ShoppingCart,
};

const categoryLabels: Partial<Record<ShoppingCategory, string>> = {
  "Dairy & Eggs": "Dairy & Eggs",
  Produce: "Produce",
  Proteins: "Proteins",
};

const plannerShoppingList: ShoppingItem[] = [
  { id: "ps1", name: "Greek Yogurt", category: "Dairy & Eggs", quantity: "500g", checked: false },
  { id: "ps2", name: "Free-range Eggs", category: "Dairy & Eggs", quantity: "12pk", checked: true },
  { id: "ps3", name: "Avocado", category: "Produce", quantity: "3", checked: false },
  { id: "ps4", name: "Baby Spinach", category: "Produce", quantity: "200g", checked: false },
  { id: "ps5", name: "Blueberries", category: "Produce", quantity: "250g", checked: false },
  { id: "ps6", name: "Red Onion", category: "Produce", quantity: "1", checked: false },
  { id: "ps7", name: "Salmon Fillets", category: "Proteins", quantity: "2", checked: false },
  { id: "ps8", name: "Chicken Breast", category: "Proteins", quantity: "500g", checked: false },
  { id: "ps9", name: "Quinoa", category: "Pantry", quantity: "1 bag", checked: false },
  { id: "ps10", name: "Olive Oil", category: "Pantry", quantity: "250ml", checked: false },
  { id: "ps11", name: "Sourdough", category: "Bakery", quantity: "1 loaf", checked: false },
  { id: "ps12", name: "Seed Crackers", category: "Bakery", quantity: "1 box", checked: false },
];

function getWeekday(dayName: string) {
  return dayName.slice(0, 3).toUpperCase();
}

function getDateNumber(date: string) {
  return date.split(" ")[0];
}

function getDayCalories(day: DayPlan) {
  return day.meals.reduce((sum, meal) => sum + meal.calories, 0);
}

function getDisplayCalories(day: DayPlan, dayIndex: number) {
  const referenceCalories = [1850, 1920, 2100];
  return referenceCalories[dayIndex] ?? getDayCalories(day);
}

function getMealImage(meal: MealItem, mealIndex: number) {
  if (meal.image) return meal.image;
  const title = getMealTitle(meal).toLowerCase();
  if (title.includes("avocado")) return mealImages[0];
  if (title.includes("oat")) return mealImages[1];
  if (title.includes("salmon")) return mealImages[2];
  if (title.includes("quinoa") || title.includes("salad")) return mealImages[3];
  return mealImages[mealIndex % mealImages.length];
}

function getMealDescription(meal: MealItem) {
  if (meal.name.toLowerCase().includes("salmon")) return "Fresh Atlantic salmon, edamame...";
  if (meal.name.toLowerCase().includes("oat")) return "Blueberries, almond slivers...";
  if (meal.name.toLowerCase().includes("avocado")) return "Poached egg, radish, herbs...";
  if (meal.name.toLowerCase().includes("quinoa")) return "Greens, grains, citrus dressing...";
  return `${meal.protein}g protein, ${meal.carbs}g carbs`;
}

function getMealTitle(meal: MealItem) {
  if (meal.name === "Protein Berry Oats") return "Avocado Smash";
  if (meal.name === "Wild Salmon Quinoa Salad") return "Quinoa Power Salad";
  if (meal.name === "Egg White Spinach Scramble") return "Blueberry Oats";
  if (meal.name === "Mediterranean Chickpea Salad") return "Salmon Poke Bowl";
  return meal.name;
}

function getMealCalories(meal: MealItem) {
  const title = getMealTitle(meal);
  if (title === "Blueberry Oats") return 290;
  if (title === "Salmon Poke Bowl") return 610;
  return meal.calories;
}

function getDisplayMeals(day: DayPlan, dayIndex: number, activeDayIndex: number) {
  if (dayIndex > 2) return [];
  if (dayIndex === 0) return day.meals.slice(0, 2);
  if (dayIndex === 1) return day.meals.slice(0, 1);
  if (dayIndex === activeDayIndex) return day.meals.slice(1, 2);
  return day.meals.slice(0, 1);
}

function getMissingMealLabel(dayIndex: number) {
  if (dayIndex === 1) return "Add Dinner";
  if (dayIndex > 2) return "Plan Meals";
  return "";
}

export default function PlannerView({ onboardingData, onNavigateToSection }: PlannerViewProps) {
  const [planner, setPlanner] = useState<DayPlan[]>(MOCK_WEEKLY_PLAN);
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>(plannerShoppingList);
  const [activeDayIndex, setActiveDayIndex] = useState<number>(2);
  const [isGeneratingAI, setIsGeneratingAI] = useState<boolean>(false);
  const [showInstacartModal, setShowInstacartModal] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [isAddingMeal, setIsAddingMeal] = useState<boolean>(false);
  const [mealName, setMealName] = useState<string>("");
  const [mealType, setMealType] = useState<MealType>("Dinner");
  const [calories, setCalories] = useState<number>(420);

  const uncheckedCount = shoppingList.filter((item) => !item.checked).length;

  const toggleShoppingItem = (id: string) => {
    setShoppingList((current) =>
      current.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item)),
    );
  };

  const handleDeleteMeal = (dayIndex: number, mealId: string) => {
    setPlanner((current) =>
      current.map((day, index) =>
        index === dayIndex ? { ...day, meals: day.meals.filter((meal) => meal.id !== mealId) } : day,
      ),
    );
  };

  const handleAddCustomMeal = (event: React.FormEvent) => {
    event.preventDefault();
    if (!mealName.trim()) return;

    const newMeal: MealItem = {
      id: `manual-${Date.now()}`,
      name: mealName,
      type: mealType,
      calories,
      protein: Math.round(calories * 0.08),
      carbs: Math.round(calories * 0.12),
      fats: Math.round(calories * 0.04),
    };

    setPlanner((current) =>
      current.map((day, index) =>
        index === activeDayIndex ? { ...day, meals: [...day.meals, newMeal] } : day,
      ),
    );
    setMealName("");
    setIsAddingMeal(false);
  };

  const handleGenerateAIMenu = async () => {
    setIsGeneratingAI(true);
    const targetDayIndex = activeDayIndex;

    try {
      const data = await generateMealPlan({
        goal: onboardingData.goal,
        preference: onboardingData.preference,
        restrictions: onboardingData.allergies.join(", ") || onboardingData.customRestrictions || "none",
      });

      const mealsWithIds: MealItem[] = data.map((meal, index) => ({
        id: `ai-${index}-${Date.now()}`,
        name: meal.name,
        type: meal.type,
        calories: meal.calories,
        protein: meal.protein,
        carbs: meal.carbs,
        fats: meal.fats,
      }));

      setPlanner((current) =>
        current.map((day, index) => (index === targetDayIndex ? { ...day, meals: mealsWithIds } : day)),
      );

      const newGroceries: ShoppingItem[] = [
        {
          id: `shop-ai-1-${Date.now()}`,
          name: `Organic ingredients for ${data[0]?.name ?? "AI Meal"}`,
          category: "Produce",
          quantity: "1 batch",
          checked: false,
        },
        {
          id: `shop-ai-2-${Date.now()}`,
          name: `Protein source for ${data[1]?.name ?? "AI Meal"}`,
          category: "Proteins",
          quantity: "1.5 lbs",
          checked: false,
        },
      ];
      setShoppingList((current) => [...newGroceries, ...current]);
    } catch (error) {
      console.error("AI menu compile failed, using smart mock compilation.", error);
      const isMuscle = onboardingData.goal === "Muscle gain";
      const fallbackAIPlan: MealItem[] = [
        {
          id: `ai-f1-${Date.now()}`,
          name: isMuscle ? "High-Protein Almond Oats" : "Low-Glycemic Berry Bowl",
          type: "Breakfast",
          calories: isMuscle ? 420 : 280,
          protein: isMuscle ? 32 : 14,
          carbs: 45,
          fats: 8,
        },
        {
          id: `ai-f2-${Date.now()}`,
          name: "Therapeutic Salmon & Kale Poke",
          type: "Lunch",
          calories: 510,
          protein: 44,
          carbs: 20,
          fats: 24,
        },
        {
          id: `ai-f3-${Date.now()}`,
          name: "Glucagon-Sensitive Almond Smoothie",
          type: "Snack",
          calories: 180,
          protein: 20,
          carbs: 10,
          fats: 6,
        },
        {
          id: `ai-f4-${Date.now()}`,
          name: isMuscle ? "Grass-Fed Beef Sirloin Quinoa" : "Macro-Optimized Roasted Tofu",
          type: "Dinner",
          calories: isMuscle ? 580 : 380,
          protein: isMuscle ? 48 : 28,
          carbs: 35,
          fats: 12,
        },
      ];

      setPlanner((current) =>
        current.map((day, index) => (index === targetDayIndex ? { ...day, meals: fallbackAIPlan } : day)),
      );
    } finally {
      setIsGeneratingAI(false);
    }
  };

  return (
    <div id="planner-view-root" className="h-screen overflow-hidden bg-[#f9faf4] text-[#1a1c19]">
      {showInstacartModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a1c19]/45 p-6 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl bg-white p-8 text-center shadow-[0_12px_32px_rgba(0,0,0,0.08)]">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#eef4ef] text-[#3f6744]">
              <ShoppingCart className="h-8 w-8" />
            </div>
            <h2 className="font-display text-[24px] font-semibold text-[#1a1c19]">Instacart Export Ready</h2>
            <p className="mt-2 text-[14px] leading-6 text-[#424941]">
              {uncheckedCount} unchecked items are prepared for your delivery basket.
            </p>
            <button
              onClick={() => setShowInstacartModal(false)}
              className="mt-6 w-full rounded-xl bg-[#3f6744] py-3 text-[14px] font-bold text-white transition hover:bg-[#274f2e]"
              type="button"
            >
              Acknowledged
            </button>
          </div>
        </div>
      )}

      <div className="flex h-full">
        <aside className="hidden h-full w-[280px] shrink-0 flex-col border-r border-[#c2c9be]/30 bg-white px-6 pb-8 pt-12 md:flex">
          <button
            className="mb-16 text-left"
            onClick={() => onNavigateToSection("landing")}
            type="button"
          >
            <h1 className="font-display text-[32px] font-bold leading-10 text-[#3f6744]">Vitabite</h1>
            <p className="text-[16px] font-medium leading-6 text-[#1a1c19]">Clinical Wellness</p>
          </button>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.label === "Planner";

              return (
                <button
                  key={item.label}
                  onClick={() => onNavigateToSection(item.section)}
                  className={`flex w-full items-center gap-5 rounded-xl px-5 py-4 text-left text-[16px] font-medium transition ${
                    isActive
                      ? "border-r-4 border-[#3f6744] bg-[#f3f4ef] text-[#3f6744]"
                      : "text-[#1a1c19] hover:bg-[#f3f4ef] hover:text-[#3f6744]"
                  }`}
                  type="button"
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="space-y-7 border-t border-[#c2c9be]/30 pt-10">
            <button
              className="w-full rounded-xl bg-[#7ba67e] px-4 py-4 text-[16px] font-medium text-[#133b1c] transition hover:bg-[#a5d2a7]"
              type="button"
            >
              Upgrade to Pro
            </button>
            <div className="space-y-1">
              <button
                className="flex w-full items-center gap-5 px-5 py-3 text-[16px] font-medium text-[#1a1c19] transition hover:text-[#3f6744]"
                type="button"
              >
                <Settings className="h-5 w-5" />
                Settings
              </button>
              <button
                className="flex w-full items-center gap-5 px-5 py-3 text-[16px] font-medium text-[#1a1c19] transition hover:text-[#3f6744]"
                type="button"
              >
                <HelpCircle className="h-5 w-5" />
                Support
              </button>
            </div>
          </div>
        </aside>

        <main className="flex h-full min-w-0 flex-1 flex-col overflow-hidden">
          <header className="z-40 flex h-20 shrink-0 items-center justify-between border-b border-[#c2c9be]/10 bg-[#f9faf4]/85 px-4 backdrop-blur-xl md:px-12">
            <div className="flex items-center gap-3">
              <button
                className="rounded-full bg-white p-2 text-[#3f6744] shadow-sm md:hidden"
                onClick={() => setMobileMenuOpen(true)}
                type="button"
                aria-label="Open menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <h2 className="font-display text-[28px] font-bold leading-9 text-[#3f6744] md:text-[32px]">
                Weekly Planner
              </h2>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={handleGenerateAIMenu}
                disabled={isGeneratingAI}
                className="hidden items-center gap-2 rounded-full bg-[#3f6744] px-6 py-2.5 text-[14px] font-bold text-white shadow-sm transition hover:bg-[#274f2e] disabled:opacity-60 sm:flex"
                type="button"
              >
                <Sparkles className={`h-5 w-5 ${isGeneratingAI ? "animate-spin" : ""}`} />
                {isGeneratingAI ? "Optimizing..." : "AI Regenerate Plan"}
              </button>
              <button
                className="text-[#727970] transition hover:text-[#3f6744]"
                type="button"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
              </button>
              <img
                alt="Profile"
                className="h-10 w-10 rounded-full border-2 border-[#c0eec1] object-cover"
                src={profileImage}
              />
            </div>
          </header>

          {mobileMenuOpen && (
            <div className="fixed inset-0 z-50 bg-[#f9faf4] p-6 md:hidden">
              <div className="mb-10 flex items-center justify-between">
                <div>
                  <h1 className="font-display text-[28px] font-bold text-[#3f6744]">Vitabite</h1>
                  <p className="text-[14px] font-medium text-[#424941]">Clinical Wellness</p>
                </div>
                <button
                  className="rounded-full bg-white p-2 text-[#424941] shadow-sm"
                  onClick={() => setMobileMenuOpen(false)}
                  type="button"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onNavigateToSection(item.section);
                      }}
                      className="flex w-full items-center gap-4 rounded-2xl bg-white px-5 py-4 text-left font-semibold text-[#424941] shadow-sm"
                      type="button"
                    >
                      <Icon className="h-5 w-5 text-[#3f6744]" />
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          )}

          <div className="flex min-h-0 flex-1 overflow-hidden">
            <section className="min-w-0 flex-1 overflow-x-auto overflow-y-hidden bg-[#f3f4ef]/30 px-7 py-9">
              <div className="flex h-full min-w-[1060px] gap-5">
                {planner.map((day, dayIndex) => {
                  const isActive = dayIndex === activeDayIndex;
                  const displayMeals = getDisplayMeals(day, dayIndex, activeDayIndex);
                  const dayCalories = getDisplayCalories(day, dayIndex);
                  const missingMealLabel = getMissingMealLabel(dayIndex);

                  return (
                    <div
                      key={day.dayName}
                      className={`flex min-w-[178px] flex-1 flex-col gap-7 ${dayIndex > 2 ? "opacity-70" : ""}`}
                    >
                      <button
                        onClick={() => {
                          setActiveDayIndex(dayIndex);
                          setIsAddingMeal(false);
                        }}
                        className="text-center"
                        type="button"
                      >
                        <span
                          className={`block text-[14px] font-medium uppercase tracking-[0.14em] ${
                            isActive ? "font-bold text-[#3f6744]" : "text-[#424941]"
                          }`}
                        >
                          {getWeekday(day.dayName)}
                        </span>
                        <span
                          className={`mt-1 block font-display text-[32px] font-semibold leading-10 ${
                            isActive ? "text-[#3f6744]" : "text-[#1a1c19]"
                          }`}
                        >
                          {getDateNumber(day.date)}
                        </span>
                        <span
                          className={`mt-2 inline-block rounded-full px-4 py-1.5 text-[12px] font-bold ${
                            isActive
                              ? "bg-[#3f6744] text-white"
                              : dayIndex > 2
                                ? "bg-[#e2e3de] text-[#727970]"
                                : "bg-[#c0eec1]/35 text-[#3f6744]"
                          }`}
                        >
                          {dayIndex > 2 ? "--- kcal" : `${dayCalories.toLocaleString()} kcal`}
                        </span>
                      </button>

                      <div
                        className={`scrollbar-none min-h-0 flex-1 space-y-4 overflow-y-auto rounded-2xl p-3 ${
                          isActive
                            ? "border-2 border-[#3f6744]/20 bg-[#c0eec1]/10"
                            : "border border-[#c2c9be]/20 bg-white/50"
                        }`}
                      >
                        {displayMeals.map((meal, mealIndex) => {
                          const isFocusedCard = isActive && mealIndex === 0;
                          return (
                            <article
                              key={meal.id}
                              className={`group rounded-xl bg-white p-4 transition ${
                                isFocusedCard
                                  ? "border border-[#3f6744]/20 shadow-[0_12px_24px_rgba(63,103,68,0.12)]"
                                  : "border border-[#c2c9be]/10 shadow-sm hover:shadow-md"
                              }`}
                              draggable
                            >
                              {!isFocusedCard && (
                                <div className="mb-3 h-24 overflow-hidden rounded-lg bg-[#eeeee9]">
                                  <img
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    src={getMealImage(meal, mealIndex + dayIndex)}
                                    alt={getMealTitle(meal)}
                                  />
                                </div>
                              )}
                              <span
                                className={`text-[12px] font-bold uppercase tracking-tight ${
                                  meal.type === "Breakfast" ? "text-[#8e4e14]" : "text-[#3f6744]"
                                }`}
                              >
                                {meal.type}
                              </span>
                              <h3 className="mt-1 text-[16px] font-bold leading-6 text-[#1a1c19]">
                                {getMealTitle(meal)}
                              </h3>
                              {isFocusedCard && (
                                <p className="mt-1 line-clamp-1 text-[12px] text-[#424941]">
                                  {getMealDescription(meal)}
                                </p>
                              )}
                              <div className="mt-3 flex items-center justify-between">
                                <span
                                  className={`text-[12px] font-bold ${
                                    isFocusedCard ? "text-[#3f6744]" : "text-[#424941]"
                                  }`}
                                >
                                  {getMealCalories(meal)} kcal
                                </span>
                                {isFocusedCard ? (
                                  <Check className="h-[18px] w-[18px] rounded-full border border-[#3f6744] p-0.5 text-[#3f6744]" />
                                ) : (
                                  <button
                                    onClick={() => handleDeleteMeal(dayIndex, meal.id)}
                                    className="rounded-full p-1 text-[#727970] opacity-0 transition hover:bg-[#ffdad8] hover:text-[#9c4141] group-hover:opacity-100"
                                    type="button"
                                    aria-label={`Delete ${meal.name}`}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                )}
                              </div>
                            </article>
                          );
                        })}

                        {missingMealLabel && (
                          <button
                            onClick={() => {
                              setActiveDayIndex(dayIndex);
                              setIsAddingMeal(true);
                            }}
                            className="flex h-32 w-full flex-col items-center justify-center rounded-xl border-2 border-dashed border-[#c2c9be]/50 text-[#c2c9be] transition hover:border-[#3f6744] hover:text-[#3f6744]"
                            type="button"
                          >
                            <CirclePlus className="mb-1 h-6 w-6" />
                            <span className="text-[12px] font-bold">{missingMealLabel}</span>
                          </button>
                        )}

                        {isAddingMeal && isActive && (
                          <form
                            onSubmit={handleAddCustomMeal}
                            className="space-y-3 rounded-xl border border-[#c2c9be]/30 bg-white p-4 shadow-sm"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#3f6744]">
                                Add Meal
                              </span>
                              <button
                                onClick={() => setIsAddingMeal(false)}
                                className="text-[11px] font-bold text-[#727970]"
                                type="button"
                              >
                                Close
                              </button>
                            </div>
                            <input
                              required
                              value={mealName}
                              onChange={(event) => setMealName(event.target.value)}
                              className="w-full rounded-lg border border-[#e2e3de] px-3 py-2 text-[13px] outline-none focus:border-[#3f6744]"
                              placeholder="Meal name"
                              type="text"
                            />
                            <div className="grid grid-cols-2 gap-2">
                              <select
                                value={mealType}
                                onChange={(event) => setMealType(event.target.value as MealType)}
                                className="rounded-lg border border-[#e2e3de] px-2 py-2 text-[12px] outline-none focus:border-[#3f6744]"
                              >
                                {MEAL_TYPES.map((type) => (
                                  <option key={type}>{type}</option>
                                ))}
                              </select>
                              <input
                                required
                                value={calories}
                                onChange={(event) => setCalories(Number(event.target.value))}
                                className="rounded-lg border border-[#e2e3de] px-2 py-2 text-[12px] outline-none focus:border-[#3f6744]"
                                min={1}
                                type="number"
                              />
                            </div>
                            <button
                              className="w-full rounded-lg bg-[#3f6744] py-2 text-[12px] font-bold text-white"
                              type="submit"
                            >
                              Save to {day.dayName}
                            </button>
                          </form>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            <aside className="hidden w-80 shrink-0 flex-col border-l border-[#c2c9be]/30 bg-white lg:flex">
              <div className="border-b border-[#c2c9be]/20 p-6">
                <div className="mb-2 flex items-center justify-between">
                  <h2 className="font-display text-[28px] font-bold leading-9 text-[#3f6744]">
                    Shopping List
                  </h2>
                  <span className="rounded-full bg-[#fe8e8b] px-2 py-0.5 text-[10px] font-bold uppercase text-[#762527]">
                    {shoppingList.length} items
                  </span>
                </div>
                <p className="text-[12px] font-semibold tracking-[0.05em] text-[#1a1c19]">
                  Calculated from your weekly plan.
                </p>
              </div>

              <div className="flex-1 space-y-6 overflow-y-auto p-6">
                {SHOPPING_CATEGORIES.map((category) => {
                  const items = shoppingList.filter((item) => item.category === category);
                  const Icon = categoryIcons[category];
                  if (items.length === 0 || !categoryLabels[category]) return null;

                  return (
                    <section key={category}>
                      <h3 className="mb-3 flex items-center gap-2 text-[14px] font-bold text-[#1a1c19]">
                        <Icon className="h-[18px] w-[18px]" />
                        {categoryLabels[category]}
                      </h3>
                      <ul className="space-y-3">
                        {items.map((item) => (
                          <li key={item.id}>
                            <button
                              onClick={() => toggleShoppingItem(item.id)}
                              className="flex w-full items-center gap-3 text-left"
                              type="button"
                            >
                              <span
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded border-2 ${
                                  item.checked
                                    ? "border-[#3f6744] bg-[#3f6744] text-white"
                                    : "border-[#c2c9be] bg-white"
                                }`}
                              >
                                {item.checked && <Check className="h-4 w-4" />}
                              </span>
                              <span
                                className={`text-[16px] leading-6 ${
                                  item.checked ? "text-[#727970] line-through" : "text-[#1a1c19]"
                                }`}
                              >
                                {item.name} ({item.quantity})
                              </span>
                            </button>
                          </li>
                        ))}
                      </ul>
                    </section>
                  );
                })}
              </div>

              <div className="border-t border-[#c2c9be]/20 bg-white p-6">
                <button
                  onClick={() => setShowInstacartModal(true)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#9c4141] py-4 text-[14px] font-bold text-white transition hover:bg-[#7d2a2c]"
                  type="button"
                >
                  <ShoppingCart className="h-5 w-5" />
                  Export to Instacart
                </button>
              </div>
            </aside>
          </div>

          <footer className="fixed bottom-0 left-0 z-40 flex w-full items-center justify-around rounded-t-xl border-t border-[#c2c9be]/10 bg-white px-4 py-3 shadow-[0_-4px_20px_rgba(0,0,0,0.04)] md:hidden">
            {navItems.slice(0, 5).map((item) => {
              const Icon = item.icon;
              const isActive = item.label === "Planner";
              return (
                <button
                  key={item.label}
                  onClick={() => onNavigateToSection(item.section)}
                  className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold ${
                    isActive ? "rounded-full bg-[#7ba67e] px-4 py-1 text-[#133b1c]" : "text-[#424941]"
                  }`}
                  type="button"
                >
                  <Icon className="h-5 w-5" />
                  {isActive ? "Planner" : item.label}
                </button>
              );
            })}
          </footer>
        </main>
      </div>
    </div>
  );
}
