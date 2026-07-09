import React from "react";
import { AppSection } from "../types";
import { Sparkles, Brain, Scan, Users, Calendar, ArrowRight, ShieldCheck, Check } from "lucide-react";

interface LandingPageProps {
  onStartOnboarding: () => void;
  onNavigateToSection: (section: AppSection) => void;
}

export default function LandingPage({ onStartOnboarding, onNavigateToSection }: LandingPageProps) {
  return (
    <div id="landing-page-root" className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-amber-500 selection:text-black">
      {/* Premium Header */}
      <header id="landing-header" className="border-b border-neutral-900 bg-neutral-950/80 backdrop-blur-md sticky top-0 z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500/10 text-amber-500 p-2.5 rounded-xl border border-amber-500/20">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <span className="font-display font-bold text-xl tracking-tight text-white block">VITABITE</span>
              <span className="font-mono text-[10px] text-amber-500 tracking-widest uppercase block">Organic Intelligence</span>
            </div>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-medium text-neutral-400">
            <button onClick={() => onNavigateToSection("dashboard")} className="hover:text-white transition-colors cursor-pointer">Dashboard</button>
            <button onClick={() => onNavigateToSection("scanner")} className="hover:text-white transition-colors cursor-pointer">AI Scanner</button>
            <button onClick={() => onNavigateToSection("marketplace")} className="hover:text-white transition-colors cursor-pointer">Expert Network</button>
            <button onClick={() => onNavigateToSection("planner")} className="hover:text-white transition-colors cursor-pointer">Planner</button>
          </nav>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigateToSection("dashboard")}
              className="text-sm font-medium text-neutral-300 hover:text-white transition"
            >
              Sign In
            </button>
            <button
              onClick={onStartOnboarding}
              id="landing-btn-cta-header"
              className="bg-amber-500 hover:bg-amber-400 text-neutral-950 px-5 py-2 rounded-xl text-sm font-semibold transition shadow-lg shadow-amber-500/10 cursor-pointer"
            >
              Start Free Analysis
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="landing-hero" className="relative px-6 py-20 md:py-32 overflow-hidden border-b border-neutral-900">
        <div className="absolute inset-0 bg-radial-gradient from-amber-500/5 via-transparent to-transparent opacity-70 pointer-events-none" />
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-amber-500 text-xs font-mono mb-8 tracking-wider uppercase">
            <Brain className="w-3.5 h-3.5" /> Clinical Wellness & Organic Intelligence
          </div>
          <h1 className="font-display font-extrabold text-5xl md:text-7xl text-white tracking-tight leading-tight mb-8">
            Organic Intelligence for the <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-200">
              Conscious Eater
            </span>
          </h1>
          <p className="text-neutral-400 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed mb-12">
            Vitabite fuses medical clinical research with intuitive AI to optimize your dietary genome. 
            Scan food compounds, consult certified metabolic experts, and automate your shopping in real time.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <button
              onClick={onStartOnboarding}
              id="landing-btn-cta-hero"
              className="w-full sm:w-auto bg-white text-neutral-950 hover:bg-neutral-200 px-8 py-4 rounded-2xl text-base font-bold transition flex items-center justify-center gap-3 shadow-xl cursor-pointer"
            >
              Begin Onboarding <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigateToSection("scanner")}
              className="w-full sm:w-auto bg-neutral-900 hover:bg-neutral-800 text-white px-8 py-4 rounded-2xl text-base font-semibold border border-neutral-800 transition flex items-center justify-center gap-3 cursor-pointer"
            >
              <Scan className="w-5 h-5 text-amber-500" /> Explore AI Food Scanner
            </button>
          </div>

          {/* Luxury Floating UI Preview Mockup */}
          <div id="landing-preview-mockup" className="relative max-w-4xl mx-auto rounded-3xl border border-neutral-800 bg-neutral-900/40 p-2 shadow-2xl backdrop-blur-sm">
            <div className="rounded-2xl border border-neutral-800/80 bg-neutral-950 overflow-hidden relative aspect-video flex flex-col md:flex-row">
              <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between text-left border-b md:border-b-0 md:border-r border-neutral-900">
                <div>
                  <div className="flex items-center gap-2 text-amber-500 font-mono text-xs mb-3">
                    <ShieldCheck className="w-4 h-4" /> BIOMARKER SWAP RATIO
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Cauliflower Tahini Bowl</h3>
                  <p className="text-neutral-400 text-xs leading-relaxed mb-4">
                    Replacing starch-heavy polished white rice with active fiber-rich brassica cauliflower base reduces postprandial glucose spike by 40%.
                  </p>
                </div>
                <div className="bg-neutral-900/50 rounded-xl p-4 border border-neutral-800/50">
                  <div className="text-[10px] text-neutral-500 font-mono mb-2">GLYCEMIC COMPENSATION PROTOCOL</div>
                  <div className="flex justify-between items-center text-sm font-mono text-white">
                    <span>Original White Rice</span>
                    <span className="text-red-400 font-bold">340 kcal</span>
                  </div>
                  <div className="flex justify-between items-center text-sm font-mono text-white mt-1">
                    <span>Cauliflower Steamed</span>
                    <span className="text-emerald-400 font-bold">110 kcal</span>
                  </div>
                  <div className="border-t border-neutral-800 my-2 pt-1.5 flex justify-between items-center text-xs text-amber-500 font-bold">
                    <span>Net Caloric Optimization</span>
                    <span>-230 kcal</span>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2 relative bg-neutral-900 flex items-center justify-center overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800" 
                  alt="Buddha Bowl Preview" 
                  className="absolute inset-0 w-full h-full object-cover opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent" />
                
                {/* Simulated hotspots */}
                <div className="absolute top-[35%] left-[25%] group cursor-pointer">
                  <span className="flex h-3 w-3 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                  </span>
                  <div className="absolute top-4 left-0 bg-neutral-950/95 border border-neutral-800 text-white text-[10px] font-mono px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-20">
                    Roasted Sweet Potato: 105 kcal
                  </div>
                </div>
                <div className="absolute top-[55%] left-[65%] group cursor-pointer">
                  <span className="flex h-3 w-3 relative">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                  </span>
                  <div className="absolute top-4 left-0 bg-neutral-950/95 border border-neutral-800 text-white text-[10px] font-mono px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-20">
                    Fresh Hass Avocado: 160 kcal
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Feature Grid */}
      <section id="landing-features" className="px-6 py-24 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-amber-500 text-xs tracking-widest uppercase mb-3 block">Organic Ecosystem</span>
          <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white">Clinical Intelligence Modules</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div id="feature-card-scanner" className="bg-neutral-900/40 border border-neutral-900 rounded-3xl p-8 hover:border-amber-500/20 hover:bg-neutral-900/60 transition group cursor-pointer" onClick={() => onNavigateToSection("scanner")}>
            <div className="bg-amber-500/10 text-amber-500 w-12 h-12 rounded-2xl flex items-center justify-center border border-amber-500/20 mb-6 group-hover:scale-110 transition">
              <Scan className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Visual Compound Scan</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Dissect meal density, raw proteins, complex starches, and inflammation indices using high-precision vision AI.
            </p>
          </div>

          <div id="feature-card-experts" className="bg-neutral-900/40 border border-neutral-900 rounded-3xl p-8 hover:border-amber-500/20 hover:bg-neutral-900/60 transition group cursor-pointer" onClick={() => onNavigateToSection("marketplace")}>
            <div className="bg-amber-500/10 text-amber-500 w-12 h-12 rounded-2xl flex items-center justify-center border border-amber-500/20 mb-6 group-hover:scale-110 transition">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Expert Clinical Desk</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Instantly connect with board-certified endocrinologists, metabolic scientists, and certified kinesiologists.
            </p>
          </div>

          <div id="feature-card-planner" className="bg-neutral-900/40 border border-neutral-900 rounded-3xl p-8 hover:border-amber-500/20 hover:bg-neutral-900/60 transition group cursor-pointer" onClick={() => onNavigateToSection("planner")}>
            <div className="bg-amber-500/10 text-amber-500 w-12 h-12 rounded-2xl flex items-center justify-center border border-amber-500/20 mb-6 group-hover:scale-110 transition">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Shopping Synthesizer</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Compile biomarker-aligned weekly menus, tick off shopping list categories, and push orders directly to Instacart.
            </p>
          </div>

          <div id="feature-card-studio" className="bg-neutral-900/40 border border-neutral-900 rounded-3xl p-8 hover:border-amber-500/20 hover:bg-neutral-900/60 transition group">
            <div className="bg-amber-500/10 text-amber-500 w-12 h-12 rounded-2xl flex items-center justify-center border border-amber-500/20 mb-6 group-hover:scale-110 transition">
              <Brain className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Community Studio</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Share personalized therapeutic protocols, subscribe to certified diets, and maintain your caloric log streak.
            </p>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section id="landing-pricing" className="bg-neutral-900/20 border-t border-b border-neutral-900 py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="font-mono text-amber-500 text-xs tracking-widest uppercase mb-3 block">Membership Tiers</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white mb-4">Invest in Your Biomarkers</h2>
            <p className="text-neutral-400 text-sm md:text-base max-w-xl mx-auto">
              Select the degree of analytical depth you require. Standard client diaries are always free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Standard Tier */}
            <div className="border border-neutral-800 bg-neutral-950/50 rounded-3xl p-8 md:p-10 flex flex-col justify-between">
              <div>
                <span className="font-mono text-neutral-500 text-xs uppercase tracking-wider block mb-2">Standard Tier</span>
                <h3 className="text-2xl font-bold text-white mb-4">Conscious Eater</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-extrabold text-white">$0</span>
                  <span className="text-neutral-500 text-sm">/ month</span>
                </div>
                <ul className="space-y-4 text-sm text-neutral-400 mb-8">
                  <li className="flex gap-3"><Check className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> 5 AI visual food scans per day</li>
                  <li className="flex gap-3"><Check className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> Basic macronutrient logs</li>
                  <li className="flex gap-3"><Check className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> Weekly meal planner overview</li>
                  <li className="flex gap-3"><Check className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> Access to standard forum</li>
                </ul>
              </div>
              <button onClick={onStartOnboarding} className="w-full bg-neutral-900 hover:bg-neutral-800 text-white font-semibold py-3 px-4 rounded-xl border border-neutral-800 transition cursor-pointer">
                Access Standard Desk
              </button>
            </div>

            {/* Pro Tier */}
            <div className="border-2 border-amber-500/40 bg-neutral-900/60 rounded-3xl p-8 md:p-10 flex flex-col justify-between relative">
              <div className="absolute top-5 right-5 bg-amber-500/10 text-amber-500 border border-amber-500/20 font-mono text-[9px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                Most Popular
              </div>
              <div>
                <span className="font-mono text-amber-500 text-xs uppercase tracking-wider block mb-2">Clinical Pro Tier</span>
                <h3 className="text-2xl font-bold text-white mb-4">Metabolic Architect</h3>
                <div className="flex items-baseline gap-1 mb-8">
                  <span className="text-4xl font-extrabold text-white">$19</span>
                  <span className="text-neutral-500 text-sm">/ month</span>
                </div>
                <ul className="space-y-4 text-sm text-neutral-300 mb-8">
                  <li className="flex gap-3"><Check className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> Infinite AI visual scans & hotspot analysis</li>
                  <li className="flex gap-3"><Check className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> Direct clinical expert live chat desk</li>
                  <li className="flex gap-3"><Check className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> Intelligent swaps featuring deep molecular reasonings</li>
                  <li className="flex gap-3"><Check className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> Biometric-synchronized shopping synthesizers</li>
                  <li className="flex gap-3"><Check className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" /> Unlimited Instacart checkout exports</li>
                </ul>
              </div>
              <button onClick={onStartOnboarding} className="w-full bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold py-3 px-4 rounded-xl transition shadow-lg shadow-amber-500/20 cursor-pointer">
                Unlock Clinical Pro
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="landing-testimonials" className="px-6 py-24 max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-amber-500 text-xs tracking-widest uppercase mb-3 block">Peer Validation</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-white">Validated by Eaters & Experts</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-neutral-900/30 border border-neutral-900 rounded-3xl p-8 relative">
            <p className="text-neutral-300 text-base leading-relaxed mb-6 italic">
              "Vitabite completely reversed my mid-day brain fog by swapping canola-heavy lunch dressings with cold-pressed olive oil & organic tahini. The biochemical rationales given for each swap helped me truly understand my nutrition."
            </p>
            <div>
              <div className="font-semibold text-white">Sarah Jenkins</div>
              <div className="text-neutral-500 text-xs font-mono">Product Designer & Long-Distance Runner</div>
            </div>
          </div>

          <div className="bg-neutral-900/30 border border-neutral-900 rounded-3xl p-8 relative">
            <p className="text-neutral-300 text-base leading-relaxed mb-6 italic">
              "The integration of precise biochemical explanations directly into real-time food swapping makes Vitabite an outstanding clinical asset. Our clinic recommends this to metabolic syndrome clients who need durable daily dietary accountability."
            </p>
            <div>
              <div className="font-semibold text-white">Dr. Marcus Chen</div>
              <div className="text-neutral-500 text-xs font-mono">Director of Metabolic Research, ClinMet Laboratories</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="landing-footer" className="border-t border-neutral-900 bg-neutral-950 px-6 py-12 text-center text-neutral-500 text-xs font-mono">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <span className="font-sans font-bold text-white text-sm block tracking-wider">VITABITE</span>
            <span>CLINICAL WELLNESS & ORGANIC INTELLIGENCE © {new Date().getFullYear()}</span>
          </div>
          <div className="flex gap-6">
            <span className="hover:text-neutral-300 cursor-pointer">Protocol Registry</span>
            <span className="hover:text-neutral-300 cursor-pointer">Expert Code of Conduct</span>
            <span className="hover:text-neutral-300 cursor-pointer">Biometric Privacy</span>
            <span className="hover:text-neutral-300 cursor-pointer">Terms & Therapeutics</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
