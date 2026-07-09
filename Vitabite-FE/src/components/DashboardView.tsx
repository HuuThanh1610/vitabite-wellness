import React, { useState } from "react";
import { AppSection, MealItem, MealType, OnboardingData } from "../types";
import { adjustHydration, getHydrationFillPercent, getMacroTargets, getProgressPercentage } from "../lib/nutrition";
import { MEAL_TYPES } from "../lib/constants";
import { Droplet, Clock, Plus, AlertCircle, Flame, Sparkles, ChevronRight } from "lucide-react";

interface DashboardViewProps {
  onboardingData: OnboardingData;
  onNavigateToSection: (section: AppSection) => void;
  todayMeals: MealItem[];
  onAddMeal: (meal: MealItem) => void;
}

export default function DashboardView({
  onboardingData,
  onNavigateToSection,
  todayMeals,
  onAddMeal,
}: DashboardViewProps) {
  const [hydration, setHydration] = useState<number>(2.25);
  const [isAddingMeal, setIsAddingMeal] = useState<boolean>(false);
  
  // States for adding a custom meal
  const [newMealName, setNewMealName] = useState<string>("");
  const [newMealType, setNewMealType] = useState<MealType>("Breakfast");
  const [newMealCalories, setNewMealCalories] = useState<number>(350);
  const [newMealProtein, setNewMealProtein] = useState<number>(25);
  const [newMealCarbs, setNewMealCarbs] = useState<number>(35);
  const [newMealFats, setNewMealFats] = useState<number>(10);

  const {
    calories: totalCaloriesTarget,
    protein: totalProteinTarget,
    carbs: totalCarbsTarget,
    fats: totalFatsTarget,
  } = getMacroTargets(onboardingData.goal, onboardingData.preference);

  const totalCaloriesConsumed = todayMeals.reduce((acc, m) => acc + m.calories, 0);
  const totalProteinConsumed = todayMeals.reduce((acc, m) => acc + m.protein, 0);
  const totalCarbsConsumed = todayMeals.reduce((acc, m) => acc + m.carbs, 0);
  const totalFatsConsumed = todayMeals.reduce((acc, m) => acc + m.fats, 0);

  const caloriePercentage = getProgressPercentage(totalCaloriesConsumed, totalCaloriesTarget);
  const proteinPercentage = getProgressPercentage(totalProteinConsumed, totalProteinTarget);

  const handleLogQuickMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMealName.trim()) return;

    onAddMeal({
      id: "custom-" + Date.now(),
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

  const incrementHydration = () => {
    setHydration((current) => adjustHydration(current, 0.25));
  };

  const decrementHydration = () => {
    setHydration((current) => adjustHydration(current, -0.25));
  };

  return (
    <div id="dashboard-view-root" className="space-y-8 pb-16">
      {/* Upper Welcome Header */}
      <div id="dashboard-welcome-header" className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-neutral-900/20 border border-neutral-900 rounded-3xl p-6 md:p-8">
        <div>
          <span className="font-mono text-amber-500 text-[10px] tracking-widest uppercase block mb-1">Metabolic Workspace</span>
          <h1 className="text-2xl md:text-3xl font-display font-extrabold text-white tracking-tight">Good Morning, Alex</h1>
          <p className="text-neutral-400 text-xs md:text-sm mt-1">
            Active goal: <span className="text-neutral-200 font-semibold">{onboardingData.goal}</span> ({onboardingData.preference} protocol)
          </p>
        </div>
        <div className="flex gap-3 shrink-0">
          <button 
            onClick={() => onNavigateToSection("scanner")}
            className="bg-amber-500 hover:bg-amber-400 text-neutral-950 px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer"
          >
            <Plus className="w-4 h-4" /> Scan Food
          </button>
          <button 
            onClick={() => setIsAddingMeal(true)}
            className="bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-800 px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer"
          >
            <Clock className="w-4 h-4" /> Log Meal
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div id="dashboard-kpi-grid" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Caloric Circle Progress */}
        <div className="bg-neutral-900/35 border border-neutral-900 rounded-3xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute top-4 left-4 font-mono text-[9px] text-neutral-500 uppercase tracking-widest">Calories Consumed</div>
          <div className="relative w-36 h-36 flex items-center justify-center my-4">
            {/* SVG Progress Ring */}
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r="64"
                className="stroke-neutral-800"
                strokeWidth="8"
                fill="transparent"
              />
              <circle
                cx="72"
                cy="72"
                r="64"
                className="stroke-amber-500 transition-all duration-500"
                strokeWidth="8"
                fill="transparent"
                strokeDasharray={402}
                strokeDashoffset={402 - (402 * caloriePercentage) / 100}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-2xl font-extrabold text-white">{totalCaloriesConsumed}</span>
              <span className="text-neutral-500 text-[10px] font-mono mt-0.5">/ {totalCaloriesTarget} kcal</span>
            </div>
          </div>
          <span className="text-xs text-neutral-400 mt-2 font-medium">{caloriePercentage}% of Daily Biomarker Intake</span>
        </div>

        {/* Hydration with wave tracker */}
        <div className="bg-neutral-900/35 border border-neutral-900 rounded-3xl p-6 flex flex-col justify-between relative overflow-hidden">
          <div className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest mb-4">Hydration Protocol</div>
          
          <div className="flex items-center gap-6 my-auto">
            <div className="relative w-16 h-24 bg-neutral-950 border border-neutral-800 rounded-2xl overflow-hidden flex flex-col justify-end">
              <div 
                className="bg-blue-500/30 border-t border-blue-400 w-full transition-all duration-500 relative flex items-center justify-center"
                style={{ height: `${getHydrationFillPercent(hydration)}%` }}
              >
                <Droplet className="w-5 h-5 text-blue-400 absolute opacity-70" />
              </div>
            </div>
            <div>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-extrabold text-white">{hydration}L</span>
                <span className="text-neutral-500 text-xs font-mono">/ 3.00L</span>
              </div>
              <p className="text-neutral-500 text-xs leading-relaxed mt-2">
                Keeping fluid balance optimizes blood viscosity and cellular nutrient transport rate.
              </p>
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <button 
              onClick={decrementHydration} 
              className="flex-1 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 py-1.5 rounded-lg text-xs font-mono text-neutral-400 hover:text-white cursor-pointer"
            >
              - 0.25L
            </button>
            <button 
              onClick={incrementHydration} 
              className="flex-1 bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 py-1.5 rounded-lg text-xs font-mono text-neutral-400 hover:text-white cursor-pointer"
            >
              + 0.25L
            </button>
          </div>
        </div>

        {/* Macros Breakdown */}
        <div className="bg-neutral-900/35 border border-neutral-900 rounded-3xl p-6 flex flex-col justify-between relative">
          <div className="font-mono text-[9px] text-neutral-500 uppercase tracking-widest mb-4">Macronutrient Compensation</div>
          
          <div className="space-y-4">
            {/* Protein bar */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1.5">
                <span className="text-neutral-400">PROTEIN</span>
                <span className="text-white font-bold">{totalProteinConsumed}g <span className="text-neutral-500 text-[10px]">/ {totalProteinTarget}g</span></span>
              </div>
              <div className="w-full bg-neutral-950 h-2.5 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full transition-all duration-500" style={{ width: `${proteinPercentage}%` }} />
              </div>
            </div>

            {/* Carbs bar */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1.5">
                <span className="text-neutral-400">CARBOHYDRATES</span>
                <span className="text-white font-bold">{totalCarbsConsumed}g <span className="text-neutral-500 text-[10px]">/ {totalCarbsTarget}g</span></span>
              </div>
              <div className="w-full bg-neutral-950 h-2.5 rounded-full overflow-hidden">
                <div className="bg-amber-200 h-full transition-all duration-500" style={{ width: `${Math.min(100, (totalCarbsConsumed / totalCarbsTarget) * 100)}%` }} />
              </div>
            </div>

            {/* Fats bar */}
            <div>
              <div className="flex justify-between text-xs font-mono mb-1.5">
                <span className="text-neutral-400">LIPIDS (FATS)</span>
                <span className="text-white font-bold">{totalFatsConsumed}g <span className="text-neutral-500 text-[10px]">/ {totalFatsTarget}g</span></span>
              </div>
              <div className="w-full bg-neutral-950 h-2.5 rounded-full overflow-hidden">
                <div className="bg-neutral-700 h-full transition-all duration-500" style={{ width: `${Math.min(100, (totalFatsConsumed / totalFatsTarget) * 100)}%` }} />
              </div>
            </div>
          </div>

          <div className="text-[10px] text-neutral-500 font-mono flex items-center gap-1.5 mt-4">
            <AlertCircle className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>Target adjusted for {onboardingData.goal}</span>
          </div>
        </div>
      </div>

      {/* Adding Meal Form Modal/Drawer simulated */}
      {isAddingMeal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50">
          <form onSubmit={handleLogQuickMeal} className="bg-neutral-950 border border-neutral-800 rounded-3xl p-8 max-w-md w-full space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-white">Log Nutrition Entry</h3>
              <button 
                type="button" 
                onClick={() => setIsAddingMeal(false)}
                className="text-xs font-mono text-neutral-500 hover:text-white"
              >
                CANCEL
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-xs font-mono text-neutral-500 block mb-1">Meal Name</label>
                <input 
                  type="text" 
                  required
                  value={newMealName}
                  onChange={(e) => setNewMealName(e.target.value)}
                  placeholder="e.g. Scrambled Egg Whites" 
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-mono text-neutral-500 block mb-1">Meal Period</label>
                  <select 
                    value={newMealType}
                    onChange={(e) => setNewMealType(e.target.value as MealType)}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-amber-500"
                  >
                    {MEAL_TYPES.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-mono text-neutral-500 block mb-1">Calories (kcal)</label>
                  <input 
                    type="number" 
                    required
                    value={newMealCalories}
                    onChange={(e) => setNewMealCalories(Number(e.target.value))}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="text-xs font-mono text-neutral-500 block mb-1">Protein (g)</label>
                  <input 
                    type="number" 
                    required
                    value={newMealProtein}
                    onChange={(e) => setNewMealProtein(Number(e.target.value))}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-neutral-500 block mb-1">Carbs (g)</label>
                  <input 
                    type="number" 
                    required
                    value={newMealCarbs}
                    onChange={(e) => setNewMealCarbs(Number(e.target.value))}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
                <div>
                  <label className="text-xs font-mono text-neutral-500 block mb-1">Fats (g)</label>
                  <input 
                    type="number" 
                    required
                    value={newMealFats}
                    onChange={(e) => setNewMealFats(Number(e.target.value))}
                    className="w-full bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs text-white"
                  />
                </div>
              </div>
            </div>

            <button type="submit" className="w-full bg-amber-500 text-neutral-950 font-bold py-3 rounded-xl hover:bg-amber-400 transition text-sm">
              Commit Entry to Diary
            </button>
          </form>
        </div>
      )}

      {/* Main Row: Timeline & Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Side: Timeline of Today's Meals */}
        <div className="lg:col-span-7 bg-neutral-900/15 border border-neutral-900 rounded-3xl p-6 md:p-8 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-lg font-display font-bold text-white">Today's Meals Timeline</h3>
              <p className="text-neutral-500 text-xs">Chronological caloric consumption log</p>
            </div>
            <span className="text-xs font-mono bg-neutral-900 border border-neutral-800 text-neutral-400 px-3 py-1.5 rounded-full">
              {todayMeals.length} Entries
            </span>
          </div>

          <div className="relative border-l border-neutral-800 ml-4 pl-6 space-y-6">
            {todayMeals.map((meal) => (
              <div key={meal.id} className="relative group">
                {/* Visual marker */}
                <div className="absolute -left-[31px] top-1 bg-neutral-950 p-1.5 rounded-full border border-neutral-800 group-hover:border-amber-500 transition">
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                </div>
                <div className="flex items-start justify-between bg-neutral-900/40 hover:bg-neutral-900/60 border border-neutral-900/50 rounded-2xl p-4 transition">
                  <div className="space-y-1">
                    <span className="font-mono text-[9px] text-amber-500 uppercase tracking-widest block">{meal.type}</span>
                    <h4 className="font-bold text-white text-sm">{meal.name}</h4>
                    <div className="flex items-center gap-3 text-xs font-mono text-neutral-500 pt-1">
                      <span>P: {meal.protein}g</span>
                      <span>C: {meal.carbs}g</span>
                      <span>F: {meal.fats}g</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-extrabold text-white block">{meal.calories} kcal</span>
                    <span className="text-[10px] font-mono text-neutral-500">cellular index</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Smart Advices & Caloric Balance chart */}
        <div className="lg:col-span-5 space-y-6">
          
          {/* Streak Card */}
          <div className="bg-gradient-to-br from-amber-500/10 to-transparent border border-amber-500/20 rounded-3xl p-6 flex justify-between items-center relative overflow-hidden">
            <div>
              <span className="font-mono text-amber-500 text-[9px] uppercase tracking-wider block mb-1">Consistency Tracker</span>
              <h3 className="text-xl font-display font-bold text-white">12 Day Streak</h3>
              <p className="text-neutral-400 text-xs mt-1">Consistency triggers insulin baseline stabilizer receptors.</p>
            </div>
            <div className="bg-amber-500/20 text-amber-500 p-4 rounded-2xl border border-amber-500/30">
              <Flame className="w-8 h-8 animate-pulse" />
            </div>
          </div>

          {/* AI Clinical Advice */}
          <div className="bg-neutral-900/35 border border-neutral-900 rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2.5 text-amber-500">
              <Sparkles className="w-5 h-5 shrink-0" />
              <h4 className="font-bold text-sm text-white">Vitabite AI Advisor</h4>
            </div>
            <p className="text-neutral-400 text-xs leading-relaxed">
              {totalProteinConsumed < 120 ? (
                "You are currently short on protein density today by approximately 20g. To ensure optimal myofibrillar recovery, we suggest logging a afternoon snack of 1.5 cups of organic non-fat Greek yogurt with raw pumpkin seeds."
              ) : (
                "Excellent work! Your clinical protein and carbohydrate compensation protocol is perfectly on target. Your glycemic load has remained linear with zero blood glucose spike indicators."
              )}
            </p>
            <div className="border-t border-neutral-900/80 pt-3">
              <button 
                onClick={() => onNavigateToSection("marketplace")}
                className="text-[11px] font-mono text-amber-500 hover:text-amber-400 flex items-center gap-1 cursor-pointer"
              >
                CONSULT EXPERT FOR BLUEPRINT <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Weekly Caloric Balance bar chart */}
          <div className="bg-neutral-900/15 border border-neutral-900 rounded-3xl p-6 space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Weekly Biomarker Balance</h4>
              <span className="text-[10px] font-mono text-emerald-400 font-bold">BALANCED (-140 kcal avg)</span>
            </div>
            <div className="h-28 flex items-end justify-between gap-2.5 pt-4">
              {[
                { day: "Mon", kcal: -120 },
                { day: "Tue", kcal: +40 },
                { day: "Wed", kcal: -210 },
                { day: "Thu", kcal: -180 },
                { day: "Fri", kcal: +90 },
                { day: "Sat", kcal: -300 },
                { day: "Sun", kcal: 0 }
              ].map((item, index) => {
                const isPositive = item.kcal > 0;
                const heightPercentage = Math.max(15, Math.min(100, Math.abs(item.kcal) / 3));
                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full relative h-16 flex items-end justify-center">
                      <div 
                        className={`w-full rounded-md transition-all duration-500 ${
                          isPositive 
                            ? "bg-red-500/25 border-b border-red-500" 
                            : item.kcal === 0 
                              ? "bg-neutral-800 h-1" 
                              : "bg-emerald-500/25 border-b border-emerald-500"
                        }`}
                        style={{ height: `${heightPercentage}%` }}
                        title={`${item.kcal} kcal`}
                      />
                    </div>
                    <span className="text-[9px] font-mono text-neutral-500">{item.day}</span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
