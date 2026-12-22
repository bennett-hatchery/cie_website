import React, { useRef, useState } from "react";
import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import ImageLightbox from "@/Components/ImageLightbox";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { 
  Rocket, 
  Target, 
  Users, 
  Calendar, 
  CheckCircle2, 
  ArrowRight, 
  Award, 
  Layers, 
  Zap, 
  Sparkles,
  Compass,
  Briefcase,
  Lightbulb,
  Search,
  PieChart,
  Code2,
  TrendingUp,
  ShieldCheck,
  Presentation,
  Flame,
  Clock,
  Coins,
  ChevronRight,
  ExternalLink,
  BookOpen,
  LayoutGrid,
  ListOrdered,
  Maximize
} from "lucide-react";

interface WeekCurriculumItem {
  week: string;
  number: string;
  title: string;
  desc: string;
  icon: React.ElementType;
  phase: string;
  deliverable: string;
  accent: "rose" | "blue" | "emerald" | "amber" | "purple";
}

const weeksCurriculum: WeekCurriculumItem[] = [
  {
    week: "Week 01",
    number: "01",
    title: "Entrepreneurial Mindset & Problem Discovery",
    desc: "Unlearning traditional assumptions, identifying high-friction real-world problems, and framing compelling value hypotheses.",
    icon: Lightbulb,
    phase: "Phase 1: Problem & Customer",
    deliverable: "Problem Statement Canvas & Value Proposition Pitch",
    accent: "rose"
  },
  {
    week: "Week 02",
    number: "02",
    title: "Customer Discovery & User Empathy Mapping",
    desc: "Conducting 50+ prospective customer interviews, identifying true buyer personas, and determining willingness-to-pay signals.",
    icon: Search,
    phase: "Phase 1: Problem & Customer",
    deliverable: "50+ Customer Interview Synthesis & Persona Maps",
    accent: "blue"
  },
  {
    week: "Week 03",
    number: "03",
    title: "TAM / SAM / SOM Market Sizing & Competitive Moats",
    desc: "Rigorous bottom-up market sizing, defensibility analysis, and designing defensible differentiation vectors.",
    icon: PieChart,
    phase: "Phase 2: Market & Validation",
    deliverable: "Bottom-Up TAM/SAM/SOM Model & Competitor Matrix",
    accent: "purple"
  },
  {
    week: "Week 04",
    number: "04",
    title: "Rapid MVP Prototyping & Wireframing",
    desc: "Building no-code or functional prototypes, running concierge tests, and validating user conversion loops.",
    icon: Code2,
    phase: "Phase 2: Market & Validation",
    deliverable: "Interactive Clickable Prototype or Functional Alpha",
    accent: "emerald"
  },
  {
    week: "Week 05",
    number: "05",
    title: "Business Model Architecture & Unit Economics",
    desc: "Structuring revenue streams, CAC/LTV estimation, pricing elasticity models, and cost structure breakdown.",
    icon: TrendingUp,
    phase: "Phase 3: Economics & Legal",
    deliverable: "Lean Financial Sheet & LTV/CAC Projection Model",
    accent: "amber"
  },
  {
    week: "Week 06",
    number: "06",
    title: "Intellectual Property, Legal & Founders Agreement",
    desc: "Drafting co-founder equity vesting schedules, IP assignment, and provisional patent strategy with Satyaki Legal.",
    icon: ShieldCheck,
    phase: "Phase 3: Economics & Legal",
    deliverable: "Executed Founders Pact & IP Audit Checklist",
    accent: "rose"
  },
  {
    week: "Week 07",
    number: "07",
    title: "Venture Storytelling & Financial Projections",
    desc: "Crafting institutional investor pitch decks, 3-year cash flow forecasts, and high-impact verbal storytelling.",
    icon: Presentation,
    phase: "Phase 4: Launch & Pitch",
    deliverable: "12-Slide Institutional Pitch Deck & 3-Yr Forecast",
    accent: "blue"
  },
  {
    week: "Week 08",
    number: "08",
    title: "EBC Demo Day & Seed Grant Pitching",
    desc: "Live in-person pitching before venture capitalists, angel investors, and Bennett Hatchery Seed Fund evaluators.",
    icon: Flame,
    phase: "Phase 4: Launch & Pitch",
    deliverable: "In-Person Stage Pitch Before VC Evaluation Panel",
    accent: "rose"
  }
];

const highlightsPillars = [
  {
    number: "01",
    title: "Eligibility",
    category: "Who Can Apply",
    lead: "Inclusive university-wide venture track open to builders across all schools and disciplines.",
    points: [
      "Open to all Bennett University undergraduate & postgraduate students.",
      "Solo founders seeking co-founders or established multi-member teams.",
      "Tech, Non-Tech, D2C, Social Impact, and Deeptech concepts."
    ],
    badge: "All BU Students Eligible",
    accent: "blue"
  },
  {
    number: "02",
    title: "Key Deliverables",
    category: "Graduation Milestones",
    lead: "Rigorous venture artifacts required for successful completion and investor demonstration.",
    points: [
      "Validated Customer Problem Hypothesis & 50+ Interview Logs.",
      "Functional Minimum Viable Product (MVP) or Clickable Wireframe.",
      "Institutional Investor Pitch Deck & Financial Model."
    ],
    badge: "Evaluated by Angel & VC Panel",
    accent: "crimson"
  },
  {
    number: "03",
    title: "Next Stage Transition",
    category: "Pathway to Incubation",
    lead: "Direct gateway to incubator residency, physical facilities, capital pools, and cloud credits.",
    points: [
      "Top 10 graduating teams from EBC Demo Day receive direct fast-track admission into the full Bennett Hatchery Incubation Program with co-working office space, seed grant allocations, and AWS cloud credits."
    ],
    badge: "Fast-Track Direct Entry",
    accent: "emerald"
  }
];

export default function PreIncubationPage({ siteContents }: { siteContents?: Record<string, string> }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedWeek, setSelectedWeek] = useState<number>(0);
  const [curriculumView, setCurriculumView] = useState<"interactive" | "grid">("interactive");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".ebc-fade",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: "power2.out" }
      );
    },
    { scope: containerRef }
  );

  const activeWeekData = weeksCurriculum[selectedWeek];
  const ActiveIcon = activeWeekData.icon;

  return (
    <div ref={containerRef} className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col transition-colors selection:bg-[#C41230] selection:text-white">
      <Head title="Pre-Incubation Track (EBC) | Bennett Hatchery Foundation" />
      <Navbar />

      <main className="flex-1">

        {/* 1. HERO SECTION - Exactly fills viewport below sticky navbar + top info banner (Top Banner + Navbar + Hero = 100vh) */}
        <section className="relative min-h-[560px] sm:min-h-[calc(100vh-106px)] flex flex-col justify-between overflow-hidden bg-zinc-950 px-4 sm:px-8 lg:px-24 py-8 sm:py-10 border-b border-zinc-200 dark:border-zinc-800">
          {/* Background image & subtle cinematic overlays */}
          <div className="absolute top-0 right-0 w-full h-full z-0 pointer-events-none">
            <img 
              src="/assets/Programs/Banners/Pre-incubation.JPG" 
              className="w-full h-full object-cover opacity-85" 
              alt="Bennett Pre-Incubation EBC Banner" 
            />
            {/* Natural Left-to-Center Dark Overlay (extended further right) */}
            <div 
              className="absolute inset-0 pointer-events-none" 
              style={{
                background: "linear-gradient(90deg, rgba(9, 9, 11, 0.98) 0%, rgba(9, 9, 11, 0.94) 30%, rgba(9, 9, 11, 0.85) 50%, rgba(9, 9, 11, 0.55) 70%, rgba(9, 9, 11, 0.20) 85%, rgba(9, 9, 11, 0) 95%)"
              }} 
            />
            <div 
              className="absolute inset-0 pointer-events-none md:hidden bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent" 
            />
          </div>

          {/* Top content area */}
          <div className="relative z-30 w-full flex flex-col items-start text-left max-w-7xl my-auto pt-16 sm:pt-0">
            {/* Crimson top accent bar */}
            <div className="w-12 sm:w-20 h-1 sm:h-1.5 bg-[#C41230] mb-4 sm:mb-6 ebc-fade" />

            <h1 className="ebc-fade text-2xl sm:text-5xl lg:text-7xl font-serif font-black text-white leading-[1.1] sm:leading-[0.98] tracking-tight max-w-4xl mb-3 sm:mb-6">
              Pre-Incubation: <span className="text-[#C41230]">EBC</span>
            </h1>

            <p className="ebc-fade text-xs sm:text-lg lg:text-xl text-white/90 font-light max-w-3xl leading-relaxed text-justify">
              The <strong className="font-bold text-white underline decoration-[#C41230] underline-offset-4">Entrepreneurship Boot Camp (EBC)</strong> is Bennett University's 8-week immersive venture-building sprint, transforming raw ideas into validated, investor-ready startups.
            </p>

            <div className="ebc-fade mt-5 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href="https://ebc-2.vercel.app/"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto text-center justify-center px-6 sm:px-8 py-3.5 bg-[#C41230] text-white font-bold text-xs sm:text-sm tracking-wider uppercase hover:bg-red-700 transition-all shadow-xl hover:-translate-y-0.5 inline-flex items-center gap-2 group"
              >
                Apply for Next Cohort 
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                href="/programs/incubation"
                className="w-full sm:w-auto text-center justify-center px-6 sm:px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm tracking-wider uppercase transition-all border border-white/20 backdrop-blur-sm hover:-translate-y-0.5"
              >
                Explore Incubation Track
              </Link>
            </div>
          </div>

          {/* Bottom Numbers Bar: anchored cleanly inside the 100vh frame */}
          <div className="ebc-fade relative z-30 pt-4 sm:pt-6 mt-6 sm:mt-0 border-t border-white/15 w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 max-w-7xl text-left">
            <div className="p-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">Duration</span>
              <span className="text-lg sm:text-3xl font-serif font-bold text-white">8 Weeks</span>
              <span className="block text-[10px] sm:text-xs text-slate-400 mt-0.5">Intensive Sprint</span>
            </div>
            <div className="p-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">Grant Pool</span>
              <span className="text-lg sm:text-3xl font-serif font-bold text-white">₹50,000</span>
              <span className="block text-[10px] sm:text-xs text-slate-400 mt-0.5">Prototype Grant / Team</span>
            </div>
            <div className="p-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">Validation</span>
              <span className="text-lg sm:text-3xl font-serif font-bold text-white">50+ Logs</span>
              <span className="block text-[10px] sm:text-xs text-slate-400 mt-0.5">Customer Discovery</span>
            </div>
            <div className="p-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">Advancement</span>
              <span className="text-lg sm:text-3xl font-serif font-bold text-white">Top 10</span>
              <span className="block text-[10px] sm:text-xs text-slate-400 mt-0.5">Direct Incubation Entry</span>
            </div>
          </div>
        </section>

        {/* 2. PROGRAM HIGHLIGHTS OVERVIEW (Editorial Layout like SOIE with Corner Accents & Quote Box) */}
        <section className="py-8 sm:py-10 px-4 sm:px-12 lg:px-24 w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
          <div className="w-full flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
            
            {/* Left Narrative Column */}
            <div className="lg:w-5/12 flex flex-col pt-2 sm:pt-4">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#C41230] mb-2 sm:mb-3 block">
                Experiential Venture Sprint
              </span>
              
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-zinc-900 dark:text-white leading-tight mb-6 sm:mb-8">
                Designed & Spearheaded by <span className="text-[#003087] dark:text-blue-400 italic">Prof. Sidharth Tripathy</span>
              </h2>

              <div className="w-full flex items-center mb-6 sm:mb-8">
                <div className="w-12 sm:w-16 h-[2px] bg-[#C41230]" />
                <div className="flex-1 h-[1px] bg-zinc-200 dark:bg-zinc-800" />
              </div>

              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-light leading-relaxed mb-4 sm:mb-6 text-justify">
                Led by Prof. Sidharth Tripathy - serial entrepreneur of 5 global ventures, Harvard alumnus, and Director of CIE - EBC eliminates classroom theory in favor of aggressive real-world market testing.
              </p>

              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-light leading-relaxed mb-8 sm:mb-10 text-justify">
                Students form interdisciplinary teams across Engineering, Management, Law, and Media, validating problem-solution fit, designing prototypes, and learning the fundamentals of unit economics and founder psychology.
              </p>

              {/* Dual Metric Strip */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 border-t border-zinc-200 dark:border-zinc-800 pt-6">
                <div className="p-3 sm:p-4 border-l-2 border-[#003087] dark:border-blue-400">
                  <span className="text-xl sm:text-2xl font-serif font-black text-[#003087] dark:text-blue-400 block">8 Weeks</span>
                  <span className="text-[10px] sm:text-xs text-zinc-500 uppercase tracking-wider font-semibold">Intensive Sprint</span>
                </div>
                <div className="p-3 sm:p-4 border-l-2 border-[#C41230]">
                  <span className="text-xl sm:text-2xl font-serif font-black text-[#C41230] block">₹50,000</span>
                  <span className="text-[10px] sm:text-xs text-zinc-500 uppercase tracking-wider font-semibold">Grant / Team</span>
                </div>
              </div>
            </div>

            {/* Right Visual Column with SOIE Style Geometric Corner Accents & Quote Box */}
            <div className="lg:w-7/12 relative mt-4 lg:mt-0 w-full mb-8 lg:mb-0">
              {/* Geometric corner accents */}
              <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-20 sm:w-32 h-20 sm:h-32 border-t-2 border-r-2 border-[#C41230]/30 z-0 pointer-events-none" />
              <div className="absolute -bottom-3 -left-3 sm:-bottom-4 sm:-left-4 w-20 sm:w-32 h-20 sm:h-32 border-b-2 border-l-2 border-[#003087]/30 z-0 pointer-events-none" />
              
              <div 
                onClick={() => setSelectedImage("/assets/Programs/Pre_incubation/1st image.jpeg")}
                className="relative z-10 overflow-hidden shadow-xl sm:shadow-2xl cursor-pointer group/enlarge"
              >
                <img 
                  src="/assets/Programs/Pre_incubation/1st image.jpeg" 
                  alt="EBC Bootcamp Workshop" 
                  className="w-full h-auto aspect-[4/3] object-cover group-hover/enlarge:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/enlarge:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                  <span className="bg-[#C41230] text-white text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1.5 rounded shadow-lg transform -translate-y-1 group-hover/enlarge:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                    <Maximize size={12} />
                    Click to enlarge
                  </span>
                </div>
              </div>

              {/* Bottom Quote Box styled exactly like SOIE */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 lg:-bottom-10 sm:left-4 lg:-left-12 bg-[#003087] p-5 sm:p-8 lg:p-10 max-w-full sm:max-w-md shadow-xl sm:shadow-2xl z-20">
                <div className="w-8 sm:w-10 h-1 bg-white/50 mb-3 sm:mb-4"></div>
                <p className="text-white font-serif text-base sm:text-lg lg:text-xl font-medium leading-snug text-justify">
                  "Founders Dating Event - Co-founder matchmaking sessions across Engineering, Management, Law & Media schools."
                </p>
                <span className="block text-[10px] sm:text-[11px] font-mono text-blue-200 mt-2.5 sm:mt-3 uppercase tracking-wider">
                  Bennett University CIE Initiative
                </span>
              </div>
            </div>

          </div>
        </section>

        {/* 3. 8-WEEK CURRICULUM ROADMAP (SOIE-Consistent Architectural Design) */}
        <section className="py-10 sm:py-16 px-4 sm:px-12 lg:px-24 w-full bg-slate-100/90 dark:bg-[#080d1a] text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 relative overflow-hidden transition-colors">
          {/* Subtle architectural grid pattern */}
          <div className="absolute inset-0 opacity-15 dark:opacity-10 bg-[radial-gradient(#003087_1px,transparent_1px)] dark:bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
          <div className="w-full relative z-10">
            
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-1 bg-[#C41230]" />
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#003087] dark:text-blue-400">
                    Structured Roadmap
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-zinc-900 dark:text-white tracking-tight">
                  The 8-Week Venture Curriculum
                </h2>
                <p className="text-zinc-600 dark:text-slate-300 text-base sm:text-lg mt-3 font-light leading-relaxed text-justify">
                  From day one idea validation to pitching in front of marquee venture capital funds.
                </p>
              </div>

              {/* View Switcher: Interactive Stage vs Grid (Clean Architectural Button Group) */}
              <div className="inline-flex items-center p-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700/80 shadow-sm shrink-0 self-start md:self-auto">
                <button
                  type="button"
                  onClick={() => setCurriculumView("interactive")}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                    curriculumView === "interactive"
                      ? "bg-[#003087] text-white shadow-sm"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  <ListOrdered size={14} />
                  Interactive Stage
                </button>
                <button
                  type="button"
                  onClick={() => setCurriculumView("grid")}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                    curriculumView === "grid"
                      ? "bg-[#003087] text-white shadow-sm"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  <LayoutGrid size={14} />
                  Complete 8-Week Grid
                </button>
              </div>
            </div>

            {/* VIEW A: INTERACTIVE STAGE ROADMAP */}
            {curriculumView === "interactive" && (
              <div className="space-y-6">
                {/* Horizontal Stepper Strip: Crisp architectural boxes */}
                <div className="bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 shadow-sm dark:shadow-xl overflow-x-auto scrollbar-none">
                  <div className="flex items-center min-w-[720px] divide-x divide-zinc-200 dark:divide-zinc-800">
                    {weeksCurriculum.map((item, idx) => {
                      const isSelected = selectedWeek === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedWeek(idx)}
                          className={`flex-1 min-w-[85px] py-4 px-3 text-center transition-all relative ${
                            isSelected
                              ? "bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-white"
                              : "hover:bg-zinc-50 dark:hover:bg-zinc-800/60 text-zinc-600 dark:text-zinc-400"
                          }`}
                        >
                          <span className={`block text-[10px] font-mono uppercase tracking-widest font-bold ${
                            isSelected ? "text-[#C41230]" : "text-zinc-400"
                          }`}>
                            {item.week}
                          </span>
                          <span className="block text-base sm:text-lg font-serif font-black mt-0.5">
                            {item.number}
                          </span>
                          {isSelected && (
                            <div className="absolute top-0 left-0 right-0 h-1 bg-[#C41230]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Focused Week Feature Card with Architectural Framing */}
                <div className="relative bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 p-5 sm:p-10 lg:p-12 shadow-sm dark:shadow-xl">
                  {/* Subtle Top Red Accent Line */}
                  <div className="absolute top-0 left-0 w-20 sm:w-24 h-1 bg-[#C41230]" />

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center">
                    <div className="lg:col-span-8 space-y-4">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        <span className="px-2.5 py-1 font-mono text-[10px] sm:text-xs font-black uppercase tracking-wider bg-zinc-100 dark:bg-zinc-800 text-[#C41230] border border-zinc-200 dark:border-zinc-700">
                          {activeWeekData.week}
                        </span>
                        <span className="text-[11px] sm:text-xs font-mono font-semibold text-[#003087] dark:text-blue-400 uppercase tracking-widest">
                          {activeWeekData.phase}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-3xl lg:text-4xl font-serif font-bold text-zinc-900 dark:text-white leading-tight">
                        {activeWeekData.title}
                      </h3>

                      <p className="text-zinc-600 dark:text-zinc-300 text-sm sm:text-base lg:text-lg leading-relaxed font-light max-w-3xl text-justify">
                        {activeWeekData.desc}
                      </p>

                      {/* Key Milestone Tag with Sharp Left Accent */}
                      <div className="pt-2">
                        <div className="p-3.5 sm:p-4 bg-zinc-50 dark:bg-zinc-950 border-l-4 border-[#003087] dark:border-blue-400 text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 flex items-start sm:items-center gap-2.5 sm:gap-3 border border-zinc-200 dark:border-zinc-800">
                          <CheckCircle2 size={18} className="text-[#003087] dark:text-blue-400 shrink-0 mt-0.5 sm:mt-0" />
                          <span className="leading-snug"><strong>Milestone:</strong> {activeWeekData.deliverable}</span>
                        </div>
                      </div>
                    </div>

                    {/* Right Stepper Box with Square Frame */}
                    <div className="lg:col-span-4 flex flex-col items-center justify-center p-5 sm:p-8 bg-zinc-50 dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-center relative mt-2 lg:mt-0">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#003087] text-white flex items-center justify-center shadow-md mb-3 sm:mb-4">
                        <ActiveIcon size={24} className="sm:hidden" />
                        <ActiveIcon size={30} className="hidden sm:block" />
                      </div>
                      <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest text-zinc-400">Venture Focus</span>
                      <span className="text-lg sm:text-xl font-serif font-black text-zinc-900 dark:text-white mt-0.5">Week {activeWeekData.number} of 08</span>

                      <div className="mt-5 sm:mt-6 flex items-center gap-2.5 sm:gap-3 w-full">
                        <button
                          type="button"
                          disabled={selectedWeek === 0}
                          onClick={() => setSelectedWeek((prev) => Math.max(0, prev - 1))}
                          className="flex-1 py-2.5 sm:py-3 px-3 text-xs font-bold uppercase tracking-wider border border-zinc-300 dark:border-zinc-700 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white dark:hover:bg-zinc-800 transition-colors"
                        >
                          ← Prev
                        </button>
                        <button
                          type="button"
                          disabled={selectedWeek === weeksCurriculum.length - 1}
                          onClick={() => setSelectedWeek((prev) => Math.min(weeksCurriculum.length - 1, prev + 1))}
                          className="flex-1 py-2.5 sm:py-3 px-3 text-xs font-bold uppercase tracking-wider bg-[#003087] text-white hover:bg-blue-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        >
                          Next →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* VIEW B: ALL 8 WEEKS EXPANDED GRID (Architectural Bento Grid) */}
            {curriculumView === "grid" && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {weeksCurriculum.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={idx}
                      className="p-7 bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between shadow-sm dark:shadow-xl hover:border-[#003087] dark:hover:border-blue-500 transition-all duration-300 group relative"
                    >
                      <div className="absolute top-0 left-0 w-8 h-1 bg-transparent group-hover:bg-[#C41230] transition-colors" />

                      <div>
                        <div className="flex items-center justify-between gap-2 mb-5">
                          <span className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-widest bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700">
                            {item.week}
                          </span>
                          <div className="w-8 h-8 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 flex items-center justify-center group-hover:bg-[#003087] group-hover:text-white transition-colors">
                            <Icon size={16} />
                          </div>
                        </div>

                        <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white leading-snug group-hover:text-[#003087] dark:group-hover:text-blue-400 transition-colors">
                          {item.title}
                        </h3>

                        <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-3 leading-relaxed font-light text-justify">
                          {item.desc}
                        </p>
                      </div>

                      <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 block mb-1">
                          Outcome
                        </span>
                        <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200 leading-snug">
                          {item.deliverable}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

          </div>
        </section>

        {/* 4. WHO CAN APPLY & BENEFITS (SOIE "Why SoIE?" Offset Outline Numbers Aesthetic) */}
        <section className="py-8 sm:py-10 px-4 sm:px-12 lg:px-24 w-full bg-[#fafafa] dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
          <div className="w-full flex flex-col lg:flex-row gap-12 lg:gap-20">
            
            {/* Left Sticky Title & Intro */}
            <div className="lg:w-1/3">
              <div className="lg:sticky lg:top-36 space-y-4">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#C41230] block">
                  Foundations & Outcomes
                </span>
                <h2 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-black text-zinc-900 dark:text-white leading-[1.05]">
                  Why <br />
                  <span className="text-[#003087] dark:text-blue-400">EBC?</span>
                </h2>
                <p className="text-base text-zinc-500 dark:text-zinc-400 font-light max-w-sm leading-relaxed pt-2 text-justify">
                  A structured venture runway taking your concept from initial customer discovery to prototype grant funding and institutional incubation.
                </p>
              </div>
            </div>
            
            {/* Right Offset Numbered Pillars */}
            <div className="lg:w-2/3 flex flex-col gap-10 sm:gap-20 lg:pt-4">
              {highlightsPillars.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`group flex flex-col sm:flex-row gap-4 sm:gap-10 pb-8 sm:pb-10 border-b border-zinc-200 dark:border-zinc-800 last:border-0 ${
                    idx % 2 !== 0 ? "sm:-ml-6 lg:-ml-12" : ""
                  }`}
                >
                  {/* Huge Stroke Outlined Number */}
                  <div className="text-5xl sm:text-7xl lg:text-8xl font-serif font-black text-transparent [-webkit-text-stroke:1.5px_#003087] sm:[-webkit-text-stroke:2px_#003087] opacity-35 sm:opacity-25 group-hover:opacity-100 transition-opacity duration-500 shrink-0 select-none leading-none">
                    {item.number}
                  </div>

                  <div className="flex flex-col pt-1 flex-1">
                    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-2">
                      <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#C41230]">
                        {item.category}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-50 dark:bg-blue-950 text-[#003087] dark:text-blue-300 border border-blue-200 dark:border-blue-900">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 dark:text-white mb-3 group-hover:text-[#003087] dark:group-hover:text-blue-400 transition-colors duration-300">
                      {item.title}
                    </h3>

                    <p className="text-base text-zinc-600 dark:text-zinc-400 font-light leading-relaxed mb-4 text-justify">
                      {item.lead}
                    </p>

                    <ul className="space-y-2.5 text-sm text-zinc-600 dark:text-zinc-400">
                      {item.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-3 leading-relaxed text-justify">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#C41230] mt-2 shrink-0" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>

          </div>
        </section>


      </main>

      <Footer />

      {/* Image Lightbox Modal */}
      <ImageLightbox 
        src={selectedImage} 
        onClose={() => setSelectedImage(null)} 
      />
    </div>
  );
}
