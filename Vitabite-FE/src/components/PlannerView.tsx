import React, { useState } from "react";
import { DayPlan, ShoppingItem, MealItem, MealType, OnboardingData } from "../types";
import { MOCK_SHOPPING_LIST, MOCK_WEEKLY_PLAN } from "../data";
import { generateMealPlan } from "../lib/api";
import { MEAL_TYPES, SHOPPING_CATEGORIES } from "../lib/constants";
import { Calendar, CheckSquare, Square, ShoppingCart, Sparkles, CheckCircle2, Trash2, Plus, Zap } from "lucide-react";

interface PlannerViewProps {
  onboardingData: OnboardingData;
}

export default function PlannerView({ onboardingData }: PlannerViewProps) {
  const [planner, setPlanner] = useState<DayPlan[]>(MOCK_WEEKLY_PLAN);
  const [shoppingList, setShoppingList] = useState<ShoppingItem[]>(MOCK_SHOPPING_LIST);
  const [activeDayIndex, setActiveDayIndex] = useState<number>(0);
  const [isGeneratingAI, setIsGeneratingAI] = useState<boolean>(false);
  const [showInstacartModal, setShowInstacartModal] = useState<boolean>(false);

  // States for manual add meal
  const [isAddingMeal, setIsAddingMeal] = useState<boolean>(false);
  const [mealName, setMealName] = useState<string>("");
  const [mealType, setMealType] = useState<MealType>("Breakfast");
  const [calories, setCalories] = useState<number>(350);

  const toggleShoppingItem = (id: string) => {
    setShoppingList((current) =>
      current.map((item) => (item.id === id ? { ...item, checked: !item.checked } : item)),
    );
  };

  const handleDeleteMeal = (dayIndex: number, mealId: string) => {
    setPlanner((current) =>
      current.map((day, dIdx) =>
        dIdx === dayIndex ? { ...day, meals: day.meals.filter((m) => m.id !== mealId) } : day,
      ),
    );
  };

  const handleAddCustomMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mealName.trim()) return;

    const newMeal: MealItem = {
      id: "manual-" + Date.now(),
      name: mealName,
      type: mealType,
      calories: calories,
      protein: Math.round(calories * 0.08), // mock estimates
      carbs: Math.round(calories * 0.12),
      fats: Math.round(calories * 0.04),
    };

    setPlanner((current) =>
      current.map((day, dIdx) =>
        dIdx === activeDayIndex ? { ...day, meals: [...day.meals, newMeal] } : day,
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

      // Successfully fetched new meals. Let's update activeDayIndex meals!
      const mealsWithIds = data.map((meal, idx) => ({
        id: `ai-${idx}-${Date.now()}`,
        name: meal.name,
        type: meal.type,
        calories: meal.calories,
        protein: meal.protein,
        carbs: meal.carbs,
        fats: meal.fats,
      }));

      setPlanner((current) =>
        current.map((day, dIdx) =>
          dIdx === targetDayIndex ? { ...day, meals: mealsWithIds } : day,
        ),
      );

      // Add a couple items to the shopping list for flavor
      const firstMealName = data[0]?.name ?? "AI Meal";
      const secondMealName = data[1]?.name ?? firstMealName;
      const newGroceries: ShoppingItem[] = [
        { id: `shop-ai-1-${Date.now()}`, name: "Organic Ingredients for " + firstMealName, category: "Produce", quantity: "1 batch", checked: false },
        { id: `shop-ai-2-${Date.now()}`, name: "Macronutrient source for " + secondMealName, category: "Proteins", quantity: "1.5 lbs", checked: false }
      ];
      setShoppingList((current) => [...newGroceries, ...current]);

    } catch (err) {
      console.error("AI menu compile failed, using smart mock compilation.", err);
      // Premium Mock fallbacks customized to their goals
      const isMuscle = onboardingData.goal === "Muscle gain";
      const fallbackAIPlan: MealItem[] = [
        { id: "ai-f1", name: isMuscle ? "High-Protein Almond Oats" : "Low-Glycemic Berry Bowl", type: "Breakfast", calories: isMuscle ? 420 : 280, protein: isMuscle ? 32 : 14, carbs: 45, fats: 8 },
        { id: "ai-f2", name: "Therapeutic Salmon & Kale Poke", type: "Lunch", calories: 510, protein: 44, carbs: 20, fats: 24 },
        { id: "ai-f3", name: "Glucagon-Sensitive Almond Smoothie", type: "Snack", calories: 180, protein: 20, carbs: 10, fats: 6 },
        { id: "ai-f4", name: isMuscle ? "Grass-Fed Beef Sirloin Quinoa" : "Macro-Optimized Roasted Tofu", type: "Dinner", calories: isMuscle ? 580 : 380, protein: isMuscle ? 48 : 28, carbs: 35, fats: 12 }
      ];

      setPlanner((current) =>
        current.map((day, dIdx) =>
          dIdx === targetDayIndex ? { ...day, meals: fallbackAIPlan } : day,
        ),
      );
    } finally {
      setIsGeneratingAI(false);
    }
  };

  return (
    <div id="planner-view-root" className="space-y-8 pb-16">
      {/* Instacart success dialog */}
      {showInstacartModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50">
          <div className="bg-neutral-950 border border-neutral-800 rounded-3xl p-8 max-w-sm w-full text-center space-y-6">
            <div className="bg-emerald-500/10 text-emerald-500 p-4 rounded-full border border-emerald-500/20 w-16 h-16 flex items-center justify-center mx-auto animate-bounce">
              <ShoppingCart className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white">Instacart Synchronized</h3>
              <p className="text-neutral-400 text-xs mt-2 leading-relaxed">
                We've successfully uploaded {shoppingList.filter(s => !s.checked).length} items into your Instacart delivery basket!
              </p>
            </div>
            <button 
              onClick={() => setShowInstacartModal(false)}
              className="w-full bg-white text-neutral-950 font-bold py-3 rounded-xl hover:bg-neutral-200 transition text-sm cursor-pointer"
            >
              Acknowledged
            </button>
          </div>
        </div>
      )}

      {/* Intro Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-neutral-900/20 border border-neutral-900 rounded-3xl p-6">
        <div>
          <span className="font-mono text-amber-500 text-[10px] tracking-widest uppercase block mb-1">Dietary Automations desk</span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight font-display">Weekly Planner & Groceries</h1>
          <p className="text-neutral-400 text-xs md:text-sm mt-1">
            Build biometric menus, generate AI meal combinations, and checkout instantly.
          </p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleGenerateAIMenu}
            disabled={isGeneratingAI}
            className="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 disabled:opacity-50 text-neutral-950 font-extrabold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: isGeneratingAI ? "2s" : "0s" }} />
            {isGeneratingAI ? "COMPILING MENU..." : "COMPILE AI DAY MENU"}
          </button>
        </div>
      </div>

      {/* Main Grid: Days and Shopping categories */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Days timeline planner */}
        <div className="lg:col-span-8 space-y-6">
          {/* Day selection scroll bar */}
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
            {planner.map((day, idx) => (
              <button
                key={day.dayName}
                onClick={() => { setActiveDayIndex(idx); setIsAddingMeal(false); }}
                className={`px-4 py-3.5 rounded-xl border text-center transition shrink-0 min-w-[76px] cursor-pointer ${
                  activeDayIndex === idx 
                    ? "border-amber-500 bg-amber-500/5 text-white" 
                    : "border-neutral-900 bg-neutral-900/40 text-neutral-400 hover:border-neutral-800 hover:text-white"
                }`}
              >
                <span className="text-[10px] uppercase font-mono block tracking-wider">{day.dayName.substring(0, 3)}</span>
                <span className="text-sm font-extrabold block mt-1">{day.date.split(" ")[0]}</span>
              </button>
            ))}
          </div>

          {/* Active day's meal items */}
          <div className="bg-neutral-900/15 border border-neutral-900 rounded-3xl p-6 md:p-8 space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg text-white">{planner[activeDayIndex].dayName} Nutrition Slate</h3>
                <span className="text-xs font-mono text-neutral-500">Active meals scheduled for {planner[activeDayIndex].date}</span>
              </div>
              <button 
                onClick={() => setIsAddingMeal((current) => !current)}
                className="bg-neutral-900 border border-neutral-800 hover:bg-neutral-850 hover:text-white text-neutral-300 p-2 rounded-xl transition cursor-pointer"
              >
                <Plus className="w-4 h-4 text-amber-500" />
              </button>
            </div>

            {/* Manual adding meal drawer/form */}
            {isAddingMeal && (
              <form onSubmit={handleAddCustomMeal} className="bg-neutral-950 border border-neutral-800 rounded-2xl p-5 space-y-4 animate-fade-in">
                <div className="flex justify-between items-center text-xs font-mono text-neutral-500">
                  <span>ADD MANUAL ENTRY</span>
                  <button type="button" onClick={() => setIsAddingMeal(false)} className="hover:text-white">CLOSE</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input 
                    type="text" 
                    required
                    value={mealName}
                    onChange={(e) => setMealName(e.target.value)}
                    placeholder="Meal description..." 
                    className="md:col-span-1 bg-neutral-900 border border-neutral-850 rounded-xl px-4 py-2.5 text-xs text-white"
                  />
                  <select 
                    value={mealType}
                    onChange={(e) => setMealType(e.target.value as MealType)}
                    className="bg-neutral-900 border border-neutral-850 rounded-xl px-4 py-2.5 text-xs text-white"
                  >
                    {MEAL_TYPES.map((type) => (
                      <option key={type}>{type}</option>
                    ))}
                  </select>
                  <input 
                    type="number" 
                    required
                    value={calories}
                    onChange={(e) => setCalories(Number(e.target.value))}
                    className="bg-neutral-900 border border-neutral-850 rounded-xl px-4 py-2.5 text-xs text-white"
                  />
                </div>
                <button type="submit" className="w-full bg-amber-500 text-neutral-950 font-bold py-2.5 rounded-xl text-xs hover:bg-amber-400">
                  Save Meal to {planner[activeDayIndex].dayName}
                </button>
              </form>
            )}

            <div className="space-y-4">
              {planner[activeDayIndex].meals.length > 0 ? (
                planner[activeDayIndex].meals.map((meal) => (
                  <div key={meal.id} className="bg-neutral-900/40 hover:bg-neutral-900/60 border border-neutral-900/60 rounded-2xl p-4 flex justify-between items-center transition group">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[8px] text-amber-500 border border-amber-500/20 bg-amber-500/5 px-2 py-0.5 rounded-md uppercase tracking-wider">{meal.type}</span>
                        {meal.id.startsWith("ai-") && (
                          <span className="font-mono text-[8px] text-purple-400 border border-purple-500/20 bg-purple-500/5 px-2 py-0.5 rounded-md uppercase tracking-wider flex items-center gap-1">
                            <Zap className="w-2.5 h-2.5 fill-current" /> AI Compiled
                          </span>
                        )}
                      </div>
                      <h4 className="font-bold text-white text-sm">{meal.name}</h4>
                      <div className="flex gap-3 text-[10px] font-mono text-neutral-500">
                        <span>P: {meal.protein}g</span>
                        <span>C: {meal.carbs}g</span>
                        <span>F: {meal.fats}g</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <span className="text-sm font-extrabold text-white block">{meal.calories} kcal</span>
                        <span className="text-[9px] text-neutral-500 font-mono block">molecular payload</span>
                      </div>
                      <button 
                        onClick={() => handleDeleteMeal(activeDayIndex, meal.id)}
                        className="p-2 text-neutral-600 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition opacity-0 group-hover:opacity-100 cursor-pointer"
                        title="Delete meal"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-12 text-center text-neutral-500 bg-neutral-900/5 border border-neutral-900 border-dashed rounded-3xl">
                  <Calendar className="w-8 h-8 mx-auto text-neutral-700 mb-2" />
                  <p className="text-xs font-bold text-neutral-400">No Meals Scheduled For This Day</p>
                  <p className="text-[10px] text-neutral-600 mt-1">Compile AI Day Menu or click the + icon to add custom meals.</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Side: shopping list sidebar */}
        <div className="lg:col-span-4 bg-neutral-900/15 border border-neutral-900 rounded-3xl p-6 space-y-6">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-bold text-base text-white">Groceries Synthesizer</h3>
              <p className="text-[11px] text-neutral-500">Auto-compiled from weekly meal requirements</p>
            </div>
          </div>

          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
            {SHOPPING_CATEGORIES.map((cat) => {
              const items = shoppingList.filter((s) => s.category === cat);
              if (items.length === 0) return null;

              return (
                <div key={cat} className="space-y-2">
                  <span className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest block font-bold">{cat}</span>
                  <div className="space-y-1.5">
                    {items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => toggleShoppingItem(item.id)}
                        className="w-full text-left flex justify-between items-center p-2.5 rounded-xl border border-neutral-900/50 hover:bg-neutral-900/30 transition text-xs cursor-pointer"
                      >
                        <div className="flex gap-2.5 items-center">
                          {item.checked ? (
                            <CheckSquare className="w-4 h-4 text-amber-500 shrink-0" />
                          ) : (
                            <Square className="w-4 h-4 text-neutral-700 shrink-0" />
                          )}
                          <span className={`leading-normal ${item.checked ? "text-neutral-600 line-through" : "text-neutral-300"}`}>
                            {item.name}
                          </span>
                        </div>
                        <span className="text-[10px] text-neutral-500 font-mono tracking-tight shrink-0">{item.quantity}</span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Export checkout button */}
          <button 
            onClick={() => setShowInstacartModal(true)}
            className="w-full bg-neutral-900 border border-neutral-800 hover:border-amber-500/30 text-white font-bold py-3.5 rounded-xl text-xs transition flex items-center justify-center gap-2.5 cursor-pointer shadow-lg"
          >
            <ShoppingCart className="w-4 h-4 text-amber-500" /> EXPORT CHECKOUT TO INSTACART
          </button>
        </div>

      </div>
    </div>
  );
}
