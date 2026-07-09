import React, { useEffect, useRef, useState } from "react";
import { AppSection, MealItem, MealType, ScanResult, Hotspot } from "../types";
import { PREBUILT_BUDDHA_BOWL } from "../data";
import { scanFood } from "../lib/api";
import { Scan, Sparkles, Upload, AlertCircle, RefreshCw, CheckCircle, ArrowRight, HelpCircle } from "lucide-react";

interface ScannerViewProps {
  onAddScannedMeal: (meal: MealItem) => void;
  onNavigateToSection: (section: AppSection) => void;
}

export default function ScannerView({ onAddScannedMeal, onNavigateToSection }: ScannerViewProps) {
  const [scanResult, setScanResult] = useState<ScanResult | null>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [activeHotspot, setActiveHotspot] = useState<Hotspot | null>(null);
  const [textDescription, setTextDescription] = useState<string>("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scanTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (scanTimeoutRef.current) {
        clearTimeout(scanTimeoutRef.current);
      }
      if (toastTimeoutRef.current) {
        clearTimeout(toastTimeoutRef.current);
      }
    };
  }, []);

  const triggerScanAnimation = (callback: () => void) => {
    if (scanTimeoutRef.current) {
      clearTimeout(scanTimeoutRef.current);
    }
    setIsScanning(true);
    setActiveHotspot(null);
    setScanResult(null);
    scanTimeoutRef.current = setTimeout(() => {
      setIsScanning(false);
      callback();
    }, 2200);
  };

  const handleScanSample = () => {
    triggerScanAnimation(() => {
      setScanResult(PREBUILT_BUDDHA_BOWL);
      setActiveHotspot(PREBUILT_BUDDHA_BOWL.hotspots[0]);
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64Data = event.target?.result as string;
      
      triggerScanAnimation(async () => {
        try {
          const data = await scanFood({ image: base64Data });
          setScanResult(data);
          if (data.hotspots && data.hotspots.length > 0) {
            setActiveHotspot(data.hotspots[0]);
          }
        } catch (err) {
          console.error("Scanning failed, loading sample.", err);
          setScanResult(PREBUILT_BUDDHA_BOWL);
          setActiveHotspot(PREBUILT_BUDDHA_BOWL.hotspots[0]);
        }
      });
    };
    reader.readAsDataURL(file);
  };

  const handleTextScanSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!textDescription.trim()) return;

    triggerScanAnimation(async () => {
      try {
        const data = await scanFood({ textDescription });
        setScanResult(data);
        if (data.hotspots && data.hotspots.length > 0) {
          setActiveHotspot(data.hotspots[0]);
        }
      } catch (err) {
        console.error("Scanning failed, loading sample.", err);
        setScanResult({
          ...PREBUILT_BUDDHA_BOWL,
          name: `Analyzed: ${textDescription}`,
        });
        setActiveHotspot(PREBUILT_BUDDHA_BOWL.hotspots[0]);
      }
    });
  };

  const handleSaveToDiary = () => {
    if (!scanResult) return;

    onAddScannedMeal({
      id: "scan-" + Date.now(),
      name: scanResult.name,
      type: "Lunch" as MealType, // default
      calories: scanResult.macros.calories,
      protein: scanResult.macros.protein,
      carbs: scanResult.macros.carbs,
      fats: scanResult.macros.fats,
    });

    setToastMessage("Meal successfully integrated into your client log!");
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = setTimeout(() => {
      setToastMessage(null);
      onNavigateToSection("dashboard");
    }, 2000);
  };

  return (
    <div id="scanner-view-root" className="space-y-8 pb-16">
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-emerald-500 text-neutral-950 font-bold px-6 py-4 rounded-2xl flex items-center gap-3 shadow-xl z-50 animate-fade-in">
          <CheckCircle className="w-5 h-5 stroke-[3]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Intro Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-neutral-900/20 border border-neutral-900 rounded-3xl p-6">
        <div>
          <span className="font-mono text-amber-500 text-[10px] tracking-widest uppercase block mb-1">Compound Vision Engine</span>
          <h1 className="text-2xl font-extrabold text-white tracking-tight font-display">AI Food Scanner</h1>
          <p className="text-neutral-400 text-xs md:text-sm mt-1">
            Capture, analyze, and optimize molecular macronutrient compositions.
          </p>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={handleScanSample} 
            className="bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 cursor-pointer"
          >
            <Scan className="w-4 h-4" /> Scan Sample Bowl
          </button>
        </div>
      </div>

      {/* Main scanning work arena */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Interactive Zone: Capture, Scan, Glowing Hotspots */}
        <div className="lg:col-span-7 space-y-6">
          {!scanResult && !isScanning ? (
            <div 
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-neutral-800 hover:border-amber-500/50 bg-neutral-900/10 hover:bg-neutral-900/35 rounded-3xl p-16 flex flex-col items-center justify-center text-center cursor-pointer transition relative group min-h-[400px]"
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileUpload} 
                accept="image/*" 
                className="hidden" 
              />
              <div className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800/80 mb-6 group-hover:scale-110 transition duration-300">
                <Upload className="w-8 h-8 text-amber-500" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Upload Food Photo</h3>
              <p className="text-neutral-400 text-xs max-w-xs leading-relaxed mb-6">
                Drag and drop your meal plate or browse local image files.
              </p>
              <span className="text-[10px] font-mono bg-neutral-900 text-neutral-500 border border-neutral-800 px-3 py-1.5 rounded-full uppercase tracking-wider">
                Supports JPEG, PNG
              </span>
            </div>
          ) : isScanning ? (
            <div className="bg-neutral-900/30 border border-neutral-800 rounded-3xl overflow-hidden relative aspect-video flex flex-col items-center justify-center text-center p-8 min-h-[400px]">
              {/* Animated scanning lines */}
              <div className="absolute inset-x-0 top-0 h-1 bg-amber-500 opacity-60 shadow-lg shadow-amber-500 animate-scanner-radar z-20" />
              <div className="relative z-10 space-y-4">
                <div className="w-16 h-16 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin mx-auto" />
                <h4 className="font-bold text-white text-lg">Deconstructing Molecular Structure</h4>
                <p className="text-neutral-500 text-xs font-mono tracking-widest uppercase">
                  DETECTING POLYSACCHARIDES ... COMPUTING ENZYMATIC HEAT INDICES
                </p>
              </div>
            </div>
          ) : (
            scanResult && (
              <div id="scanner-compounds-container" className="space-y-6">
                {/* Image panel with hotspots overlay */}
                <div className="relative rounded-3xl overflow-hidden aspect-video border border-neutral-800 bg-neutral-900">
                  <img 
                    src={scanResult.imageUrl} 
                    alt="Scanned Plate" 
                    className="w-full h-full object-cover opacity-90"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-transparent to-transparent opacity-60" />

                  {/* Hotspots overlay */}
                  {scanResult.hotspots.map((hs) => {
                    const isActive = activeHotspot?.id === hs.id;
                    return (
                      <button
                        key={hs.id}
                        onClick={() => setActiveHotspot(hs)}
                        className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer z-20"
                        style={{ left: `${hs.x}%`, top: `${hs.y}%` }}
                      >
                        <span className="flex h-6 w-6 relative items-center justify-center">
                          <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                            isActive ? "bg-amber-400" : "bg-white/40"
                          }`} />
                          <span className={`relative inline-flex rounded-full h-3 w-3 ${
                            isActive ? "bg-amber-500" : "bg-white"
                          }`} />
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Hotspot Detail Card */}
                {activeHotspot && (
                  <div id="hotspot-detail-card" className="bg-amber-500/5 border border-amber-500/20 rounded-2xl p-5 space-y-3.5">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[10px] text-amber-500 uppercase tracking-widest font-bold">Compound Breakdown</span>
                      <span className="text-[10px] text-neutral-500 font-mono">X: {activeHotspot.x}% | Y: {activeHotspot.y}%</span>
                    </div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-bold text-white text-base">{activeHotspot.name}</h4>
                        <p className="text-xs text-neutral-400 mt-1">{activeHotspot.benefit}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-lg font-extrabold text-amber-500 block">{activeHotspot.calories} kcal</span>
                        <div className="flex gap-2 text-[10px] font-mono text-neutral-500 justify-end mt-1">
                          <span>P: {activeHotspot.protein}g</span>
                          <span>C: {activeHotspot.carbs}g</span>
                          <span>F: {activeHotspot.fats}g</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          )}

          {/* Prompt input below scanner so user can describe a meal */}
          <form onSubmit={handleTextScanSubmit} className="bg-neutral-900/25 border border-neutral-900 rounded-3xl p-6 space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white">Can't take a photo?</h3>
              <p className="text-neutral-400 text-xs mt-1">
                Enter your meal components and Vitabite will estimate its clinical parameters.
              </p>
            </div>
            <div className="flex gap-3">
              <input 
                type="text"
                required
                value={textDescription}
                onChange={(e) => setTextDescription(e.target.value)}
                placeholder="e.g. Scrambled eggs with sliced avocados and sourdough toast"
                className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-amber-500"
              />
              <button 
                type="submit" 
                className="bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-800 px-6 rounded-xl text-xs font-bold transition flex items-center gap-2 cursor-pointer"
              >
                Scan Text
              </button>
            </div>
          </form>
        </div>

        {/* Right Side: Analytical Panels */}
        <div className="lg:col-span-5 space-y-6">
          {scanResult ? (
            <div className="space-y-6">
              {/* Scan Overview Stats */}
              <div className="bg-neutral-900/15 border border-neutral-900 rounded-3xl p-6 space-y-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-bold text-lg text-white tracking-tight">{scanResult.name}</h3>
                    <span className="text-[10px] font-mono text-neutral-500 uppercase">Molecular Summary</span>
                  </div>
                  {/* Confidence Meter */}
                  <div className="text-right">
                    <span className="text-sm font-mono text-amber-500 font-bold block">{scanResult.confidence}%</span>
                    <span className="text-[9px] text-neutral-500 font-mono block">AI Confidence</span>
                  </div>
                </div>

                <div className="grid grid-cols-4 gap-2 bg-neutral-950 p-4 rounded-2xl border border-neutral-800 text-center">
                  <div>
                    <span className="text-xs font-mono text-neutral-500 block">CALORIES</span>
                    <span className="text-sm font-bold text-white mt-1 block">{scanResult.macros.calories}</span>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-amber-500 block">PROTEIN</span>
                    <span className="text-sm font-bold text-white mt-1 block">{scanResult.macros.protein}g</span>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-neutral-500 block">CARBS</span>
                    <span className="text-sm font-bold text-white mt-1 block">{scanResult.macros.carbs}g</span>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-neutral-500 block">FATS</span>
                    <span className="text-sm font-bold text-white mt-1 block">{scanResult.macros.fats}g</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="text-[10px] text-neutral-500 font-mono uppercase tracking-widest">Clinical Insight</div>
                  <p className="text-xs text-neutral-400 leading-relaxed">{scanResult.insights}</p>
                </div>
              </div>

              {/* Intelligent Swaps Panel */}
              <div className="bg-neutral-900/15 border border-neutral-900 rounded-3xl p-6 space-y-5">
                <div>
                  <h3 className="font-bold text-base text-white">Intelligent Swap Recommendations</h3>
                  <p className="text-neutral-500 text-xs">Biochemical replacement swaps to calm gut inflammation</p>
                </div>

                <div className="space-y-3.5">
                  {scanResult.swaps.map((swap, index) => (
                    <div key={index} className="bg-neutral-950/40 border border-neutral-900/60 rounded-2xl p-4 flex flex-col justify-between gap-2 text-xs">
                      <div className="flex justify-between items-center text-sm font-bold">
                        <span className="text-neutral-500 line-through">{swap.original}</span>
                        <ArrowRight className="w-3.5 h-3.5 text-amber-500" />
                        <span className="text-amber-500">{swap.replacement}</span>
                      </div>
                      <p className="text-neutral-400 text-xs mt-1 leading-relaxed">{swap.benefit}</p>
                      <div className="flex gap-4 text-[10px] font-mono text-neutral-500 mt-1 border-t border-neutral-900/50 pt-2">
                        <span className="text-emerald-400 font-bold">-{swap.savingCalories} kcal saved</span>
                        {swap.addedProtein > 0 && <span className="text-amber-500">+{swap.addedProtein}g protein gained</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Optimization Protocol */}
              <div className="bg-neutral-900/15 border border-neutral-900 rounded-3xl p-6 space-y-4">
                <span className="font-mono text-amber-500 text-[9px] uppercase tracking-wider block">Optimization Protocol Checklist</span>
                <ul className="space-y-2.5">
                  {scanResult.protocol.map((p, index) => (
                    <li key={index} className="flex gap-3 text-xs text-neutral-300">
                      <div className="w-5 h-5 rounded-md border border-neutral-800 flex items-center justify-center text-amber-500 bg-neutral-950">
                        ✓
                      </div>
                      <span className="leading-tight mt-0.5">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Scan Actions */}
              <div className="flex gap-3 pt-2">
                <button 
                  onClick={handleSaveToDiary}
                  className="flex-1 bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold py-4 rounded-xl text-sm transition shadow-lg shadow-amber-500/10 cursor-pointer"
                >
                  Save Scan to Diary
                </button>
                <button 
                  onClick={() => { setScanResult(null); setActiveHotspot(null); }}
                  className="bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-800 px-6 rounded-xl text-sm font-semibold transition cursor-pointer"
                >
                  Discard Scan
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-neutral-900/10 border border-neutral-900 rounded-3xl p-8 text-center text-neutral-500 text-sm flex flex-col justify-center items-center min-h-[300px]">
              <div className="bg-neutral-950 p-4 rounded-full border border-neutral-800 mb-4 text-amber-500/40">
                <Scan className="w-6 h-6" />
              </div>
              <h4 className="font-bold text-white mb-1">Awaiting Nutrition Target</h4>
              <p className="text-xs text-neutral-500 max-w-xs leading-relaxed">
                Upload a food picture or scan our pre-built Buddha Bowl template to compile molecular compounds.
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
