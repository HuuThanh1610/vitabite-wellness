import React, { useState } from "react";
import LandingPage from "./components/LandingPage";
import OnboardingFlow from "./components/OnboardingFlow";
import DashboardView from "./components/DashboardView";
import ScannerView from "./components/ScannerView";
import ExpertMarketplaceView from "./components/ExpertMarketplaceView";
import PlannerView from "./components/PlannerView";
import { AppSection, OnboardingData, MealItem } from "./types";
import { MOCK_WEEKLY_PLAN } from "./data";
import { 
  LayoutDashboard, 
  Scan, 
  Users, 
  CalendarRange, 
  Sparkles, 
  HeartPulse, 
  LogOut, 
  Menu, 
  X,
  RefreshCw
} from "lucide-react";

export default function App() {
  const [currentSection, setCurrentSection] = useState<AppSection>("landing");
  const [onboardingData, setOnboardingData] = useState<OnboardingData>({
    goal: "Weight loss",
    preference: "No Preference",
    allergies: [],
    customRestrictions: "",
  });

  // Initialize today's meals log with Monday's sample items
  const [todayMeals, setTodayMeals] = useState<MealItem[]>(MOCK_WEEKLY_PLAN[0].meals);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  const navigateTo = (section: AppSection) => {
    setCurrentSection(section);
    setMobileMenuOpen(false);
  };

  const handleOnboardingComplete = (data: OnboardingData) => {
    setOnboardingData(data);
    navigateTo("dashboard");
  };

  const handleAddMeal = (meal: MealItem) => {
    setTodayMeals((prev) => [...prev, meal]);
  };

  const handleResetProtocol = () => {
    setOnboardingData({
      goal: "Weight loss",
      preference: "No Preference",
      allergies: [],
      customRestrictions: "",
    });
    setTodayMeals(MOCK_WEEKLY_PLAN[0].meals);
    navigateTo("onboarding");
  };

  // If on Landing Page
  if (currentSection === "landing") {
    return (
      <LandingPage
        onStartOnboarding={() => navigateTo("onboarding")}
        onNavigateToSection={navigateTo}
      />
    );
  }

  // If on Onboarding Flow
  if (currentSection === "onboarding") {
    return (
      <OnboardingFlow
        onComplete={handleOnboardingComplete}
        onBackToHome={() => navigateTo("landing")}
      />
    );
  }

  if (currentSection === "dashboard") {
    return (
      <DashboardView
        onboardingData={onboardingData}
        onNavigateToSection={navigateTo}
        todayMeals={todayMeals}
        onAddMeal={handleAddMeal}
      />
    );
  }

  if (currentSection === "marketplace") {
    return <ExpertMarketplaceView onNavigateToSection={navigateTo} />;
  }

  if (currentSection === "planner") {
    return <PlannerView onboardingData={onboardingData} onNavigateToSection={navigateTo} />;
  }

  // Standard Premium Workspace Layout with Left Sidebar & Top Header Navigation
  return (
    <div id="workspace-layout-root" className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col font-sans selection:bg-amber-500 selection:text-neutral-950">
      
      {/* Top Clinical Header */}
      <header id="workspace-header" className="border-b border-neutral-900 bg-neutral-950/90 backdrop-blur-md px-6 py-4 flex justify-between items-center sticky top-0 z-45 shrink-0">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden text-neutral-400 hover:text-white p-1"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
          
          <div className="flex items-center gap-2.5">
            <div className="bg-amber-500/10 text-amber-500 p-2 rounded-xl border border-amber-500/20">
              <HeartPulse className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <span className="font-display font-extrabold text-sm tracking-tight text-white block">VITABITE Workstation</span>
              <span className="font-mono text-[9px] text-neutral-500 tracking-wider uppercase block">Clinical Wellness Portal</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-amber-500 text-[10px] font-mono tracking-wider uppercase">
            <Sparkles className="w-3.5 h-3.5" /> SECURE GAIA SYNC
          </div>
          <button 
            onClick={handleResetProtocol}
            className="text-xs font-mono bg-neutral-900 hover:bg-neutral-850 border border-neutral-800 text-neutral-400 hover:text-amber-500 px-3 py-1.5 rounded-xl transition flex items-center gap-1.5 cursor-pointer"
            title="Reset active dietary protocol"
          >
            <RefreshCw className="w-3.5 h-3.5" /> RESET PROTOCOL
          </button>
        </div>
      </header>

      <div className="flex flex-1 relative overflow-hidden">
        
        {/* Left Desktop Sidebar Navigation */}
        <aside id="workspace-desktop-sidebar" className="hidden md:flex flex-col justify-between w-64 border-r border-neutral-900 bg-neutral-950 p-6 shrink-0 z-40">
          <div className="space-y-6">
            <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest block pl-2">Navigation desk</span>
            
            <nav className="space-y-1.5">
              <button
                onClick={() => navigateTo("dashboard")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  currentSection === "dashboard"
                    ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-900/45 border border-transparent"
                }`}
              >
                <LayoutDashboard className="w-4 h-4 shrink-0" />
                <span>Dashboard</span>
              </button>

              <button
                onClick={() => navigateTo("scanner")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  currentSection === "scanner"
                    ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-900/45 border border-transparent"
                }`}
              >
                <Scan className="w-4 h-4 shrink-0" />
                <span>AI Food Scanner</span>
              </button>

              <button
                onClick={() => navigateTo("marketplace")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  currentSection === "marketplace"
                    ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-900/45 border border-transparent"
                }`}
              >
                <Users className="w-4 h-4 shrink-0" />
                <span>Expert Marketplace</span>
              </button>

              <button
                onClick={() => navigateTo("planner")}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  currentSection === "planner"
                    ? "bg-amber-500/10 text-amber-500 border border-amber-500/20"
                    : "text-neutral-400 hover:text-white hover:bg-neutral-900/45 border border-transparent"
                }`}
              >
                <CalendarRange className="w-4 h-4 shrink-0" />
                <span>Planner & Groceries</span>
              </button>
            </nav>
          </div>

          <button
            onClick={() => navigateTo("landing")}
            className="flex items-center gap-3 px-4 py-3 text-sm font-semibold text-neutral-500 hover:text-white transition rounded-xl hover:bg-neutral-900/40 cursor-pointer"
          >
            <LogOut className="w-4 h-4 text-amber-500 shrink-0" />
            <span>Back to Portal Home</span>
          </button>
        </aside>

        {/* Mobile menu navigation drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden fixed inset-0 bg-neutral-950/95 z-40 flex flex-col justify-between p-8 pt-24 animate-fade-in">
            <div className="space-y-6">
              <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest block pl-2">Navigation desk</span>
              
              <nav className="space-y-3">
                <button
                  onClick={() => navigateTo("dashboard")}
                  className="w-full text-left flex items-center gap-4 py-3.5 px-4 rounded-xl text-lg font-bold text-neutral-300 hover:text-white hover:bg-neutral-900"
                >
                  <LayoutDashboard className="w-5 h-5 text-amber-500" />
                  <span>Dashboard</span>
                </button>

                <button
                  onClick={() => navigateTo("scanner")}
                  className="w-full text-left flex items-center gap-4 py-3.5 px-4 rounded-xl text-lg font-bold text-neutral-300 hover:text-white hover:bg-neutral-900"
                >
                  <Scan className="w-5 h-5 text-amber-500" />
                  <span>AI Food Scanner</span>
                </button>

                <button
                  onClick={() => navigateTo("marketplace")}
                  className="w-full text-left flex items-center gap-4 py-3.5 px-4 rounded-xl text-lg font-bold text-neutral-300 hover:text-white hover:bg-neutral-900"
                >
                  <Users className="w-5 h-5 text-amber-500" />
                  <span>Expert Marketplace</span>
                </button>

                <button
                  onClick={() => navigateTo("planner")}
                  className="w-full text-left flex items-center gap-4 py-3.5 px-4 rounded-xl text-lg font-bold text-neutral-300 hover:text-white hover:bg-neutral-900"
                >
                  <CalendarRange className="w-5 h-5 text-amber-500" />
                  <span>Planner & Groceries</span>
                </button>
              </nav>
            </div>

            <button
              onClick={() => navigateTo("landing")}
              className="flex items-center gap-4 py-3.5 px-4 text-neutral-450 hover:text-white text-base font-bold rounded-xl hover:bg-neutral-900 cursor-pointer"
            >
              <LogOut className="w-5 h-5 text-amber-500" />
              <span>Back to Portal Home</span>
            </button>
          </div>
        )}

        {/* Core Workspace content frame */}
        <main id="workspace-viewport" className="flex-1 overflow-y-auto px-6 md:px-10 py-8 relative">
          <div className="max-w-6xl mx-auto">
            {currentSection === "scanner" && (
              <ScannerView
                onAddScannedMeal={handleAddMeal}
                onNavigateToSection={navigateTo}
              />
            )}
          </div>
        </main>

      </div>
    </div>
  );
}
