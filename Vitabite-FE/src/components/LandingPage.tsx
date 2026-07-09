import React from "react";
import { AppSection } from "../types";
import {
  ArrowRight,
  Bell,
  CalendarDays,
  Camera,
  Check,
  ChevronRight,
  CircleUserRound,
  Infinity,
  Leaf,
  ScanLine,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";

interface LandingPageProps {
  onStartOnboarding: () => void;
  onNavigateToSection: (section: AppSection) => void;
}

const heroImage =
  "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=85&w=1200";
const scannerImage =
  "https://images.unsplash.com/photo-1556911220-bff31c812dba?auto=format&fit=crop&q=85&w=900";
const avatarImages = [
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=120",
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=120",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=120",
];

const navItems: Array<{ label: string; section: AppSection }> = [
  { label: "Solutions", section: "scanner" },
  { label: "Experts", section: "marketplace" },
  { label: "Research", section: "dashboard" },
  { label: "Pricing", section: "onboarding" },
];

export default function LandingPage({ onStartOnboarding, onNavigateToSection }: LandingPageProps) {
  return (
    <div id="landing-page-root" className="min-h-screen bg-[#fdfdfb] text-[#1a1c19] selection:bg-[#d4e6d5] selection:text-[#274f2e]">
      <header id="landing-header" className="sticky top-0 z-50 border-b border-[#eef0ea] bg-[#fdfdfb]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 md:px-10">
          <div className="flex items-center gap-10">
            <button
              onClick={() => onNavigateToSection("landing")}
              className="font-display text-2xl font-extrabold text-[#4a6741] cursor-pointer"
            >
              Vitabite
            </button>
            <nav className="hidden items-center gap-8 md:flex">
              {navItems.map((item, index) => (
                <button
                  key={item.label}
                  onClick={item.section === "onboarding" ? onStartOnboarding : () => onNavigateToSection(item.section)}
                  className={`text-sm font-semibold transition cursor-pointer ${
                    index === 0
                      ? "border-b-2 border-[#4a6741] pb-1 text-[#4a6741]"
                      : "text-[#727970] hover:text-[#4a6741]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3 sm:gap-5">
            <button
              onClick={() => onNavigateToSection("dashboard")}
              className="hidden text-sm font-semibold text-[#424941] transition hover:text-[#4a6741] sm:block cursor-pointer"
            >
              Log In
            </button>
            <button
              onClick={onStartOnboarding}
              id="landing-btn-cta-header"
              className="rounded-full bg-[#4a6741] px-6 py-3 text-sm font-bold text-[#ffffff] shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg cursor-pointer"
            >
              Get Started
            </button>
            <div className="hidden items-center gap-4 border-l border-[#d9ded7] pl-5 text-[#424941] md:flex">
              <button aria-label="Notifications" className="transition hover:text-[#4a6741] cursor-pointer">
                <Bell className="h-5 w-5" />
              </button>
              <button aria-label="Profile" className="transition hover:text-[#4a6741] cursor-pointer">
                <CircleUserRound className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section id="landing-hero" className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 py-16 md:px-10 md:py-24 lg:min-h-[820px] lg:grid-cols-2 lg:gap-20">
          <div className="max-w-xl space-y-9">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#d4e6d5] bg-[#edf5ea] px-4 py-2 text-[11px] font-extrabold uppercase text-[#4a6741]">
              <ShieldCheck className="h-4 w-4" />
              Clinical Grade Wellness
            </div>

            <div className="space-y-6">
              <h1 className="font-display text-[48px] font-extrabold leading-[1.05] text-[#1a1c19] md:text-[64px] lg:text-[72px]">
                Organic <span className="italic font-semibold text-[#4a6741]">Intelligence</span> for the Conscious Eater.
              </h1>
              <p className="max-w-lg text-base leading-8 text-[#5f675d] md:text-lg">
                Experience a synthesis of medical research and intuitive AI. We translate your body's unique bio-signals into a balanced, effortless lifestyle.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row">
              <label className="relative flex min-h-16 flex-1 items-center rounded-2xl border border-[#d9ded7] bg-[#f7f8f4] px-5 text-[#727970] transition focus-within:border-[#4a6741] focus-within:bg-[#ffffff]">
                <Camera className="h-5 w-5 shrink-0" />
                <input
                  className="min-w-0 flex-1 bg-transparent px-4 text-sm font-semibold text-[#1a1c19] outline-none placeholder:text-[#727970]"
                  placeholder="Scan your meal ingredients..."
                  type="text"
                />
              </label>
              <button
                onClick={() => onNavigateToSection("scanner")}
                id="landing-btn-cta-hero"
                className="inline-flex min-h-16 items-center justify-center gap-3 rounded-2xl bg-[#4a6741] px-8 text-base font-extrabold text-[#ffffff] shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl cursor-pointer"
              >
                Analyze <ArrowRight className="h-5 w-5" />
              </button>
            </div>

            <div className="flex w-fit items-center gap-5 border-t border-[#eef0ea] pt-8">
              <div className="flex -space-x-3">
                {avatarImages.map((src) => (
                  <img
                    key={src}
                    src={src}
                    alt=""
                    className="h-11 w-11 rounded-full border-4 border-[#fdfdfb] object-cover shadow-sm"
                  />
                ))}
              </div>
              <p className="text-sm font-semibold text-[#727970]">
                Trusted by <span className="text-[#1a1c19]">12k+</span> professionals & enthusiasts
              </p>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[540px] pb-10 lg:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[56px] shadow-[0_28px_70px_-35px_rgba(26,28,25,0.55)]">
              <img src={heroImage} alt="Premium nourishing meal bowl" className="h-full w-full object-cover" />
            </div>

            <div className="absolute -bottom-2 left-2 w-[260px] rounded-[28px] border border-[#ffffff]/70 bg-[#ffffff]/70 p-6 shadow-[0_24px_60px_-30px_rgba(26,28,25,0.55)] backdrop-blur-2xl sm:-left-8 sm:w-[300px]">
              <div className="mb-5 flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-extrabold uppercase text-[#727970]">Body Status</p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-[#1a1c19]">Optimal</h3>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#d4e6d5] text-[#4a6741]">
                  <Leaf className="h-5 w-5" />
                </div>
              </div>
              {[
                ["Vitamin D", "85%"],
                ["Recovery", "92%"],
              ].map(([label, value]) => (
                <div key={label} className="mb-4 space-y-2 last:mb-0">
                  <div className="flex justify-between text-xs font-bold text-[#424941]">
                    <span>{label}</span>
                    <span className="text-[#4a6741]">{value}</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#e8e9e3]">
                    <div className="h-full rounded-full bg-[#4a6741]" style={{ width: value }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="landing-features" className="bg-[#f7f8f4] px-6 py-28 md:px-10 md:py-36">
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-20 max-w-3xl text-center">
              <h2 className="font-display text-4xl font-extrabold text-[#1a1c19] md:text-5xl">Precision tools for a balanced life.</h2>
              <p className="mt-4 text-base leading-7 text-[#5f675d]">
                Our clinical approach simplifies complex nutrition data into actionable, everyday insights that align with your biology.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
              <button
                onClick={() => onNavigateToSection("scanner")}
                className="group grid text-left md:col-span-8 gap-8 rounded-[32px] border border-[#eef0ea] bg-[#ffffff] p-8 shadow-[0_18px_50px_-35px_rgba(26,28,25,0.45)] transition hover:-translate-y-1 hover:shadow-[0_24px_70px_-36px_rgba(26,28,25,0.55)] cursor-pointer md:grid-cols-2 md:p-12"
              >
                <div className="flex flex-col justify-between gap-8">
                  <div className="space-y-6">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf5ea] text-[#4a6741]">
                      <ScanLine className="h-7 w-7" />
                    </div>
                    <div>
                      <h3 className="font-display text-3xl font-bold text-[#1a1c19]">Visual Macro Analysis</h3>
                      <p className="mt-3 text-base leading-7 text-[#5f675d]">
                        Simply point your camera. Our AI identifies ingredients and estimates micronutrient density instantly using clinical-grade recognition.
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#4a6741]">
                    Explore Scanner <ChevronRight className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
                <div className="min-h-[280px] overflow-hidden rounded-2xl border border-[#eef0ea]">
                  <img src={scannerImage} alt="Nutrition scanning interface on a phone" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                </div>
              </button>

              <button
                onClick={() => onNavigateToSection("marketplace")}
                className="flex min-h-[360px] flex-col justify-between rounded-[32px] bg-[#4a6741] p-8 text-left text-[#ffffff] shadow-[0_20px_55px_-35px_rgba(26,28,25,0.65)] transition hover:-translate-y-1 cursor-pointer md:col-span-4 md:p-12"
              >
                <div className="space-y-6">
                  <Stethoscope className="h-11 w-11" />
                  <div>
                    <h3 className="font-display text-2xl font-bold">Clinical Expert Network</h3>
                    <p className="mt-3 text-base leading-7 text-[#dce8d9]">
                      Connect with board-certified dietitians for private, clinical consultations.
                    </p>
                  </div>
                </div>
                <div className="border-t border-[#ffffff]/15 pt-8">
                  <div className="mb-4 flex -space-x-2">
                    <span className="h-9 w-9 rounded-full border-2 border-[#4a6741] bg-[#ffffff]/25" />
                    <span className="h-9 w-9 rounded-full border-2 border-[#4a6741] bg-[#ffffff]/35" />
                    <span className="h-9 w-9 rounded-full border-2 border-[#4a6741] bg-[#ffffff]/45" />
                  </div>
                  <p className="text-[10px] font-extrabold uppercase text-[#dce8d9]">240+ Specialists Active</p>
                </div>
              </button>

              <button
                onClick={() => onNavigateToSection("planner")}
                className="rounded-[32px] border border-[#eef0ea] bg-[#ffffff] p-8 text-left shadow-[0_18px_50px_-35px_rgba(26,28,25,0.45)] transition hover:-translate-y-1 cursor-pointer md:col-span-5 md:p-12"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#fcecea] text-[#9c4141]">
                  <CalendarDays className="h-7 w-7" />
                </div>
                <h3 className="mt-8 font-display text-2xl font-bold text-[#1a1c19]">Adaptive Meal Planning</h3>
                <p className="mt-3 text-base leading-7 text-[#5f675d]">
                  Dynamic plans that evolve based on your energy levels and activity.
                </p>
                <div className="mt-8 rounded-2xl bg-[#f7f8f4] p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#9c4141]" />
                    <span className="text-[10px] font-extrabold uppercase text-[#424941]">Next Meal</span>
                  </div>
                  <p className="text-sm font-bold text-[#1a1c19]">Herb-Roasted Salmon with Asparagus</p>
                </div>
              </button>

              <button
                onClick={onStartOnboarding}
                className="grid items-center gap-8 rounded-[32px] border border-[#eef0ea] bg-[#ffffff] p-8 text-left shadow-[0_18px_50px_-35px_rgba(26,28,25,0.45)] transition hover:-translate-y-1 cursor-pointer sm:grid-cols-[1fr_auto] md:col-span-7 md:p-12"
              >
                <div>
                  <h3 className="font-display text-3xl font-bold text-[#1a1c19]">Wellness Studio</h3>
                  <p className="mt-3 max-w-md text-base leading-7 text-[#5f675d]">
                    Join a curated space of clinical challenges and shared culinary research.
                  </p>
                  <span className="mt-7 inline-flex rounded-full border border-[#4a6741] px-7 py-3 text-sm font-extrabold text-[#4a6741]">
                    Enter Studio
                  </span>
                </div>
                <div className="hidden h-40 w-40 items-center justify-center rounded-full bg-[#edf5ea] text-[#4a6741] sm:flex">
                  <Infinity className="h-16 w-16" />
                </div>
              </button>
            </div>
          </div>
        </section>

        <section id="landing-pricing" className="bg-[#fdfdfb] px-6 py-28 md:px-10 md:py-36">
          <div className="mx-auto mb-20 max-w-3xl text-center">
            <h2 className="font-display text-4xl font-extrabold text-[#1a1c19] md:text-5xl">Elevate your baseline.</h2>
            <p className="mt-4 text-base leading-7 text-[#5f675d]">
              Start with essentials, or unlock the full spectrum of clinical nutrition intelligence.
            </p>
          </div>

          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 md:grid-cols-2">
            <article className="rounded-[40px] border border-[#e8e9e3] bg-[#ffffff] p-8 shadow-[0_22px_65px_-45px_rgba(26,28,25,0.55)] md:p-12">
              <h3 className="font-display text-2xl font-bold text-[#1a1c19]">Standard</h3>
              <p className="mt-2 text-[#5f675d]">Essential awareness for everyone.</p>
              <ul className="mt-10 space-y-5 text-sm font-semibold text-[#424941]">
                {["Daily Bio-Diary", "Standard Macro Scanning", "Community Insights"].map((item) => (
                  <li key={item} className="flex items-center gap-4">
                    <Check className="h-4 w-4 text-[#91a88a]" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-16 border-t border-[#eef0ea] pt-10">
                <p className="font-display text-4xl font-extrabold text-[#1a1c19]">
                  $0 <span className="text-base font-medium text-[#727970]">/ forever</span>
                </p>
                <button
                  onClick={onStartOnboarding}
                  className="mt-6 w-full rounded-2xl border border-[#d9ded7] py-5 text-sm font-extrabold text-[#424941] transition hover:bg-[#f7f8f4] cursor-pointer"
                >
                  Create Free Account
                </button>
              </div>
            </article>

            <article className="relative rounded-[40px] bg-[#4a6741] p-8 text-[#ffffff] shadow-[0_28px_75px_-40px_rgba(26,28,25,0.75)] md:p-12">
              <span className="absolute right-8 top-8 rounded-full bg-[#ffffff]/20 px-4 py-1.5 text-[10px] font-extrabold uppercase text-[#ffffff]">
                Recommended
              </span>
              <h3 className="font-display text-2xl font-bold">Clinical Pro</h3>
              <p className="mt-2 text-[#dce8d9]">Full access to medical-grade precision.</p>
              <ul className="mt-10 space-y-5 text-sm font-semibold text-[#ffffff]">
                {["Unlimited Micronutrient Scans", "Monthly Expert Consultation", "Advanced Biomarker Integration", "Predictive Health Modeling"].map((item) => (
                  <li key={item} className="flex items-center gap-4">
                    <ShieldCheck className="h-4 w-4 text-[#c0eec1]" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-16 border-t border-[#ffffff]/15 pt-10">
                <p className="font-display text-4xl font-extrabold">
                  $19 <span className="text-base font-medium text-[#dce8d9]">/ month</span>
                </p>
                <button
                  onClick={onStartOnboarding}
                  className="mt-6 w-full rounded-2xl bg-[#ffffff] py-5 text-sm font-extrabold text-[#4a6741] transition hover:bg-[#f7f8f4] cursor-pointer"
                >
                  Upgrade to Pro
                </button>
              </div>
            </article>
          </div>
        </section>
      </main>

      <footer id="landing-footer" className="border-t border-[#eef0ea] bg-[#ffffff] px-6 py-12 text-[#727970] md:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <span className="block font-display text-2xl font-extrabold text-[#4a6741]">Vitabite</span>
            <p className="mt-2 max-w-md text-sm">Clinical wellness through organic intelligence.</p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs font-extrabold uppercase">
            <button className="hover:text-[#4a6741] cursor-pointer">Privacy</button>
            <button className="hover:text-[#4a6741] cursor-pointer">Terms</button>
            <button className="hover:text-[#4a6741] cursor-pointer">Security</button>
          </div>
        </div>
      </footer>
    </div>
  );
}
