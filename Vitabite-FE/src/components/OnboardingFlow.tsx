import React, { useEffect, useRef, useState } from "react";
import { DietaryPreference, OnboardingData, PrimaryGoal } from "../types";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Dumbbell,
  Leaf,
  Salad,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

interface OnboardingFlowProps {
  onComplete: (data: OnboardingData) => void;
  onBackToHome: () => void;
}

const ALLERGY_OPTIONS = ["Gluten-Free", "Dairy-Free", "Nut Allergy", "Shellfish"];
const PREFERENCE_OPTIONS: DietaryPreference[] = [
  "Vegan",
  "Keto",
  "Paleo",
  "Vegetarian",
  "Low Carb",
  "Mediterranean",
  "No Preference",
];

const STEP_LABELS = [
  "Setting the Foundation",
  "Defining Your Preferences",
  "Refining the Details",
  "Reviewing Your Blueprint",
];

const GOAL_OPTIONS: Array<{
  value: PrimaryGoal;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  iconBg: string;
  iconColor: string;
}> = [
  {
    value: "Weight loss",
    title: "Weight loss",
    description: "Sustainable reduction through balanced nutrition and metabolic health.",
    icon: Salad,
    iconBg: "bg-[#bff0c1]",
    iconColor: "text-[#345b35]",
  },
  {
    value: "Muscle gain",
    title: "Muscle gain",
    description: "Optimized protein focus and recovery protocols for strength.",
    icon: Dumbbell,
    iconBg: "bg-[#ffd9d8]",
    iconColor: "text-[#9c4141]",
  },
  {
    value: "Clean eating",
    title: "Clean eating",
    description: "Focus on whole foods, transparency, and holistic detoxification.",
    icon: Leaf,
    iconBg: "bg-[#ffd9bd]",
    iconColor: "text-[#8e4e14]",
  },
];

function getProgressWidth(step: number) {
  return `${(step / 4) * 100}%`;
}

function getGoalCardClass(isSelected: boolean) {
  return isSelected
    ? "border-[#3f6744] bg-[#f3f4ef] shadow-[0_12px_28px_rgba(63,103,68,0.08)]"
    : "border-[#e8e9e3] bg-[#ffffff] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:shadow-[0_10px_26px_rgba(0,0,0,0.06)]";
}

export default function OnboardingFlow({ onComplete, onBackToHome }: OnboardingFlowProps) {
  const [step, setStep] = useState<number>(1);
  const [goal, setGoal] = useState<PrimaryGoal>("Weight loss");
  const [preference, setPreference] = useState<DietaryPreference>("No Preference");
  const [selectedAllergies, setSelectedAllergies] = useState<string[]>([]);
  const [customRestrictions, setCustomRestrictions] = useState<string>("");
  const [isCompiling, setIsCompiling] = useState<boolean>(false);
  const compileTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (compileTimeoutRef.current) {
        clearTimeout(compileTimeoutRef.current);
      }
    };
  }, []);

  const toggleAllergy = (allergy: string) => {
    setSelectedAllergies((current) =>
      current.includes(allergy)
        ? current.filter((item) => item !== allergy)
        : [...current, allergy],
    );
  };

  const handleNextStep = () => {
    if (step < 3) {
      setStep((current) => current + 1);
      return;
    }

    setIsCompiling(true);
    setStep(4);

    if (compileTimeoutRef.current) {
      clearTimeout(compileTimeoutRef.current);
    }

    compileTimeoutRef.current = setTimeout(() => {
      setIsCompiling(false);
    }, 2200);
  };

  const handleFinish = () => {
    onComplete({
      goal,
      preference,
      allergies: selectedAllergies,
      customRestrictions,
    });
  };

  return (
    <main className="min-h-screen bg-[#faf9f6] px-4 py-12 text-[#1a1c19] md:px-10">
      <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-[1280px] flex-col items-center">
        <div className="w-full max-w-[600px]">
          <div className="mb-4 flex items-center justify-between gap-6">
            <span className="text-sm font-bold text-[#3f6744]">Step {step} of 4</span>
            <button
              onClick={step === 1 ? onBackToHome : () => setStep((current) => current - 1)}
              className="text-sm italic text-[#424941] transition hover:text-[#3f6744]"
              type="button"
            >
              {STEP_LABELS[step - 1]}
            </button>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#e2e3de]">
            <div
              className="h-full bg-[#3f6744] transition-all duration-700 ease-in-out"
              style={{ width: getProgressWidth(step) }}
            />
          </div>
        </div>

        <div className="flex w-full flex-1 flex-col items-center justify-center pt-14">
          {step === 1 && (
            <section className="w-full max-w-[800px] animate-fade-in">
              <h1 className="font-display text-center text-[32px] font-semibold leading-[40px] tracking-[0] text-[#1a1c19] md:text-[40px] md:leading-[48px]">
                What is your primary goal?
              </h1>
              <p className="mx-auto mt-4 max-w-[500px] text-center text-[18px] leading-[28px] text-[#424941]">
                Select the objective that best aligns with your current wellness aspirations.
              </p>

              <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
                {GOAL_OPTIONS.map((option) => {
                  const Icon = option.icon;
                  const isSelected = goal === option.value;

                  return (
                    <button
                      key={option.value}
                      onClick={() => setGoal(option.value)}
                      type="button"
                      className={`group flex h-full min-h-[340px] flex-col items-start rounded-xl border-2 p-8 text-left transition-all ${getGoalCardClass(isSelected)}`}
                    >
                      <div className={`mb-6 flex h-12 w-12 items-center justify-center rounded-full ${option.iconBg} ${option.iconColor}`}>
                        <Icon className="h-6 w-6" />
                      </div>
                      <h2 className="font-display text-[24px] font-semibold leading-[32px] tracking-[0] text-[#1a1c19]">
                        {option.title}
                      </h2>
                      <p className="mt-2 text-[16px] leading-[24px] text-[#424941]">
                        {option.description}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {step === 2 && (
            <section className="w-full max-w-[800px] animate-fade-in">
              <h1 className="font-display text-center text-[32px] font-semibold leading-[40px] tracking-[0] text-[#1a1c19] md:text-[40px] md:leading-[48px]">
                Any dietary preferences?
              </h1>
              <p className="mx-auto mt-4 max-w-[500px] text-center text-[18px] leading-[28px] text-[#424941]">
                This helps us refine your daily menu and expert recommendations.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-4">
                {PREFERENCE_OPTIONS.map((item) => {
                  const isSelected = preference === item;
                  return (
                    <button
                      key={item}
                      onClick={() => setPreference(item)}
                      type="button"
                      className={`rounded-xl border-2 p-6 text-center transition-all ${
                        isSelected
                          ? "border-[#3f6744] bg-[#f3f4ef] shadow-[0_8px_20px_rgba(63,103,68,0.08)]"
                          : "border-[#e8e9e3] bg-[#ffffff] shadow-[0_4px_20px_rgba(0,0,0,0.04)] hover:-translate-y-0.5"
                      }`}
                    >
                      <span className="text-sm font-medium text-[#1a1c19]">{item}</span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {step === 3 && (
            <section className="w-full max-w-[800px] animate-fade-in">
              <h1 className="font-display text-center text-[32px] font-semibold leading-[40px] tracking-[0] text-[#1a1c19] md:text-[40px] md:leading-[48px]">
                Allergies & Restrictions
              </h1>
              <p className="mx-auto mt-4 max-w-[500px] text-center text-[18px] leading-[28px] text-[#424941]">
                Safety is our priority. Let us know what to exclude from your planner.
              </p>

              <div className="mt-10 rounded-2xl bg-[#ffffff] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] md:p-12">
                <div className="grid grid-cols-1 gap-x-12 gap-y-6 md:grid-cols-2">
                  {ALLERGY_OPTIONS.map((allergy) => {
                    const isSelected = selectedAllergies.includes(allergy);
                    return (
                      <button
                        key={allergy}
                        onClick={() => toggleAllergy(allergy)}
                        type="button"
                        className="flex items-center gap-4 text-left"
                      >
                        <span className={`flex h-6 w-6 items-center justify-center rounded border ${
                          isSelected ? "border-[#3f6744] bg-[#3f6744] text-[#ffffff]" : "border-[#c2c9be] bg-[#ffffff] text-transparent"
                        }`}>
                          <Check className="h-4 w-4" />
                        </span>
                        <span className="text-base text-[#1a1c19]">{allergy}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-12">
                  <label className="mb-3 block text-sm font-medium uppercase tracking-[0.01em] text-[#424941]">
                    Other / Specific Restrictions
                  </label>
                  <textarea
                    value={customRestrictions}
                    onChange={(event) => setCustomRestrictions(event.target.value)}
                    placeholder="e.g. Cilantro, Mushrooms, Soy..."
                    className="min-h-[120px] w-full rounded-xl border-none bg-[#f3f4ef] p-4 text-[#1a1c19] outline-none ring-0 placeholder:text-[#727970] focus:ring-2 focus:ring-[#3f6744]"
                  />
                </div>
              </div>
            </section>
          )}

          {step === 4 && (
            <section className="w-full max-w-[1000px] animate-fade-in">
              {isCompiling ? (
                <div className="flex flex-col items-center text-center">
                  <div className="relative">
                    <div className="h-20 w-20 rounded-full border-4 border-[#d9dad5] border-t-[#3f6744] animate-spin" />
                    <Sparkles className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 text-[#3f6744]" />
                  </div>
                  <h1 className="mt-8 font-display text-[32px] font-semibold leading-[40px] tracking-[0] text-[#1a1c19] md:text-[40px] md:leading-[48px]">
                    Building your profile
                  </h1>
                  <p className="mt-4 max-w-[520px] text-[18px] leading-[28px] text-[#424941]">
                    We are translating your preferences into a tailored wellness starting point.
                  </p>
                </div>
              ) : (
                <div className="grid gap-6 md:grid-cols-[1.05fr_0.95fr]">
                  <div className="rounded-2xl bg-[#ffffff] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] md:p-10">
                    <div className="flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#c0eec1] text-[#274f2e]">
                        <ShieldCheck className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-sm font-medium uppercase tracking-[0.05em] text-[#424941]">Foundation Ready</p>
                        <h2 className="font-display text-[24px] font-semibold leading-[32px] text-[#1a1c19]">Your Vitabite profile</h2>
                      </div>
                    </div>

                    <div className="mt-8 space-y-5 rounded-xl bg-[#f3f4ef] p-6">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-sm font-medium uppercase tracking-[0.05em] text-[#424941]">Goal</span>
                        <span className="text-base font-medium text-[#1a1c19]">{goal}</span>
                      </div>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-sm font-medium uppercase tracking-[0.05em] text-[#424941]">Preference</span>
                        <span className="text-base font-medium text-[#1a1c19]">{preference}</span>
                      </div>
                      <div className="flex items-start justify-between gap-4">
                        <span className="pt-1 text-sm font-medium uppercase tracking-[0.05em] text-[#424941]">Restrictions</span>
                        <span className="max-w-xs text-right text-base leading-6 text-[#1a1c19]">
                          {selectedAllergies.length > 0 || customRestrictions
                            ? [...selectedAllergies, ...(customRestrictions ? customRestrictions.split(",").map((item) => item.trim()).filter(Boolean) : [])].join(", ")
                            : "None registered"}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-2xl bg-[#ffffff] p-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] md:p-10">
                    <h3 className="font-display text-[32px] font-semibold leading-[40px] tracking-[0] text-[#1a1c19]">Welcome to your new chapter.</h3>
                    <p className="mt-4 text-[18px] leading-[28px] text-[#424941]">
                      Your plan is ready. We will use these choices to tailor food scans, recommendations, and your planner experience.
                    </p>
                    <div className="mt-8 space-y-4 text-base leading-6 text-[#1a1c19]">
                      <p>Goal-matched meal guidance is now enabled.</p>
                      <p>Food recommendations will respect your dietary preferences.</p>
                      <p>Restrictions will stay in view across planning and analysis flows.</p>
                    </div>
                  </div>
                </div>
              )}
            </section>
          )}
        </div>

        <div className="flex w-full max-w-[800px] justify-end pt-12">
          {step < 4 ? (
            <button
              onClick={handleNextStep}
              type="button"
              className="inline-flex min-h-[68px] min-w-[214px] items-center justify-center gap-3 rounded-xl bg-[#3f6744] px-10 text-[18px] font-medium text-[#ffffff] shadow-[0_12px_24px_rgba(63,103,68,0.24)] transition hover:bg-[#35593a]"
            >
              Continue
              <ArrowRight className="h-6 w-6" />
            </button>
          ) : (
            !isCompiling && (
              <button
                onClick={handleFinish}
                type="button"
                className="inline-flex min-h-[68px] min-w-[214px] items-center justify-center gap-3 rounded-xl bg-[#3f6744] px-10 text-[18px] font-medium text-[#ffffff] shadow-[0_12px_24px_rgba(63,103,68,0.24)] transition hover:bg-[#35593a]"
              >
                Launch Dashboard
                <ArrowRight className="h-6 w-6" />
              </button>
            )
          )}
        </div>
      </div>
    </main>
  );
}
