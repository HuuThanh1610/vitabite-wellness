import React, { useState } from "react";
import { AppSection, ChatMessage, Expert } from "../types";
import { MOCK_EXPERTS } from "../data";
import { sendExpertChat } from "../lib/api";
import {
  ArrowLeft,
  Bell,
  Brain,
  CalendarDays,
  ChevronDown,
  Clapperboard,
  ClipboardList,
  Grid2X2,
  HelpCircle,
  LayoutDashboard,
  Leaf,
  List,
  Menu,
  Search,
  Send,
  Settings,
  Star,
  Store,
  Users,
  X,
} from "lucide-react";

interface ExpertMarketplaceViewProps {
  onNavigateToSection: (section: AppSection) => void;
}

const specialties = [
  "Clinical Nutrition",
  "Sleep Science",
  "Hormonal Health",
  "Integrative Medicine",
];

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard, section: "dashboard" as AppSection },
  { label: "Diary", icon: ClipboardList, section: "dashboard" as AppSection },
  { label: "Planner", icon: CalendarDays, section: "planner" as AppSection },
  { label: "Marketplace", icon: Store, section: "marketplace" as AppSection },
  { label: "Community", icon: Users, section: "marketplace" as AppSection },
  { label: "Studio", icon: Clapperboard, section: "scanner" as AppSection },
];

const topNavItems: Array<{ label: string; section: AppSection }> = [
  { label: "Solutions", section: "scanner" },
  { label: "Experts", section: "marketplace" },
  { label: "Research", section: "dashboard" },
  { label: "Pricing", section: "onboarding" },
];

const apothecaryImage =
  "https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&q=85&w=700";
const profileImage =
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=160";

function getShortTitle(expert: Expert) {
  if (expert.specialty === "Clinical Nutrition") return "Clinical Nutritionist";
  if (expert.specialty === "Sleep Science") return "Sleep Psychologist";
  if (expert.specialty === "Hormonal Health") return "Endocrinologist";
  return "Kinesiologist";
}

function getShortBio(expert: Expert) {
  if (expert.id === "elena-rostova") {
    return "A decade of research in cellular longevity and personalized metabolic protocols for high-performance clients.";
  }
  if (expert.id === "marcus-thorne") {
    return "Pioneer in circadian rhythm optimization and evidence-based behavioral therapies for cognitive recovery.";
  }
  if (expert.id === "sarah-chen") {
    return "Specializing in hormonal balance, thyroid health, and integrative wellness protocols for women.";
  }
  return "Specialist in functional movement and kinetic-chain optimization for pain-free longevity.";
}

function getPrimaryDegrees(expert: Expert) {
  return expert.degrees.map((degree) =>
    degree
      .replace("PhD in Nutritional Biochemistry", "PhD, RD")
      .replace("Registered Dietitian (RD)", "Metabolic Health")
      .replace("MSc in Sleep Medicine", "MSc Sleep Medicine")
      .replace("Board Certified CBT-I Therapist", "CBT-I Expert")
      .replace("MD from Stanford Medical", "MD, Endocrinology")
      .replace("Board Certified Endocrinologist", "Board Certified")
      .replace("MSc in Kinesiology", "CSCS, MSc")
      .replace("Certified Strength & Conditioning Specialist", "Mobility Specialist"),
  );
}

function isAvailableToday(expert: Expert) {
  return expert.availability.toLowerCase().includes("today");
}

export default function ExpertMarketplaceView({ onNavigateToSection }: ExpertMarketplaceViewProps) {
  const [selectedExpert, setSelectedExpert] = useState<Expert | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSpecialties, setSelectedSpecialties] = useState<string[]>([]);
  const [minRate, setMinRate] = useState<string>("");
  const [maxRate, setMaxRate] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [currentUserMessage, setCurrentUserMessage] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);

  const parsedMinRate = Number(minRate) || 0;
  const parsedMaxRate = Number(maxRate) || Number.POSITIVE_INFINITY;

  const filteredExperts = MOCK_EXPERTS.filter((expert) => {
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !query ||
      expert.name.toLowerCase().includes(query) ||
      expert.title.toLowerCase().includes(query) ||
      expert.specialty.toLowerCase().includes(query) ||
      expert.tags.some((tag) => tag.toLowerCase().includes(query));
    const matchesSpecialty =
      selectedSpecialties.length === 0 || selectedSpecialties.includes(expert.specialty);
    const matchesRate = expert.rate >= parsedMinRate && expert.rate <= parsedMaxRate;

    return matchesSearch && matchesSpecialty && matchesRate;
  });

  const toggleSpecialty = (specialty: string) => {
    setSelectedSpecialties((current) =>
      current.includes(specialty)
        ? current.filter((item) => item !== specialty)
        : [...current, specialty],
    );
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedSpecialties([]);
    setMinRate("");
    setMaxRate("");
  };

  const handleOpenConsultation = (expert: Expert) => {
    setSelectedExpert(expert);
    setCurrentUserMessage("");
    setChatMessages([
      {
        id: "intro",
        sender: "expert",
        text: `Welcome to my clinical desk. I am ${expert.name}, specializing in ${expert.specialty}. How can I support your nutritional biology or biometric pathways today?`,
        timestamp: new Date(),
      },
    ]);
  };

  const handleSendMessage = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!currentUserMessage.trim() || !selectedExpert) return;

    const userMessage: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: currentUserMessage,
      timestamp: new Date(),
    };

    setChatMessages((current) => [...current, userMessage]);
    setCurrentUserMessage("");
    setIsTyping(true);

    try {
      const data = await sendExpertChat({
        expertId: selectedExpert.id,
        expertName: selectedExpert.name,
        specialty: selectedExpert.specialty,
        bio: selectedExpert.bio,
        messageHistory: chatMessages.map((message) => ({
          sender: message.sender,
          text: message.text,
        })),
        message: userMessage.text,
      });

      setChatMessages((current) => [
        ...current,
        {
          id: `exp-${Date.now()}`,
          sender: "expert",
          text: data.text,
          timestamp: new Date(),
        },
      ]);
    } catch (error) {
      console.error("Consultation fetch failed:", error);
      setChatMessages((current) => [
        ...current,
        {
          id: `exp-err-${Date.now()}`,
          sender: "expert",
          text: "My apologies. Our clinical telemetry had a momentary sync delay. We can still continue with practical, evidence-informed protocol adjustments.",
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div id="expert-marketplace-root" className="min-h-screen bg-[#f9faf4] text-[#1a1c19]">
      <div className="flex min-h-screen">
        <aside className="sticky top-0 hidden h-screen w-[280px] shrink-0 flex-col bg-white px-6 py-8 shadow-[0_4px_20px_rgba(0,0,0,0.04)] md:flex">
          <button
            className="mb-10 flex items-center gap-3 text-left"
            onClick={() => onNavigateToSection("landing")}
            type="button"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#7ba67e] text-white">
              <Leaf className="h-5 w-5 fill-current" />
            </span>
            <span>
              <span className="block font-display text-[24px] font-bold leading-8 text-[#3f6744]">
                Vitabite
              </span>
              <span className="block text-[12px] font-semibold leading-4 text-[#727970]">
                Clinical Wellness
              </span>
            </span>
          </button>

          <nav className="flex-1 space-y-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = item.section === "marketplace" && item.label === "Marketplace";

              return (
                <button
                  key={item.label}
                  onClick={() => onNavigateToSection(item.section)}
                  className={`flex w-full items-center gap-4 rounded-xl px-4 py-3 text-left text-[14px] font-medium leading-5 transition ${
                    isActive
                      ? "border-r-4 border-[#3f6744] text-[#3f6744]"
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
            <div className="rounded-2xl bg-[#eef4ef] p-4">
              <p className="mb-2 text-[14px] font-bold leading-5 text-[#133b1c]">Upgrade to Pro</p>
              <p className="mb-3 text-[12px] leading-4 text-[#274f2e]/80">
                Unlock advanced clinical tools and specialist priority.
              </p>
              <button
                className="w-full rounded-lg bg-[#3f6744] px-4 py-2.5 text-[14px] font-medium leading-5 text-white transition hover:bg-[#274f2e]"
                type="button"
              >
                Go Premium
              </button>
            </div>

            <div className="space-y-1">
              <button
                className="flex w-full items-center gap-4 px-4 py-2 text-[14px] font-medium text-[#424941] transition hover:text-[#3f6744]"
                type="button"
              >
                <Settings className="h-5 w-5" />
                Settings
              </button>
              <button
                className="flex w-full items-center gap-4 px-4 py-2 text-[14px] font-medium text-[#424941] transition hover:text-[#3f6744]"
                type="button"
              >
                <HelpCircle className="h-5 w-5" />
                Support
              </button>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 bg-[#f9faf4]">
          <header className="sticky top-0 z-40 mx-auto flex h-16 w-full max-w-[1280px] items-center justify-between gap-4 bg-[#f9faf4]/85 px-4 backdrop-blur-xl md:px-10">
            <div className="flex items-center gap-8">
              <button
                className="flex items-center gap-2 text-[#3f6744] md:hidden"
                onClick={() => setMobileMenuOpen(true)}
                type="button"
                aria-label="Open menu"
              >
                <Menu className="h-6 w-6" />
                <span className="font-display text-[20px] font-extrabold">Vitabite</span>
              </button>

              <nav className="hidden items-center gap-6 lg:flex">
                {topNavItems.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => onNavigateToSection(item.section)}
                    className={`text-[14px] font-medium leading-5 transition ${
                      item.label === "Experts"
                        ? "border-b-2 border-[#3f6744] pb-1 text-[#3f6744]"
                        : "text-[#424941] hover:text-[#3f6744]"
                    }`}
                    type="button"
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            <div className="flex items-center gap-4">
              <label className="relative hidden sm:block">
                <input
                  className="h-10 w-64 rounded-full border-0 bg-[#f3f4ef] py-2 pl-4 pr-10 text-[14px] font-medium text-[#1a1c19] outline-none transition placeholder:text-[#1a1c19] focus:ring-1 focus:ring-[#3f6744]"
                  placeholder="Search expertise..."
                  type="search"
                  value={searchQuery}
                  onChange={(event) => setSearchQuery(event.target.value)}
                />
                <Search className="absolute right-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#424941]" />
              </label>
              <button
                className="text-[#424941] transition hover:text-[#3f6744]"
                type="button"
                aria-label="Notifications"
              >
                <Bell className="h-5 w-5" />
              </button>
              <img
                alt="Profile"
                className="h-8 w-8 rounded-full border border-[#c2c9be] object-cover"
                src={profileImage}
              />
            </div>
          </header>

          {mobileMenuOpen && (
            <div className="fixed inset-0 z-50 bg-[#f9faf4] p-6 md:hidden">
              <div className="mb-10 flex items-center justify-between">
                <div className="flex items-center gap-3 text-[#3f6744]">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#7ba67e] text-white">
                    <Leaf className="h-5 w-5 fill-current" />
                  </span>
                  <span className="font-display text-[22px] font-bold">Vitabite</span>
                </div>
                <button
                  className="rounded-full bg-white p-2 text-[#424941] shadow-sm"
                  onClick={() => setMobileMenuOpen(false)}
                  type="button"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <nav className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onNavigateToSection(item.section);
                      }}
                      className="flex w-full items-center gap-4 rounded-2xl bg-white px-5 py-4 text-left font-semibold text-[#424941] shadow-sm"
                      type="button"
                    >
                      <Icon className="h-5 w-5 text-[#3f6744]" />
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          )}

          <div className="mx-auto max-w-[1280px] px-4 pb-24 pt-12 md:px-10">
            {selectedExpert ? (
              <section className="animate-fade-in">
                <button
                  onClick={() => setSelectedExpert(null)}
                  className="mb-6 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-bold text-[#3f6744] shadow-sm transition hover:bg-[#f3f4ef]"
                  type="button"
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back to practitioners
                </button>

                <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_12px_32px_rgba(0,0,0,0.08)]">
                  <div className="flex flex-col gap-6 border-b border-[#e8e9e3] bg-[#f3f4ef] p-6 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                      <img
                        src={selectedExpert.avatarUrl}
                        alt={selectedExpert.name}
                        className="h-16 w-16 rounded-2xl object-cover"
                      />
                      <div>
                        <p className="mb-1 text-[10px] font-bold uppercase tracking-[0.2em] text-[#3f6744]">
                          Clinical Advisor
                        </p>
                        <h1 className="font-display text-[28px] font-semibold leading-9 text-[#1a1c19]">
                          {selectedExpert.name}
                        </h1>
                        <p className="text-[14px] text-[#424941]">{selectedExpert.title}</p>
                      </div>
                    </div>

                    <div className="flex gap-3 text-[12px] font-bold text-[#424941]">
                      <span className="rounded-full bg-white px-4 py-2">
                        ${selectedExpert.rate}/hr
                      </span>
                      <span className="rounded-full bg-white px-4 py-2">
                        {selectedExpert.rating} rating
                      </span>
                    </div>
                  </div>

                  <div className="flex h-[560px] flex-col">
                    <div className="flex-1 space-y-5 overflow-y-auto bg-[#f9faf4] p-5 md:p-8">
                      {chatMessages.map((message) => {
                        const isUser = message.sender === "user";
                        return (
                          <div
                            key={message.id}
                            className={`flex items-start gap-3 ${isUser ? "justify-end" : "justify-start"}`}
                          >
                            {!isUser && (
                              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#eef4ef] text-[#3f6744]">
                                <Brain className="h-5 w-5" />
                              </div>
                            )}
                            <div
                              className={`max-w-xl rounded-2xl p-4 text-[14px] leading-6 shadow-sm ${
                                isUser
                                  ? "rounded-tr-none bg-[#3f6744] text-white"
                                  : "rounded-tl-none bg-white text-[#424941]"
                              }`}
                            >
                              <p className="whitespace-pre-wrap">{message.text}</p>
                              <span
                                className={`mt-2 block text-right text-[10px] ${
                                  isUser ? "text-white/70" : "text-[#727970]"
                                }`}
                              >
                                {message.timestamp.toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </span>
                            </div>
                          </div>
                        );
                      })}

                      {isTyping && (
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#eef4ef] text-[#3f6744]">
                            <Brain className="h-5 w-5 animate-pulse" />
                          </div>
                          <div className="rounded-2xl bg-white px-4 py-3 text-[12px] font-bold uppercase tracking-[0.14em] text-[#727970] shadow-sm">
                            Advisor is reviewing your protocol...
                          </div>
                        </div>
                      )}
                    </div>

                    <form
                      onSubmit={handleSendMessage}
                      className="flex gap-3 border-t border-[#e8e9e3] bg-white p-4 md:p-5"
                    >
                      <input
                        type="text"
                        required
                        value={currentUserMessage}
                        onChange={(event) => setCurrentUserMessage(event.target.value)}
                        placeholder={`Ask ${selectedExpert.name} about biomarkers or customized swaps...`}
                        className="min-w-0 flex-1 rounded-xl border border-[#e2e3de] bg-[#f9faf4] px-4 py-3 text-[14px] text-[#1a1c19] outline-none placeholder:text-[#727970] focus:border-[#3f6744] focus:ring-1 focus:ring-[#3f6744]"
                      />
                      <button
                        type="submit"
                        className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#3f6744] text-white transition hover:bg-[#274f2e]"
                        aria-label="Send message"
                      >
                        <Send className="h-5 w-5" />
                      </button>
                    </form>
                  </div>
                </div>
              </section>
            ) : (
              <div className="flex flex-col gap-12 lg:flex-row">
                <aside className="w-full shrink-0 space-y-10 lg:w-64">
                  <div>
                    <h3 className="mb-6 text-[14px] font-medium uppercase tracking-[0.2em] text-[#424941]">
                      Filter Results
                    </h3>

                    <div className="mb-8">
                      <p className="mb-4 text-[16px] font-bold text-[#1a1c19]">Specialty</p>
                      <div className="space-y-3">
                        {specialties.map((specialty) => {
                          const isSelected = selectedSpecialties.includes(specialty);
                          return (
                            <button
                              key={specialty}
                              onClick={() => toggleSpecialty(specialty)}
                              className="group flex items-center gap-3 text-left"
                              type="button"
                            >
                              <span
                                className={`flex h-5 w-5 items-center justify-center rounded border-2 transition ${
                                  isSelected
                                    ? "border-[#c2c9be] bg-white"
                                    : "border-[#c2c9be] bg-transparent group-hover:border-[#3f6744]"
                                }`}
                              >
                                {isSelected && <span className="h-2.5 w-2.5 rounded-sm bg-[#3f6744]" />}
                              </span>
                              <span
                                className={`text-[14px] leading-5 ${
                                  isSelected ? "text-[#1a1c19]" : "text-[#424941]"
                                }`}
                              >
                                {specialty}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mb-8">
                      <p className="mb-4 text-[16px] font-bold text-[#1a1c19]">Hourly Rate</p>
                      <div className="flex items-center gap-2">
                        <label className="relative flex-1">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[12px] text-[#424941]">
                            $
                          </span>
                          <input
                            className="h-[38px] w-full rounded-lg border border-[#c2c9be]/40 bg-white py-2 pl-6 pr-2 text-[14px] text-[#1a1c19] outline-none placeholder:text-[#424941] focus:border-[#3f6744] focus:ring-1 focus:ring-[#3f6744]"
                            placeholder="Min"
                            inputMode="numeric"
                            value={minRate}
                            onChange={(event) => setMinRate(event.target.value.replace(/\D/g, ""))}
                          />
                        </label>
                        <span className="text-[#c2c9be]">—</span>
                        <label className="relative flex-1">
                          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[12px] text-[#424941]">
                            $
                          </span>
                          <input
                            className="h-[38px] w-full rounded-lg border border-[#c2c9be]/40 bg-white py-2 pl-6 pr-2 text-[14px] text-[#1a1c19] outline-none placeholder:text-[#424941] focus:border-[#3f6744] focus:ring-1 focus:ring-[#3f6744]"
                            placeholder="Max"
                            inputMode="numeric"
                            value={maxRate}
                            onChange={(event) => setMaxRate(event.target.value.replace(/\D/g, ""))}
                          />
                        </label>
                      </div>
                    </div>

                    <button
                      onClick={resetFilters}
                      className="w-full border-t border-[#c2c9be]/20 pt-6 text-left text-[12px] font-bold text-[#424941] transition hover:text-[#3f6744]"
                      type="button"
                    >
                      Reset all filters
                    </button>
                  </div>

                  <button
                    className="group relative aspect-[3/4] w-full overflow-hidden rounded-2xl text-left shadow-sm"
                    type="button"
                  >
                    <span className="absolute inset-0 z-10 bg-gradient-to-t from-[#1a1c19]/90 via-[#1a1c19]/20 to-transparent" />
                    <img
                      className="absolute inset-0 h-full w-full object-cover transition duration-1000 group-hover:scale-105"
                      src={apothecaryImage}
                      alt="Tranquil apothecary shelves"
                    />
                    <span className="absolute bottom-0 left-0 z-20 p-6">
                      <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.18em] text-white/60">
                        Series
                      </span>
                      <span className="mb-2 block font-display text-[16px] font-semibold leading-snug text-white">
                        Gut-Brain Dynamics
                      </span>
                      <span className="block text-[12px] leading-4 text-white/70">
                        Latest clinical research and practitioner guides.
                      </span>
                    </span>
                  </button>
                </aside>

                <section className="min-w-0 flex-1">
                  <div className="mb-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
                    <div>
                      <h1 className="font-display text-[32px] font-semibold leading-tight tracking-[-0.03em] text-[#1a1c19] md:text-[40px]">
                        Expert Practitioners
                      </h1>
                      <p className="mt-2 text-[16px] leading-6 text-[#424941]">
                        Verified specialists across the clinical wellness spectrum.
                      </p>
                    </div>
                    <div className="flex items-center gap-3 rounded-xl bg-[#f3f4ef] p-1">
                      <button
                        className="rounded-lg bg-white p-2 text-[#3f6744] shadow-sm"
                        type="button"
                        aria-label="Grid view"
                      >
                        <Grid2X2 className="h-5 w-5" />
                      </button>
                      <button
                        className="p-2 text-[#424941] transition hover:text-[#3f6744]"
                        type="button"
                        aria-label="List view"
                      >
                        <List className="h-5 w-5" />
                      </button>
                    </div>
                  </div>

                  {filteredExperts.length > 0 ? (
                    <div className="grid grid-cols-1 gap-x-12 gap-y-16 xl:grid-cols-2">
                      {filteredExperts.map((expert) => (
                        <article key={expert.id} className="group flex flex-col">
                          <div className="relative mb-6">
                            <div className="aspect-[4/5] overflow-hidden rounded-3xl border border-[#c2c9be]/10 bg-[#f3f4ef] shadow-sm">
                              <img
                                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                src={expert.avatarUrl}
                                alt={expert.name}
                              />
                            </div>

                            <div className="absolute left-4 top-4">
                              <div className="flex items-center gap-1.5 rounded-full border border-white/40 bg-white/70 px-3 py-1 text-[#1a1c19] shadow-sm backdrop-blur-md">
                                {isAvailableToday(expert) ? (
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#3f6744]" />
                                ) : (
                                  <CalendarDays className="h-3.5 w-3.5 text-[#424941]" />
                                )}
                                <span className="text-[11px] font-bold tracking-tight">
                                  {expert.availability}
                                </span>
                              </div>
                            </div>

                            <div className="absolute bottom-4 right-4">
                              <div className="flex min-w-[76px] flex-col items-center rounded-2xl border border-white/40 bg-white/70 px-3 py-2 text-[#1a1c19] shadow-sm backdrop-blur-md">
                                <div className="flex items-center gap-0.5 text-[#f4a261]">
                                  <Star className="h-3.5 w-3.5 fill-current" />
                                  <span className="text-[12px] font-bold text-[#1a1c19]">
                                    {expert.rating.toFixed(1)}
                                  </span>
                                </div>
                                <span className="text-[10px] font-medium text-[#424941]">
                                  {expert.reviewsCount} reviews
                                </span>
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div>
                              <span className="mb-1 block text-[10px] font-bold uppercase tracking-[0.2em] text-[#3f6744]">
                                {getShortTitle(expert)}
                              </span>
                              <h2 className="font-display text-[24px] font-semibold leading-8 text-[#1a1c19] transition group-hover:text-[#3f6744]">
                                {expert.name}
                              </h2>
                              <div className="mt-3 flex flex-wrap gap-2">
                                {getPrimaryDegrees(expert).slice(0, 2).map((degree) => (
                                  <span
                                    key={degree}
                                    className="rounded-full bg-[#f3f4ef] px-2 py-0.5 text-[11px] font-medium text-[#424941]/80"
                                  >
                                    {degree}
                                  </span>
                                ))}
                              </div>
                            </div>

                            <p className="line-clamp-2 text-[14px] leading-6 text-[#424941]">
                              {getShortBio(expert)}
                            </p>

                            <div className="flex items-center justify-between gap-4 border-t border-[#c2c9be]/10 pt-4">
                              <p className="font-display text-[18px] font-semibold text-[#1a1c19]">
                                ${expert.rate}
                                <span className="text-[12px] font-normal text-[#424941]">/hr</span>
                              </p>
                              <button
                                onClick={() => handleOpenConsultation(expert)}
                                className="rounded-xl bg-[#3f6744] px-6 py-2.5 text-[12px] font-bold text-white shadow-sm transition hover:bg-[#274f2e]"
                                type="button"
                              >
                                {isAvailableToday(expert) ? "Book Consultation" : "Join Waitlist"}
                              </button>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  ) : (
                    <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
                      <Search className="mx-auto mb-3 h-8 w-8 text-[#c2c9be]" />
                      <h2 className="font-display text-[22px] font-semibold text-[#1a1c19]">
                        No practitioners match these filters
                      </h2>
                      <p className="mt-2 text-[14px] text-[#424941]">
                        Try a wider rate range or remove a specialty filter.
                      </p>
                      <button
                        onClick={resetFilters}
                        className="mt-6 rounded-xl bg-[#3f6744] px-5 py-2.5 text-[12px] font-bold text-white"
                        type="button"
                      >
                        Reset filters
                      </button>
                    </div>
                  )}

                  <div className="mt-24 flex justify-center pb-12">
                    <button
                      className="group flex items-center gap-3 rounded-2xl bg-[#f3f4ef] px-10 py-4 text-[14px] font-medium text-[#1a1c19] transition hover:bg-[#e8e9e3]"
                      type="button"
                    >
                      Show More Specialists
                      <ChevronDown className="h-5 w-5 transition group-hover:translate-y-1" />
                    </button>
                  </div>
                </section>
              </div>
            )}
          </div>

          <footer className="fixed bottom-0 left-0 z-40 flex w-full items-center justify-around rounded-t-xl bg-white px-4 py-3 shadow-lg md:hidden">
            {navItems.slice(0, 5).map((item) => {
              const Icon = item.icon;
              const isActive = item.label === "Marketplace";
              return (
                <button
                  key={item.label}
                  onClick={() => onNavigateToSection(item.section)}
                  className={`flex flex-col items-center justify-center gap-1 text-[10px] font-semibold ${
                    isActive ? "rounded-full bg-[#3f6744] px-4 py-1 text-white" : "text-[#424941]"
                  }`}
                  type="button"
                >
                  <Icon className="h-5 w-5" />
                  {isActive ? "Market" : item.label}
                </button>
              );
            })}
          </footer>
        </main>
      </div>
    </div>
  );
}
