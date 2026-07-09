import React, { useState } from "react";
import { AppSection, MealItem, MealType, OnboardingData } from "../types";
import { adjustHydration, getMacroTargets, getProgressPercentage } from "../lib/nutrition";
import { MEAL_TYPES } from "../lib/constants";
import {
  Bell,
  CalendarDays,
  ChevronDown,
  CirclePlus,
  Clapperboard,
  ClipboardList,
  Grid2X2,
  HelpCircle,
  LayoutDashboard,
  MoreHorizontal,
  Package,
  ScanLine,
  Search,
  Settings,
  ShieldPlus,
  Sparkles,
  Store,
  Users,
  Utensils,
  X,
} from "lucide-react";

interface DashboardViewProps {
  onboardingData: OnboardingData;
  onNavigateToSection: (section: AppSection) => void;
  todayMeals: MealItem[];
  onAddMeal: (meal: MealItem) => void;
}

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, section: "dashboard" as AppSection },
  { label: "Diary", icon: ClipboardList, section: "dashboard" as AppSection },
  { label: "Planner", icon: CalendarDays, section: "planner" as AppSection },
  { label: "Marketplace", icon: Store, section: "marketplace" as AppSection },
  { label: "Community", icon: Users, section: "marketplace" as AppSection },
  { label: "Studio", icon: Clapperboard, section: "scanner" as AppSection },
];

const mealTimes = ["08:30 AM", "01:15 PM", "04:30 PM", "07:00 PM"];
const weeklyBars = [58, 70, 49, 76, 62, 84, 72];
const weekLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"];

function getMealSummary(meal: MealItem) {
  if (meal.name.toLowerCase().includes("oats")) return "Blueberries, chia seeds, Greek yogurt";
  if (meal.name.toLowerCase().includes("salmon")) return "Quinoa, baby spinach, lemon vinaigrette";
  if (meal.name.toLowerCase().includes("yogurt")) return "Pumpkin seeds, cinnamon, berries";
  if (meal.name.toLowerCase().includes("tofu")) return "Asparagus, sesame glaze, brown rice";
  return `${meal.protein}g protein, ${meal.carbs}g carbs, ${meal.fats}g fats`;
}

export default function DashboardView({
  onboardingData,
  onNavigateToSection,
  todayMeals,
  onAddMeal,
}: DashboardViewProps) {
  const [hydration, setHydration] = useState<number>(2.25);
  const [isAddingMeal, setIsAddingMeal] = useState<boolean>(false);
  const [newMealName, setNewMealName] = useState<string>("");
  const [newMealType, setNewMealType] = useState<MealType>("Breakfast");
  const [newMealCalories, setNewMealCalories] = useState<number>(350);
  const [newMealProtein, setNewMealProtein] = useState<number>(25);
  const [newMealCarbs, setNewMealCarbs] = useState<number>(35);
  const [newMealFats, setNewMealFats] = useState<number>(10);

  const targets = getMacroTargets(onboardingData.goal, onboardingData.preference);
  const totalCaloriesConsumed = todayMeals.reduce((acc, meal) => acc + meal.calories, 0);
  const totalProteinConsumed = todayMeals.reduce((acc, meal) => acc + meal.protein, 0);
  const caloriePercentage = getProgressPercentage(totalCaloriesConsumed, targets.calories);
  const proteinPercentage = getProgressPercentage(totalProteinConsumed, targets.protein);
  const hydrationPercentage = Math.min(100, Math.round((hydration / 3) * 100));
  const ringOffset = 339.292 - (339.292 * caloriePercentage) / 100;

  const handleLogQuickMeal = (event: React.FormEvent) => {
    event.preventDefault();
    if (!newMealName.trim()) return;

    onAddMeal({
      id: `custom-${Date.now()}`,
      name: newMealName,
      type: newMealType,
      calories: Number(newMealCalories),
      protein: Number(newMealProtein),
      carbs: Number(newMealCarbs),
      fats: Number(newMealFats),
    });

    setNewMealName("");
    setIsAddingMeal(false);
  };

  return (
    <div className="min-h-screen bg-[#f9faf4] text-[#1a1c19]">
      <div className="flex min-h-screen">
        <aside className="sticky top-0 hidden h-screen w-[280px] shrink-0 flex-col bg-white px-6 py-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] md:flex">
          <div className="mb-12">
            <button
              className="text-left"
              onClick={() => onNavigateToSection("landing")}
              type="button"
            >
              <h1 className="font-display text-[24px] font-bold leading-8 text-[#3f6744]">Vitabite</h1>
              <p className="text-[14px] font-semibold leading-5 text-[#727970]">Clinical Wellness</p>
            </button>
          </div>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.label === "Dashboard";

              return (
                <button
                  key={item.label}
                  onClick={() => onNavigateToSection(item.section)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-[14px] font-semibold leading-5 transition ${
                    isActive
                      ? "border-r-4 border-[#3f6744] bg-[#f3f4ef] text-[#3f6744]"
                      : "text-[#424941] hover:bg-[#f3f4ef] hover:text-[#3f6744]"
                  }`}
                  type="button"
                >
                  <Icon className="h-5 w-5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="space-y-5">
            <div className="rounded-xl bg-[#f3f4ef] p-4">
              <p className="mb-2 text-[12px] font-bold leading-4 text-[#133b1c]">Unlock insights</p>
              <button
                className="w-full rounded-lg bg-[#3f6744] px-4 py-2 text-[14px] font-bold leading-5 text-white transition hover:bg-[#345638]"
                type="button"
              >
                Upgrade to Pro
              </button>
            </div>
            <div className="space-y-1">
              <button className="flex w-full items-center gap-3 px-4 py-2 text-[14px] font-semibold text-[#424941] hover:text-[#3f6744]" type="button">
                <Settings className="h-5 w-5" />
                Settings
              </button>
              <button className="flex w-full items-center gap-3 px-4 py-2 text-[14px] font-semibold text-[#424941] hover:text-[#3f6744]" type="button">
                <HelpCircle className="h-5 w-5" />
                Support
              </button>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 overflow-hidden">
          <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-4 bg-[#f9faf4]/90 px-4 backdrop-blur md:px-10">
            <div>
              <p className="text-[12px] font-semibold uppercase leading-4 text-[#727970] md:hidden">Vitabite</p>
              <h2 className="font-display text-[22px] font-bold leading-8 text-[#1a1c19] md:text-[24px]">
                Good Morning, Alex
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <label className="hidden h-14 min-w-[260px] items-center gap-3 rounded-full border border-[#e2e3de] bg-[#f3f4ef] px-5 lg:flex">
                <Search className="h-5 w-5 text-[#727970]" />
                <input
                  className="w-full border-0 bg-transparent p-0 text-[14px] font-semibold text-[#1a1c19] outline-none placeholder:text-[#1a1c19]"
                  placeholder="Search data..."
                  type="search"
                />
              </label>
              <button className="relative rounded-full p-2 text-[#424941] hover:bg-[#f3f4ef]" type="button" aria-label="Notifications">
                <Bell className="h-5 w-5" />
                <span className="absolute right-2 top-1.5 h-2 w-2 rounded-full bg-[#9c4141]" />
              </button>
              <img
                alt="Alex profile"
                className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm"
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=160"
              />
            </div>
          </header>

          <div className="mx-auto max-w-[960px] px-4 pb-12 pt-6 md:px-10">
            <section className="mb-6 flex flex-wrap gap-4">
              <button
                onClick={() => onNavigateToSection("scanner")}
                className="flex items-center gap-2 rounded-xl bg-[#3f6744] px-6 py-3 text-[14px] font-bold leading-5 text-white shadow-sm transition hover:bg-[#345638]"
                type="button"
              >
                <ScanLine className="h-5 w-5" />
                Scan Food
              </button>
              <button
                onClick={() => setIsAddingMeal(true)}
                className="flex items-center gap-2 rounded-xl border border-[#e2e3de] bg-white px-6 py-3 text-[14px] font-bold leading-5 text-[#1a1c19] shadow-sm transition hover:bg-[#f3f4ef]"
                type="button"
              >
                <CirclePlus className="h-5 w-5" />
                Log Meal
              </button>
              <button
                onClick={() => onNavigateToSection("marketplace")}
                className="flex items-center gap-2 rounded-xl border border-[#e2e3de] bg-white px-6 py-3 text-[14px] font-bold leading-5 text-[#1a1c19] shadow-sm transition hover:bg-[#f3f4ef]"
                type="button"
              >
                <ShieldPlus className="h-5 w-5 text-[#8e4e14]" />
                Book Expert
              </button>
            </section>

            <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:col-span-8">
                <article className="flex min-h-[220px] flex-col items-center justify-between rounded-2xl bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
                  <div className="relative flex h-32 w-32 items-center justify-center">
                    <svg className="h-full w-full" viewBox="0 0 128 128">
                      <circle cx="64" cy="64" r="54" fill="transparent" stroke="#eeeee9" strokeWidth="8" />
                      <circle
                        cx="64"
                        cy="64"
                        r="54"
                        fill="transparent"
                        stroke="#3f6744"
                        strokeDasharray="339.292"
                        strokeDashoffset={ringOffset}
                        strokeLinecap="round"
                        strokeWidth="8"
                        style={{ transform: "rotate(-90deg)", transformOrigin: "50% 50%" }}
                      />
                    </svg>
                    <div className="absolute flex flex-col items-center">
                      <span className="font-display text-[24px] font-bold leading-8">{totalCaloriesConsumed.toLocaleString()}</span>
                      <span className="text-[12px] font-bold leading-4 text-[#424941]">/ {targets.calories.toLocaleString()} kcal</span>
                    </div>
                  </div>
                  <h3 className="text-center text-[14px] font-bold leading-5">Calories Consumed</h3>
                </article>

                <article className="rounded-2xl bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
                  <div className="mb-6 flex items-start justify-between">
                    <span className="rounded-lg bg-[#ffdcc4] p-3 text-[#8e4e14]">
                      <Package className="h-5 w-5" />
                    </span>
                    <span className="text-[12px] font-bold leading-4 text-[#424941]">{hydrationPercentage}%</span>
                  </div>
                  <p className="mb-1 text-[14px] font-semibold leading-5 text-[#424941]">Hydration</p>
                  <h3 className="mb-4 font-display text-[24px] font-bold leading-8">
                    {hydration.toFixed(2)}L <span className="text-[14px] font-medium leading-5">/ 3L</span>
                  </h3>
                  <div className="mb-5 h-2 overflow-hidden rounded-full bg-[#f3f4ef]">
                    <div className="h-full rounded-full bg-[#d78a4b]" style={{ width: `${hydrationPercentage}%` }} />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => setHydration((current) => adjustHydration(current, -0.25))}
                      className="rounded-lg border border-[#e2e3de] py-2 text-[12px] font-bold text-[#424941] hover:bg-[#f3f4ef]"
                      type="button"
                    >
                      -0.25L
                    </button>
                    <button
                      onClick={() => setHydration((current) => adjustHydration(current, 0.25))}
                      className="rounded-lg border border-[#e2e3de] py-2 text-[12px] font-bold text-[#424941] hover:bg-[#f3f4ef]"
                      type="button"
                    >
                      +0.25L
                    </button>
                  </div>
                </article>

                <article className="rounded-2xl bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.04)]">
                  <div className="mb-6 flex items-start justify-between">
                    <span className="rounded-lg bg-[#c0eec1] p-3 text-[#133b1c]">
                      <Utensils className="h-5 w-5" />
                    </span>
                    <span className="text-[12px] font-bold leading-4 text-[#424941]">Daily Goal</span>
                  </div>
                  <p className="mb-1 text-[14px] font-semibold leading-5 text-[#424941]">Protein</p>
                  <h3 className="mb-4 font-display text-[24px] font-bold leading-8">
                    {totalProteinConsumed}g <span className="text-[14px] font-medium leading-5">/ {targets.protein}g</span>
                  </h3>
                  <div className="h-2 overflow-hidden rounded-full bg-[#f3f4ef]">
                    <div className="h-full rounded-full bg-[#7ba67e]" style={{ width: `${proteinPercentage}%` }} />
                  </div>
                </article>
              </div>

              <aside className="rounded-2xl bg-[#3f6744] p-8 text-white shadow-[0_4px_20px_rgba(0,0,0,0.04)] lg:col-span-4">
                <div className="mb-7 flex items-center gap-2 text-[12px] font-bold uppercase leading-4">
                  <Sparkles className="h-5 w-5" />
                  Vitabite AI
                </div>
                <h3 className="font-display text-[24px] font-bold leading-8">
                  You're {Math.max(0, targets.protein - totalProteinConsumed)}g short on protein today
                </h3>
                <p className="mt-5 text-[16px] font-semibold leading-6 text-white/85">
                  Based on your planned evening snack, adding a handful of almonds or a scoop of whey would optimize your recovery for tomorrow's morning run.
                </p>
                <button
                  onClick={() => onNavigateToSection("planner")}
                  className="mt-7 rounded-lg bg-white px-6 py-3 text-[14px] font-bold leading-5 text-[#3f6744] transition hover:bg-[#f3f4ef]"
                  type="button"
                >
                  Adjust Meal Plan
                </button>
              </aside>
            </section>

            <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <article className="rounded-2xl bg-white p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] lg:col-span-4">
                <div className="mb-8 flex items-center justify-between">
                  <h3 className="font-display text-[24px] font-bold leading-8">Today's Meals</h3>
                  <button className="rounded-full p-1 text-[#3f6744] hover:bg-[#f3f4ef]" type="button" aria-label="Meal options">
                    <MoreHorizontal className="h-5 w-5" />
                  </button>
                </div>

                <div className="relative space-y-8 before:absolute before:left-[11px] before:top-3 before:h-[calc(100%-1.5rem)] before:w-px before:bg-[#e2e3de]">
                  {todayMeals.slice(0, 4).map((meal, index) => (
                    <div className="relative flex gap-5" key={meal.id}>
                      <span className={`mt-1 h-4 w-4 shrink-0 rounded-full border-4 border-white ${index < 2 ? "bg-[#3f6744]" : "bg-[#c2c9be]"}`} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-3">
                          <h4 className="text-[14px] font-bold leading-5">{meal.name}</h4>
                          <span className="text-right text-[12px] font-bold leading-4 text-[#424941]">{mealTimes[index] ?? "05:30 PM"}</span>
                        </div>
                        <p className="mt-1 text-[12px] font-bold leading-4 text-[#424941]">{getMealSummary(meal)}</p>
                        {index < 2 ? (
                          <span className="mt-2 inline-flex rounded bg-[#eeeee9] px-2 py-1 text-[10px] font-bold uppercase leading-3 text-[#424941]">Logged</span>
                        ) : (
                          <button className="mt-3 text-[12px] font-bold leading-4 text-[#3f6744]" onClick={() => setIsAddingMeal(true)} type="button">
                            Log now
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </article>

              <article className="rounded-2xl bg-white p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] lg:col-span-8">
                <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <h3 className="font-display text-[24px] font-bold leading-8">Weekly Caloric Balance</h3>
                    <p className="text-[14px] font-semibold leading-5 text-[#424941]">Consistency is up 12% from last week</p>
                  </div>
                  <button className="inline-flex items-center gap-1 self-start rounded-lg bg-[#f3f4ef] px-4 py-2 text-[12px] font-bold leading-4 text-[#1a1c19]" type="button">
                    Last 7 Days
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex h-[250px] items-end gap-4 pt-4">
                  {weeklyBars.map((height, index) => (
                    <div className="flex flex-1 flex-col items-center gap-3" key={weekLabels[index]}>
                      <div className="flex h-[190px] w-full items-end justify-center rounded-lg bg-[#f9faf4] px-2">
                        <div
                          className={`w-full max-w-[44px] rounded-t-lg ${index === weeklyBars.length - 1 ? "bg-[#3f6744]" : "bg-[#c0eec1]"}`}
                          style={{ height: `${height}%` }}
                        />
                      </div>
                      <span className="text-[12px] font-bold leading-4 text-[#424941]">{weekLabels[index]}</span>
                    </div>
                  ))}
                </div>
              </article>
            </section>

            <section className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="rounded-2xl bg-[#ffdad8] p-6">
                <p className="text-[12px] font-bold uppercase leading-4 text-[#762527]">Recovery protocol</p>
                <h3 className="mt-2 font-display text-[22px] font-bold leading-8">Evening snack window</h3>
                <p className="mt-2 text-[14px] font-semibold leading-5 text-[#424941]">Best intake is between 7:00 PM and 8:15 PM.</p>
              </div>
              <div className="rounded-2xl bg-[#ffdcc4] p-6">
                <p className="text-[12px] font-bold uppercase leading-4 text-[#532800]">Active protocol</p>
                <h3 className="mt-2 font-display text-[22px] font-bold leading-8">{onboardingData.goal}</h3>
                <p className="mt-2 text-[14px] font-semibold leading-5 text-[#424941]">{onboardingData.preference} nutrition preference</p>
              </div>
            </section>
          </div>
        </main>
      </div>

      {isAddingMeal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1a1c19]/45 p-4 backdrop-blur-sm">
          <form onSubmit={handleLogQuickMeal} className="w-full max-w-md rounded-2xl bg-white p-6 shadow-[0_12px_32px_rgba(0,0,0,0.08)]">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-display text-[24px] font-bold leading-8">Log Meal</h3>
              <button className="rounded-full p-2 text-[#424941] hover:bg-[#f3f4ef]" onClick={() => setIsAddingMeal(false)} type="button" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-[12px] font-bold uppercase leading-4 text-[#424941]">Meal Name</span>
                <input
                  className="w-full rounded-lg border border-[#e2e3de] bg-white px-4 py-3 text-[14px] outline-none focus:border-[#3f6744]"
                  onChange={(event) => setNewMealName(event.target.value)}
                  placeholder="e.g. Greek yogurt and almonds"
                  required
                  type="text"
                  value={newMealName}
                />
              </label>

              <div className="grid grid-cols-2 gap-4">
                <label className="block">
                  <span className="mb-2 block text-[12px] font-bold uppercase leading-4 text-[#424941]">Meal Period</span>
                  <select
                    className="w-full rounded-lg border border-[#e2e3de] bg-white px-4 py-3 text-[14px] outline-none focus:border-[#3f6744]"
                    onChange={(event) => setNewMealType(event.target.value as MealType)}
                    value={newMealType}
                  >
                    {MEAL_TYPES.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="mb-2 block text-[12px] font-bold uppercase leading-4 text-[#424941]">Calories</span>
                  <input className="w-full rounded-lg border border-[#e2e3de] bg-white px-4 py-3 text-[14px] outline-none focus:border-[#3f6744]" onChange={(event) => setNewMealCalories(Number(event.target.value))} required type="number" value={newMealCalories} />
                </label>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <label className="block">
                  <span className="mb-2 block text-[12px] font-bold uppercase leading-4 text-[#424941]">Protein</span>
                  <input className="w-full rounded-lg border border-[#e2e3de] bg-white px-3 py-3 text-[14px] outline-none focus:border-[#3f6744]" onChange={(event) => setNewMealProtein(Number(event.target.value))} required type="number" value={newMealProtein} />
                </label>
                <label className="block">
                  <span className="mb-2 block text-[12px] font-bold uppercase leading-4 text-[#424941]">Carbs</span>
                  <input className="w-full rounded-lg border border-[#e2e3de] bg-white px-3 py-3 text-[14px] outline-none focus:border-[#3f6744]" onChange={(event) => setNewMealCarbs(Number(event.target.value))} required type="number" value={newMealCarbs} />
                </label>
                <label className="block">
                  <span className="mb-2 block text-[12px] font-bold uppercase leading-4 text-[#424941]">Fats</span>
                  <input className="w-full rounded-lg border border-[#e2e3de] bg-white px-3 py-3 text-[14px] outline-none focus:border-[#3f6744]" onChange={(event) => setNewMealFats(Number(event.target.value))} required type="number" value={newMealFats} />
                </label>
              </div>
            </div>

            <button className="mt-6 w-full rounded-lg bg-[#3f6744] py-3 text-[14px] font-bold leading-5 text-white hover:bg-[#345638]" type="submit">
              Add to Diary
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
