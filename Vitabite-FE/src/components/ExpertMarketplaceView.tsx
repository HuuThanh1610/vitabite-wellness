import React, { useState } from "react";
import { Expert, ChatMessage } from "../types";
import { MOCK_EXPERTS } from "../data";
import { sendExpertChat } from "../lib/api";
import { Search, Star, DollarSign, Calendar, MessageSquare, ArrowLeft, Send, Sparkles, Brain, CheckCircle } from "lucide-react";

export default function ExpertMarketplaceView() {
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSpecialty, setSelectedSpecialty] = useState<string>("");
  const [maxRate, setMaxRate] = useState<number>(220);

  // Chat conversation state
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [currentUserMessage, setCurrentUserMessage] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);

  // Filter experts
  const filteredExperts = MOCK_EXPERTS.filter((exp) => {
    const matchesSearch = exp.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          exp.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSpecialty = !selectedSpecialty || exp.specialty === selectedSpecialty;
    const matchesRate = exp.rate <= maxRate;
    return matchesSearch && matchesSpecialty && matchesRate;
  });

  const handleOpenConsultation = (expert: Expert) => {
    setSelectedExpert(expert);
    setCurrentUserMessage("");
    setChatMessages([
      {
        id: "intro",
        sender: "expert",
        text: `Welcome to my clinical desk. I am ${expert.name}, specializing in ${expert.specialty}. How can I support your nutritional biology or biometric pathways today?`,
        timestamp: new Date(),
      }
    ]);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUserMessage.trim() || !selectedExpert) return;

    const userMsg: ChatMessage = {
      id: "u-" + Date.now(),
      sender: "user",
      text: currentUserMessage,
      timestamp: new Date(),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setCurrentUserMessage("");
    setIsTyping(true);

    try {
      const historyPayload = chatMessages.map((m) => ({
        sender: m.sender,
        text: m.text,
      }));

      const data = await sendExpertChat({
        expertId: selectedExpert.id,
        expertName: selectedExpert.name,
        specialty: selectedExpert.specialty,
        bio: selectedExpert.bio,
        messageHistory: historyPayload,
        message: userMsg.text,
      });
      
      const expertMsg: ChatMessage = {
        id: "exp-" + Date.now(),
        sender: "expert",
        text: data.text,
        timestamp: new Date(),
      };

      setChatMessages((prev) => [...prev, expertMsg]);
    } catch (err) {
      console.error("Consultation fetch failed:", err);
      // Fallback
      const fallbackMsg: ChatMessage = {
        id: "exp-err-" + Date.now(),
        sender: "expert",
        text: "My apologies. Our clinical telemetry experienced a momentary sync delay. Please ensure your Vitabite server and workspace API keys are online. In the meantime, let's proceed with standard protocol adjustments.",
        timestamp: new Date(),
      };
      setChatMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div id="expert-marketplace-root" className="pb-16 space-y-8">
      {selectedExpert ? (
        /* Immersive AI Consultation Chat Interface */
        <div id="expert-consultation-desk" className="bg-neutral-950 border border-neutral-800 rounded-3xl overflow-hidden flex flex-col h-[650px] animate-fade-in relative z-20">
          {/* Chat Header */}
          <div className="border-b border-neutral-800 bg-neutral-900/35 p-6 flex justify-between items-center shrink-0">
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setSelectedExpert(null)}
                className="p-2 rounded-xl bg-neutral-900 border border-neutral-800 hover:text-white transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <img 
                src={selectedExpert.avatarUrl} 
                alt={selectedExpert.name} 
                className="w-12 h-12 rounded-full object-cover border border-amber-500/20"
              />
              <div>
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  {selectedExpert.name} <span className="bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-mono text-[8px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Clinical Advisor</span>
                </h3>
                <p className="text-neutral-400 text-xs mt-0.5">{selectedExpert.title}</p>
              </div>
            </div>

            <div className="hidden sm:flex gap-4 text-xs font-mono text-neutral-500">
              <div>RATE: <span className="text-white font-bold">${selectedExpert.rate}/hr</span></div>
              <div>RATING: <span className="text-white font-bold">{selectedExpert.rating} ★</span></div>
            </div>
          </div>

          {/* Chat Messages Log scrollable area */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-neutral-950/20">
            {chatMessages.map((msg) => {
              const isUser = msg.sender === "user";
              return (
                <div key={msg.id} className={`flex ${isUser ? "justify-end" : "justify-start"} items-start gap-3.5`}>
                  {!isUser && (
                    <div className="bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20 text-amber-500 shrink-0">
                      <Brain className="w-4 h-4" />
                    </div>
                  )}
                  <div className={`max-w-xl rounded-2xl p-4 text-sm leading-relaxed ${
                    isUser 
                      ? "bg-amber-500 text-neutral-950 font-medium rounded-tr-none" 
                      : "bg-neutral-900/60 border border-neutral-800 text-neutral-200 rounded-tl-none"
                  }`}>
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                    <span className={`text-[9px] block mt-2 text-right ${isUser ? "text-neutral-950/60" : "text-neutral-500"}`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex justify-start items-center gap-3">
                <div className="bg-amber-500/10 p-2.5 rounded-xl border border-amber-500/20 text-amber-500 shrink-0 animate-pulse">
                  <Brain className="w-4 h-4" />
                </div>
                <div className="bg-neutral-900/40 border border-neutral-800 rounded-2xl p-4 text-neutral-500 font-mono text-[10px] uppercase tracking-wider animate-pulse">
                  Advisor is analyzing biomarker ratios ...
                </div>
              </div>
            )}
          </div>

          {/* Chat Entry Input Bar */}
          <form onSubmit={handleSendMessage} className="border-t border-neutral-800 bg-neutral-900/35 p-5 flex gap-3.5 shrink-0">
            <input 
              type="text" 
              required
              value={currentUserMessage}
              onChange={(e) => setCurrentUserMessage(e.target.value)}
              placeholder={`Ask ${selectedExpert.name} about your biomarkers or customized swaps...`}
              className="flex-1 bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-amber-500"
            />
            <button 
              type="submit" 
              className="bg-amber-500 hover:bg-amber-400 text-neutral-950 p-3.5 rounded-xl transition flex items-center justify-center cursor-pointer"
            >
              <Send className="w-5 h-5 stroke-[2.5]" />
            </button>
          </form>
        </div>
      ) : (
        /* Primary Marketplace Explorer Section */
        <>
          {/* Header intro */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-neutral-900/20 border border-neutral-900 rounded-3xl p-6">
            <div>
              <span className="font-mono text-amber-500 text-[10px] tracking-widest uppercase block mb-1">Human Intelligence Network</span>
              <h1 className="text-2xl font-extrabold text-white tracking-tight font-display">Expert Marketplace</h1>
              <p className="text-neutral-400 text-xs md:text-sm mt-1">
                Consult with verified clinical dietitians, sleep biologists, and endocrinologists.
              </p>
            </div>
          </div>

          {/* Grid Layout: Filter Sidebar on Left, Experts Cards on Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Filter Sidebar */}
            <div className="lg:col-span-3 bg-neutral-900/15 border border-neutral-900 rounded-3xl p-6 space-y-6">
              <div className="space-y-2">
                <label className="text-xs font-mono text-neutral-500 uppercase tracking-widest block">Search Experts</label>
                <div className="relative">
                  <Search className="absolute left-3.5 top-3 w-4 h-4 text-neutral-600" />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g. Elena, sleep..." 
                    className="w-full bg-neutral-900 border border-neutral-850 rounded-xl pl-10 pr-4 py-2 text-sm text-neutral-200 placeholder-neutral-600 focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-3.5">
                <span className="text-xs font-mono text-neutral-500 uppercase tracking-widest block">Specialty filters</span>
                <div className="space-y-2">
                  {["Clinical Nutrition", "Sleep Science", "Hormonal Health", "Integrative Medicine"].map((spec) => (
                    <button
                      key={spec}
                      onClick={() => setSelectedSpecialty(selectedSpecialty === spec ? "" : spec)}
                      className={`w-full text-left text-xs p-2.5 rounded-lg border transition ${
                        selectedSpecialty === spec 
                          ? "border-amber-500/50 bg-amber-500/5 text-white font-bold" 
                          : "border-neutral-850 bg-neutral-900/40 text-neutral-400 hover:text-white"
                      }`}
                    >
                      {spec}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-xs font-mono">
                  <span className="text-neutral-500 uppercase">Max Hourly Rate</span>
                  <span className="text-white font-bold">${maxRate}/hr</span>
                </div>
                <input 
                  type="range" 
                  min="100" 
                  max="250" 
                  step="10"
                  value={maxRate}
                  onChange={(e) => setMaxRate(Number(e.target.value))}
                  className="w-full h-1.5 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-amber-500"
                />
              </div>

              {/* Sidebar promo apothecary setting */}
              <div className="bg-neutral-950 p-4 rounded-2xl border border-neutral-800 space-y-3 relative overflow-hidden">
                <span className="font-mono text-[8px] text-amber-500 border border-amber-500/20 bg-amber-500/5 px-2 py-0.5 rounded-full uppercase font-bold">Apothecary masterclass</span>
                <h4 className="font-bold text-white text-xs">Gut-Brain Dynamics</h4>
                <p className="text-[11px] text-neutral-400 leading-normal">
                  Subscribe to Dr. Elena's cellular optimization syllabus regarding raw prebiotics.
                </p>
              </div>
            </div>

            {/* Experts Grid list */}
            <div className="lg:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredExperts.length > 0 ? (
                filteredExperts.map((exp) => (
                  <div key={exp.id} className="bg-neutral-900/20 border border-neutral-900 rounded-3xl p-6 flex flex-col justify-between hover:border-amber-500/20 hover:bg-neutral-900/40 transition">
                    <div className="space-y-4">
                      {/* Top Info row */}
                      <div className="flex items-start gap-4">
                        <img 
                          src={exp.avatarUrl} 
                          alt={exp.name} 
                          className="w-16 h-16 rounded-2xl object-cover border border-neutral-800 shrink-0"
                        />
                        <div>
                          <div className="flex items-center gap-1.5 text-xs text-amber-500 font-bold">
                            <Star className="w-3.5 h-3.5 fill-current" />
                            <span>{exp.rating}</span>
                            <span className="text-neutral-500 font-normal">({exp.reviewsCount} reviews)</span>
                          </div>
                          <h3 className="font-bold text-white text-lg leading-tight mt-1">{exp.name}</h3>
                          <p className="text-neutral-400 text-xs mt-0.5">{exp.title}</p>
                        </div>
                      </div>

                      {/* Degrees / Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {exp.degrees.map((deg, i) => (
                          <span key={i} className="text-[9px] font-mono border border-neutral-800 bg-neutral-950 text-neutral-400 px-2.5 py-1 rounded-md">
                            {deg}
                          </span>
                        ))}
                      </div>

                      <p className="text-neutral-400 text-xs leading-relaxed">
                        {exp.bio}
                      </p>

                      {/* Specialties tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {exp.tags.map((tag, i) => (
                          <span key={i} className="text-[9px] font-mono bg-amber-500/5 text-amber-400 border border-amber-500/10 px-2 py-0.5 rounded-full">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action bar */}
                    <div className="border-t border-neutral-900 mt-6 pt-4 flex justify-between items-center text-xs">
                      <div>
                        <span className="text-neutral-500 uppercase font-mono block text-[9px]">Consultation Fee</span>
                        <span className="text-base font-extrabold text-white mt-0.5 block">${exp.rate} <span className="text-neutral-500 text-xs font-normal">/ hr</span></span>
                      </div>
                      <button 
                        onClick={() => handleOpenConsultation(exp)}
                        className="bg-neutral-850 hover:bg-neutral-800 border border-neutral-800 text-white font-semibold py-2.5 px-4 rounded-xl transition flex items-center gap-2 cursor-pointer"
                      >
                        <MessageSquare className="w-4 h-4 text-amber-500" /> Consult Now
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-span-2 py-16 text-center text-neutral-500 bg-neutral-900/10 border border-neutral-900 rounded-3xl">
                  <Star className="w-8 h-8 mx-auto text-neutral-700 mb-2" />
                  <p className="text-sm font-bold text-neutral-400">No Experts Match Selected Rate/Specialty</p>
                  <p className="text-xs text-neutral-600 mt-1">Try relaxing filters or adjusting search queries.</p>
                </div>
              )}
            </div>

          </div>
        </>
      )}
    </div>
  );
}
