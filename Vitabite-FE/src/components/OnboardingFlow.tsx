import React, { useEffect, useRef, useState } from "react";
import { PrimaryGoal, DietaryPreference, OnboardingData } from "../types";
import { ArrowLeft, ArrowRight, Check, Sparkles, User, Dumbbell, Apple, Salad, HelpCircle } from "lucide-react";

interface OnboardingFlowProps {
  onComplete: (data: OnboardingData) => void;
  onBackToHome: () => void;
}

const ALLERGY_OPTIONS = ["Gluten-Free", "Dairy-Free", "Nut Allergy", "Shellfish"];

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
        ? current.filter((a) => a !== allergy)
        : [...current, allergy],
    );
  };

  const handleNextStep = () => {
    if (step < 3) {
      setStep((current) => current + 1);
    } else if (step === 3) {
      // Step 3 to Step 4 transition triggers visual compiler animation
      setIsCompiling(true);
      setStep(4);
      if (compileTimeoutRef.current) {
        clearTimeout(compileTimeoutRef.current);
      }
      compileTimeoutRef.current = setTimeout(() => {
        setIsCompiling(false);
      }, 2500); // 2.5s simulated compile
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep((current) => current - 1);
    } else {
      onBackToHome();
    }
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
    <div id="onboarding-root" className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col justify-between py-8 px-6">
      {/* Header bar */}
      <div className="max-w-xl mx-auto w-full flex justify-between items-center mb-8">
        <button 
          onClick={handlePrevStep}
          className="flex items-center gap-2 text-neutral-400 hover:text-white transition text-xs font-mono"
        >
          <ArrowLeft className="w-4 h-4" /> BACK
        </button>
        <span className="text-xs font-mono text-amber-500 tracking-wider">
          {step < 4 ? `STEP ${step} OF 3` : "OPTIMIZATION PROTOCOL"}
        </span>
        <div className="w-24 bg-neutral-900 h-1.5 rounded-full overflow-hidden">
          <div 
            className="bg-amber-500 h-full transition-all duration-300"
            style={{ width: `${step === 4 ? 100 : (step / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* Primary Onboarding Panel */}
      <main className="max-w-xl mx-auto w-full flex-1 flex flex-col justify-center">
        {step === 1 && (
          <div id="onboarding-step-1" className="space-y-8 animate-fade-in">
            <div>
              <h2 className="text-3xl font-display font-extrabold text-white tracking-tight mb-3">
                What is your primary goal?
              </h2>
              <p className="text-neutral-400 text-sm leading-relaxed">
                We use this to construct your metabolic energy compensation models.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4">
              <button
                onClick={() => setGoal("Weight loss")}
                className={`p-6 rounded-2xl border text-left flex items-center gap-5 transition cursor-pointer ${
                  goal === "Weight loss"
                    ? "border-amber-500 bg-amber-500/5 text-white"
                    : "border-neutral-800 bg-neutral-900/40 text-neutral-300 hover:border-neutral-700"
                }`}
              >
                <div className={`p-3 rounded-xl ${goal === "Weight loss" ? "bg-amber-500 text-neutral-950" : "bg-neutral-950 text-amber-500"}`}>
                  <Salad className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-bold text-base block">Weight Optimization & Lean Deficit</span>
                  <span className="text-xs text-neutral-500 block mt-1">Sustained glycemic index control to burn fatty tissues smoothly.</span>
                </div>
              </button>

              <button
                onClick={() => setGoal("Muscle gain")}
                className={`p-6 rounded-2xl border text-left flex items-center gap-5 transition cursor-pointer ${
                  goal === "Muscle gain"
                    ? "border-amber-500 bg-amber-500/5 text-white"
                    : "border-neutral-800 bg-neutral-900/40 text-neutral-300 hover:border-neutral-700"
                }`}
              >
                <div className={`p-3 rounded-xl ${goal === "Muscle gain" ? "bg-amber-500 text-neutral-950" : "bg-neutral-950 text-amber-500"}`}>
                  <Dumbbell className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-bold text-base block">Myofibrillar Muscle Synthesis</span>
                  <span className="text-xs text-neutral-500 block mt-1">High protein-to-caloric ratio with structured anabolic recovery.</span>
                </div>
              </button>

              <button
                onClick={() => setGoal("Clean eating")}
                className={`p-6 rounded-2xl border text-left flex items-center gap-5 transition cursor-pointer ${
                  goal === "Clean eating"
                    ? "border-amber-500 bg-amber-500/5 text-white"
                    : "border-neutral-800 bg-neutral-900/40 text-neutral-300 hover:border-neutral-700"
                }`}
              >
                <div className={`p-3 rounded-xl ${goal === "Clean eating" ? "bg-amber-500 text-neutral-950" : "bg-neutral-950 text-amber-500"}`}>
                  <Apple className="w-6 h-6" />
                </div>
                <div>
                  <span className="font-bold text-base block">Metabolic Rejuvenation & Detox</span>
                  <span className="text-xs text-neutral-500 block mt-1">Micronutrient dense organic eating to alleviate systemic inflammation.</span>
                </div>
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div id="onboarding-step-2" className="space-y-8 animate-fade-in">
            <div>
              <h2 className="text-3xl font-display font-extrabold text-white tracking-tight mb-3">
                Any dietary preferences?
              </h2>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Our food scan recommendation engine filters out-of-protocol compounds.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {(
                [
                  "Vegan",
                  "Keto",
                  "Paleo",
                  "Vegetarian",
                  "Low Carb",
                  "Mediterranean",
                  "No Preference",
                ] as DietaryPreference[]
              ).map((pref) => (
                <button
                  key={pref}
                  onClick={() => setPreference(pref)}
                  className={`p-4 rounded-xl border text-center font-semibold text-sm transition cursor-pointer ${
                    preference === pref
                      ? "border-amber-500 bg-amber-500/5 text-white"
                      : "border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:border-neutral-700 hover:text-white"
                  }`}
                >
                  {pref}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div id="onboarding-step-3" className="space-y-8 animate-fade-in">
            <div>
              <h2 className="text-3xl font-display font-extrabold text-white tracking-tight mb-3">
                Allergies & Restrictions
              </h2>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Biochemical compounds that triggers negative mucosal gut response.
              </p>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-3">
                {ALLERGY_OPTIONS.map((allergy) => {
                  const isSelected = selectedAllergies.includes(allergy);
                  return (
                    <button
                      key={allergy}
                      onClick={() => toggleAllergy(allergy)}
                      className={`p-4 rounded-xl border flex justify-between items-center font-medium text-sm transition cursor-pointer ${
                        isSelected
                          ? "border-amber-500 bg-amber-500/5 text-white"
                          : "border-neutral-800 bg-neutral-900/40 text-neutral-400 hover:border-neutral-700"
                      }`}
                    >
                      <span>{allergy}</span>
                      <div className={`w-5 h-5 rounded-md border flex items-center justify-center transition ${
                        isSelected ? "bg-amber-500 border-amber-500 text-neutral-950" : "border-neutral-700"
                      }`}>
                        {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="space-y-2">
                <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest block">
                  Custom restrictions (comma-separated)
                </label>
                <textarea
                  value={customRestrictions}
                  onChange={(e) => setCustomRestrictions(e.target.value)}
                  placeholder="e.g. Soy, Canola Oil, Cilantro, Nightshades..."
                  className="w-full bg-neutral-900 border border-neutral-800 rounded-xl p-4 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-amber-500 transition resize-none h-24"
                />
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div id="onboarding-step-4" className="space-y-8 text-center animate-fade-in">
            {isCompiling ? (
              <div className="py-12 space-y-6 flex flex-col items-center">
                <div className="relative">
                  <div className="w-20 h-20 rounded-full border-4 border-amber-500/10 border-t-amber-500 animate-spin" />
                  <Sparkles className="w-8 h-8 text-amber-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Synthesizing Metabolic Blueprint</h3>
                  <p className="text-neutral-500 text-xs font-mono mt-2 animate-pulse">
                    COMPILING SWAP PROTOCOLS ... SECURING ENZYMATIC RATIOS
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-8">
                <div className="max-w-sm mx-auto bg-neutral-900/60 border border-neutral-800 rounded-3xl p-8 text-left space-y-6">
                  <div className="flex items-center gap-3">
                    <div className="bg-amber-500/10 text-amber-500 p-2 rounded-xl">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white text-base">Your Active Protocol</h4>
                      <span className="text-[10px] text-amber-500 font-mono uppercase tracking-widest">Organic Intelligence compiled</span>
                    </div>
                  </div>

                  <div className="border-t border-b border-neutral-800/80 py-4 space-y-3.5">
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-neutral-500 uppercase">Target Goal</span>
                      <span className="text-amber-500 font-bold">{goal}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs font-mono">
                      <span className="text-neutral-500 uppercase">Preference</span>
                      <span className="text-white">{preference}</span>
                    </div>
                    <div className="flex justify-between items-start text-xs font-mono">
                      <span className="text-neutral-500 uppercase">Restrictions</span>
                      <span className="text-neutral-300 text-right max-w-[200px] leading-tight">
                        {selectedAllergies.length > 0 || customRestrictions
                          ? [...selectedAllergies, ...(customRestrictions ? customRestrictions.split(",") : [])].join(", ")
                          : "None Registered"}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="text-[10px] text-neutral-500 font-mono uppercase tracking-widest">BIOMETRIC ACTIONS ENFORCED</div>
                    <ul className="text-xs text-neutral-400 space-y-1.5 leading-relaxed list-disc list-inside">
                      <li>Glucagon-sensitive insulin leveling enabled</li>
                      <li>High-contrast automated macro swaps filtered</li>
                      <li>Expert endocrinologist consult hotkey armed</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h2 className="text-3xl font-extrabold text-white tracking-tight mb-3">
                    Welcome to your new chapter
                  </h2>
                  <p className="text-neutral-400 text-sm max-w-sm mx-auto leading-relaxed">
                    Your metabolic planner has been compiled. Let's enter the clinical workstation.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Navigation footer */}
      <div className="max-w-xl mx-auto w-full flex gap-4 mt-8">
        {step < 4 ? (
          <button
            onClick={handleNextStep}
            className="w-full bg-white hover:bg-neutral-200 text-neutral-950 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition shadow-xl cursor-pointer"
          >
            CONTINUE <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          !isCompiling && (
            <button
              onClick={handleFinish}
              className="w-full bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition shadow-xl cursor-pointer"
            >
              LAUNCH DASHBOARD <ArrowRight className="w-4 h-4" />
            </button>
          )
        )}
      </div>
    </div>
  );
}
