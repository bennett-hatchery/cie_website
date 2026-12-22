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
  Users2, 
  TrendingUp, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  Briefcase, 
  Zap, 
  Building2, 
  ShieldCheck, 
  PieChart, 
  Globe2, 
  Layers, 
  Clock, 
  Award,
  ListOrdered,
  LayoutGrid,
  Table as TableIcon,
  ChevronRight,
  ExternalLink,
  Check,
  Maximize
} from "lucide-react";

interface AcceleratorStageItem {
  id: number;
  stage: string;
  step: string;
  title: string;
  focusArea: string;
  accentColor: "blue" | "teal" | "emerald" | "purple" | "red";
  deliverables: string[];
  interventions: string[];
  milestoneOutcome: string;
}

const acceleratorStages: AcceleratorStageItem[] = [
  {
    id: 1,
    stage: "Stage 01",
    step: "01",
    title: "Diagnostic & Growth Baseline",
    focusArea: "Product-Market Fit & Unit Economics Diagnostic",
    accentColor: "blue",
    deliverables: [
      "Growth Bottleneck Audit",
      "Cohort Retention & LTV/CAC Analysis",
      "Valuation & Financial Model Baseline"
    ],
    interventions: [
      "1-on-1 Growth Diagnostic with CIE Leadership",
      "Cap Table & Legal Due Diligence",
      "Benchmark Metrics Mapping"
    ],
    milestoneOutcome: "Tailored 16-Week Scaling Roadmap & Growth OKRs"
  },
  {
    id: 2,
    stage: "Stage 02",
    step: "02",
    title: "Go-To-Market & Revenue Acceleration",
    focusArea: "Commercial Sales, Funnel Optimization & GTM",
    accentColor: "teal",
    deliverables: [
      "Enterprise Sales Playbook",
      "B2B Pricing & Packaging Matrix",
      "Inbound/Outbound Demand Engine"
    ],
    interventions: [
      "Growth Marketing Masterclasses",
      "Sales Pipeline Coaching by Serial Founders",
      "Customer Acquisition Sprint"
    ],
    milestoneOutcome: "Repeatable Customer Acquisition Engine & 2x Monthly Pipeline"
  },
  {
    id: 3,
    stage: "Stage 03",
    step: "03",
    title: "Corporate Pilots & Market Access",
    focusArea: "Enterprise POCs & Strategic Institutional Partnerships",
    accentColor: "emerald",
    deliverables: [
      "POC Terms & Statement of Work (SOW)",
      "Corporate Innovation Challenge Pitches",
      "Institutional Channel Distribution Deals"
    ],
    interventions: [
      "Direct Introductions to Bennett Times Group & Industry Partners",
      "Enterprise Solution Framing",
      "Commercial Pilot Execution Handholding"
    ],
    milestoneOutcome: "Secured Enterprise Pilot / Commercial Agreement"
  },
  {
    id: 4,
    stage: "Stage 04",
    step: "04",
    title: "Investment Readiness & Institutional Syndication",
    focusArea: "VC Fundraising, Term Sheets & Demo Day",
    accentColor: "purple",
    deliverables: [
      "12-Slide Institutional Data Room & Financial Model",
      "Due Diligence Kit & Cap Table Clean-Up",
      "Investor Memo & Stage Pitch Deck"
    ],
    interventions: [
      "Pitch Clinics with Marquee Angel Investors & VCs",
      "Term Sheet & Rights Negotiation Guidance",
      "Closed-Door Investor Syndication Pre-Pitch"
    ],
    milestoneOutcome: "Hatchery Demo Day Pitch Before 30+ Tier-1 VC & Angel Funds"
  }
];

const whoCanApplyPillars = [
  {
    number: "01",
    title: "Product Validation",
    category: "Maturity Level",
    badge: "TRL 6 - 7+",
    lead: "Startups with functional products, live market users, or early commercial revenue.",
    points: [
      "Beyond prototype stage with demonstrated user adoption or pilots.",
      "Clear indicators of customer engagement, retention, or early recurring revenue.",
      "Clear product roadmap seeking acceleration into institutional markets."
    ]
  },
  {
    number: "02",
    title: "High-Growth Sectors",
    category: "Domain Focus",
    badge: "DeepTech & Beyond",
    lead: "Innovation-driven ventures built on proprietary tech, high barrier moats, or deep distribution.",
    points: [
      "AI/ML, DeepTech, SpaceTech, FinTech, HealthTech, ClimateTech, and Enterprise SaaS.",
      "Consumer tech, D2C, and scalable hardware innovation.",
      "Defensible IP, proprietary algorithms, or defensible supply chain advantage."
    ]
  },
  {
    number: "03",
    title: "Open University & Global Ecosystem",
    category: "Founder Background",
    badge: "Inclusive Cohort",
    lead: "Open to exceptional student and alumni entrepreneurs, as well as high-conviction external founders.",
    points: [
      "Bennett University undergraduate, postgraduate, and alumni-led startups.",
      "External external ventures seeking access to university R&D labs and Times Group corporate network.",
      "Full-time founding teams committed to aggressive multi-year enterprise scaling."
    ]
  },
  {
    number: "04",
    title: "Capital & Scale Readiness",
    category: "Program Outcome",
    badge: "Institutional Growth",
    lead: "Positioned to raise seed or Pre-Series A rounds and unlock corporate pilot contracts.",
    points: [
      "Direct pathway to Bennett Hatchery Seed Fund (up to ₹25 Lakhs).",
      "Syndication with marquee angel networks and venture funds.",
      "Fast-track entry into government state grants (StartinUP) & SISFS schemes."
    ]
  }
];

const acceleratorOutcomes = [
  {
    title: "Revenue & Customer Scale",
    desc: "Achieve measurable month-on-month ARR expansion, pipeline velocity, and streamlined sales conversion.",
    metric: "3x - 5x",
    label: "Growth Velocity Target"
  },
  {
    title: "Enterprise Corporate Pilots",
    desc: "Facilitated introductions to enterprise partners, Times Group ecosystem channels, and industry stakeholders.",
    metric: "100%",
    label: "Industry Access"
  },
  {
    title: "Venture Capital Syndication",
    desc: "Pitch directly to top-tier micro-VCs, angel networks (IAN, Soonicorn, Fluid Ventures), and family offices.",
    metric: "30+ VCs",
    label: "At Hatchery Demo Day"
  },
  {
    title: "Strategic IP & Legal Fortification",
    desc: "Complete equity vesting clean-up, international patent protection, and institutional governance setup.",
    metric: "100% Ready",
    label: "Institutional Due Diligence"
  }
];

export default function AcceleratorPage({ siteContents }: { siteContents?: Record<string, string> }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedStage, setSelectedStage] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"interactive" | "matrix">("interactive");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".acc-fade",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: "power2.out" }
      );
    },
    { scope: containerRef }
  );

  const activeStage = acceleratorStages[selectedStage];

  return (
    <div ref={containerRef} className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col transition-colors selection:bg-[#C41230] selection:text-white">
      <Head title="Bennett Hatchery Accelerator | Bennett Hatchery Foundation" />
      <Navbar />

      <main className="flex-1">

        {/* 1. HERO SECTION - Exactly fills viewport below sticky navbar + top info banner */}
        <section className="relative min-h-[560px] sm:min-h-[calc(100vh-106px)] flex flex-col justify-between overflow-hidden bg-zinc-950 px-4 sm:px-8 lg:px-24 py-8 sm:py-10 border-b border-zinc-200 dark:border-zinc-800">
          {/* Background image & subtle cinematic overlays */}
          <div className="absolute top-0 right-0 w-full h-full z-0 pointer-events-none">
            <img 
              src="/assets/Programs/Banners/Accelerator.jpeg" 
              className="w-full h-full object-cover opacity-85" 
              alt="Bennett Hatchery Accelerator Banner" 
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
            <div className="w-12 sm:w-20 h-1 sm:h-1.5 bg-[#C41230] mb-4 sm:mb-6 acc-fade" />

            <h1 className="acc-fade text-2xl sm:text-5xl lg:text-7xl font-serif font-black text-white leading-[1.1] sm:leading-[0.98] tracking-tight max-w-4xl mb-3 sm:mb-6">
              Bennett Hatchery <br />
              <span className="text-[#C41230]">Accelerator</span>
            </h1>

            <p className="acc-fade text-xs sm:text-lg lg:text-xl text-white/90 font-light max-w-3xl leading-relaxed text-justify">
              A high-conviction growth programme designed for promising startups that have validated product-market fit and are ready to scale revenue, secure enterprise pilots, and raise institutional venture capital.
            </p>

            <div className="acc-fade mt-5 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href="#apply"
                className="w-full sm:w-auto text-center justify-center px-6 sm:px-8 py-3.5 bg-[#C41230] text-white font-bold text-xs sm:text-sm tracking-wider uppercase hover:bg-red-700 transition-all shadow-xl hover:-translate-y-0.5 inline-flex items-center gap-2 group"
              >
                Apply for Next Cohort 
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                href="/portfolio"
                className="w-full sm:w-auto text-center justify-center px-6 sm:px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm tracking-wider uppercase transition-all border border-white/20 backdrop-blur-sm hover:-translate-y-0.5"
              >
                Explore Incubated Startups
              </Link>
            </div>
          </div>

          {/* Bottom Numbers Bar: anchored inside 100vh frame */}
          <div className="acc-fade relative z-30 pt-4 sm:pt-6 mt-6 sm:mt-0 border-t border-white/15 w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 max-w-7xl text-left">
            <div className="p-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">Duration</span>
              <span className="text-lg sm:text-3xl font-serif font-bold text-white">16 Weeks</span>
              <span className="block text-[10px] sm:text-xs text-slate-400 mt-0.5">High-Speed Scale Sprint</span>
            </div>
            <div className="p-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">Stage Focus</span>
              <span className="text-lg sm:text-3xl font-serif font-bold text-white">TRL 6 - 7+</span>
              <span className="block text-[10px] sm:text-xs text-slate-400 mt-0.5">Market Traction & GTM</span>
            </div>
            <div className="p-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">Mentorship</span>
              <span className="text-lg sm:text-3xl font-serif font-bold text-white">1-on-1 CXO</span>
              <span className="block text-[10px] sm:text-xs text-slate-400 mt-0.5">Serial Founder Pairing</span>
            </div>
            <div className="p-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">Culmination</span>
              <span className="text-lg sm:text-3xl font-serif font-bold text-white">VC Demo Day</span>
              <span className="block text-[10px] sm:text-xs text-slate-400 mt-0.5">Direct Investor Syndication</span>
            </div>
          </div>
        </section>

        {/* 2. OVERVIEW NARRATIVE & QUOTE BOX (SOIE Editorial Aesthetic) */}
        <section className="py-8 sm:py-10 px-4 sm:px-12 lg:px-24 w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
          <div className="w-full flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
            
            {/* Left Narrative Column */}
            <div className="lg:w-5/12 flex flex-col pt-4">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#C41230] mb-3 block">
                Scale & Capital Runway
              </span>
              
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-zinc-900 dark:text-white leading-tight mb-6 sm:mb-8">
                From Validated Products to <span className="text-[#003087] dark:text-blue-400 italic">Market Leaders</span>.
              </h2>

              <div className="w-full flex items-center mb-6 sm:mb-8">
                <div className="w-16 h-[2px] bg-[#C41230]" />
                <div className="flex-1 h-[1px] bg-zinc-200 dark:bg-zinc-800" />
              </div>

              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-light leading-relaxed mb-6 text-justify">
                The Bennett Hatchery Accelerator bridges the crucial gap between early traction and institutional growth capital. We work closely with founders who have proved problem-solution fit to optimize revenue funnels, open commercial enterprise doors, and prepare institutional cap tables.
              </p>

              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-light leading-relaxed mb-8 sm:mb-10 text-justify">
                Leveraging Bennett University's research labs, corporate advisory network, and Times Group media footprint, we de-risk growth and accelerate trajectory toward sustainable enterprise value.
              </p>

              {/* Dual Metric Strip */}
              <div className="grid grid-cols-2 gap-4 border-t border-zinc-200 dark:border-zinc-800 pt-6">
                <div className="p-3 sm:p-4 border-l-2 border-[#003087] dark:border-blue-400">
                  <span className="text-xl sm:text-2xl font-serif font-black text-[#003087] dark:text-blue-400 block">Up to ₹25L</span>
                  <span className="text-[11px] sm:text-xs text-zinc-500 uppercase tracking-wider font-semibold">Seed Fund Access</span>
                </div>
                <div className="p-3 sm:p-4 border-l-2 border-[#C41230]">
                  <span className="text-xl sm:text-2xl font-serif font-black text-[#C41230] block">50+ Mentors</span>
                  <span className="text-[11px] sm:text-xs text-zinc-500 uppercase tracking-wider font-semibold">CXOs & Angel Investors</span>
                </div>
              </div>
            </div>

            {/* Right Visual Column with SOIE Style Geometric Corner Accents & Quote Box */}
            <div className="lg:w-7/12 relative mt-4 sm:mt-6 lg:mt-0 w-full">
              {/* Geometric corner accents */}
              <div className="absolute -top-4 -right-4 w-32 h-32 border-t-2 border-r-2 border-[#C41230]/30 z-0 pointer-events-none" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 border-b-2 border-l-2 border-[#003087]/30 z-0 pointer-events-none" />
              
              <div 
                onClick={() => setSelectedImage("/assets/Programs/SpaceTech/1786603442211.jpg")}
                className="relative z-10 overflow-hidden shadow-2xl cursor-pointer group/enlarge"
              >
                <img 
                  src="/assets/Programs/SpaceTech/1786603442211.jpg" 
                  alt="Bennett Hatchery Accelerator Enterprise Network" 
                  className="w-full h-auto aspect-[4/3] object-cover group-hover/enlarge:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/enlarge:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                  <span className="bg-[#C41230] text-white text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1.5 rounded shadow-lg transform -translate-y-1 group-hover/enlarge:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                    <Maximize size={12} />
                    Click to enlarge
                  </span>
                </div>
              </div>

              {/* Bottom Quote Box: Clean on mobile without hanging off-screen, absolute on sm+ */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-8 lg:-bottom-10 sm:left-4 lg:-left-12 bg-[#003087] p-5 sm:p-8 lg:p-10 w-full sm:max-w-md shadow-2xl z-20">
                <div className="w-10 h-1 bg-white/50 mb-3 sm:mb-4"></div>
                <p className="text-white font-serif text-base sm:text-lg lg:text-xl font-medium leading-snug text-justify">
                  "Speed, market access, and capital syndication - engineered to give early-stage founders an unfair competitive advantage."
                </p>
                <span className="block text-[11px] font-mono text-blue-200 mt-2 sm:mt-3 uppercase tracking-wider">
                  Bennett Hatchery Foundation
                </span>
              </div>
            </div>

          </div>
        </section>

        {/* 3. ACCELERATOR CURRICULUM ROADMAP (Interactive Stage vs Matrix) */}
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
                    Structured Scale Sprint
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-zinc-900 dark:text-white tracking-tight">
                  The 16-Week Scaling Architecture
                </h2>
                <p className="text-zinc-600 dark:text-slate-300 text-base sm:text-lg mt-3 font-light leading-relaxed text-justify">
                  A disciplined 4-phase transformation from diagnostic baselining and GTM acceleration to institutional VC syndication.
                </p>
              </div>

              {/* View Switcher: Interactive Stage vs Matrix */}
              <div className="inline-flex items-center p-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700/80 shadow-sm shrink-0 self-start md:self-auto">
                <button
                  type="button"
                  onClick={() => setViewMode("interactive")}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                    viewMode === "interactive"
                      ? "bg-[#003087] text-white shadow-sm"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  <ListOrdered size={14} />
                  Interactive Stage
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("matrix")}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                    viewMode === "matrix"
                      ? "bg-[#003087] text-white shadow-sm"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  <TableIcon size={14} />
                  Sprint Matrix
                </button>
              </div>
            </div>

            {/* VIEW A: INTERACTIVE STAGE ROADMAP */}
            {viewMode === "interactive" && (
              <div className="space-y-6">
                {/* Horizontal Stepper Strip */}
                <div className="bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 shadow-sm dark:shadow-xl overflow-x-auto scrollbar-none -mx-4 sm:mx-0 px-4 sm:px-0">
                  <div className="flex items-center min-w-[580px] sm:min-w-[650px] divide-x divide-zinc-200 dark:divide-zinc-800">
                    {acceleratorStages.map((item, idx) => {
                      const isSelected = selectedStage === idx;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setSelectedStage(idx)}
                          className={`flex-1 py-3.5 sm:py-4 px-3 sm:px-5 text-left transition-all relative ${
                            isSelected
                              ? "bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-white"
                              : "hover:bg-zinc-50 dark:hover:bg-zinc-800/60 text-zinc-600 dark:text-zinc-400"
                          }`}
                        >
                          {isSelected && (
                            <span className="absolute top-0 left-0 right-0 h-1 bg-[#C41230]" />
                          )}
                          <div className="flex items-center justify-between mb-1">
                            <span className={`text-[10px] font-mono font-bold uppercase tracking-widest ${isSelected ? "text-[#C41230]" : "text-zinc-500 dark:text-zinc-400"}`}>
                              {item.stage}
                            </span>
                            <span className={`text-xs font-mono font-bold ${isSelected ? "text-[#003087] dark:text-white" : "text-zinc-400 dark:text-zinc-500"}`}>
                              0{item.id}
                            </span>
                          </div>
                          <p className={`font-serif font-bold text-xs sm:text-sm line-clamp-1 ${isSelected ? "text-zinc-900 dark:text-white font-black" : "text-zinc-700 dark:text-zinc-300"}`}>
                            {item.title}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Stage Detail Card */}
                <div className="bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 p-5 sm:p-8 lg:p-10 shadow-sm dark:shadow-xl">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800 mb-6 sm:mb-8">
                    <div>
                      <div className="flex items-center gap-2 sm:gap-3 mb-2">
                        <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 text-[10px] font-mono font-bold uppercase tracking-widest bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700">
                          {activeStage.stage}
                        </span>
                        <span className="text-[11px] sm:text-xs font-mono font-bold uppercase tracking-widest text-[#003087] dark:text-blue-400">
                          {activeStage.focusArea}
                        </span>
                      </div>
                      <h3 className="font-serif font-black text-xl sm:text-2xl lg:text-3xl text-zinc-900 dark:text-white">
                        {activeStage.title}
                      </h3>
                    </div>

                    <div className="bg-zinc-50 dark:bg-zinc-950 px-3.5 sm:px-4 py-2.5 sm:py-3 border border-zinc-200 dark:border-zinc-800 max-w-sm">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#C41230] block mb-1">
                        Phase Benchmark
                      </span>
                      <p className="text-xs font-medium text-zinc-800 dark:text-zinc-200">
                        {activeStage.milestoneOutcome}
                      </p>
                    </div>
                  </div>

                  {/* Dual Grid: Deliverables vs Strategic Interventions */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-12">
                    {/* Deliverables */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
                        <span className="w-2 h-2 bg-[#003087] dark:bg-blue-400 rounded-full" />
                        Key Deliverables & Assets
                      </div>
                      <div className="space-y-2 sm:space-y-2.5">
                        {activeStage.deliverables.map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3 sm:p-3.5 bg-white dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800/80 shadow-xs flex items-start gap-3"
                          >
                            <Check size={16} className="text-[#003087] dark:text-blue-400 shrink-0 mt-0.5" />
                            <span className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-light leading-relaxed">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Strategic Interventions */}
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-zinc-900 dark:text-white">
                        <span className="w-2 h-2 bg-[#C41230] rounded-full" />
                        CIE Leadership & Mentor Interventions
                      </div>
                      <div className="space-y-2 sm:space-y-2.5">
                        {activeStage.interventions.map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3 sm:p-3.5 bg-white dark:bg-zinc-950/80 border border-zinc-200 dark:border-zinc-800/80 shadow-xs flex items-start gap-3"
                          >
                            <ArrowRight size={16} className="text-[#C41230] shrink-0 mt-0.5" />
                            <span className="text-xs sm:text-sm text-zinc-700 dark:text-zinc-300 font-light leading-relaxed">
                              {item}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* VIEW B: FULL SPRINT MATRIX */}
            {viewMode === "matrix" && (
              <div className="bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 shadow-sm dark:shadow-xl overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[768px]">
                  <thead>
                    <tr className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950/70">
                      <th className="py-4 px-6 text-xs font-mono font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 w-24">Phase</th>
                      <th className="py-4 px-6 text-xs font-mono font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400 w-64">Stage & Focus</th>
                      <th className="py-4 px-6 text-xs font-mono font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">Core Deliverables</th>
                      <th className="py-4 px-6 text-xs font-mono font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">Mentorship & Handholding</th>
                      <th className="py-4 px-6 text-xs font-mono font-bold uppercase tracking-widest text-zinc-500 dark:text-zinc-400">Stage Outcome</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                    {acceleratorStages.map((stage) => (
                      <tr key={stage.id} className="hover:bg-zinc-50/75 dark:hover:bg-zinc-800/40 transition-colors">
                        <td className="py-5 px-6 font-mono text-xs font-bold text-[#C41230]">
                          {stage.stage}
                        </td>
                        <td className="py-5 px-6">
                          <p className="font-serif font-bold text-sm text-zinc-900 dark:text-white mb-1">
                            {stage.title}
                          </p>
                          <span className="text-[11px] font-mono text-[#003087] dark:text-blue-400 block">
                            {stage.focusArea}
                          </span>
                        </td>
                        <td className="py-5 px-6">
                          <ul className="space-y-1.5">
                            {stage.deliverables.map((item, idx) => (
                              <li key={idx} className="text-xs text-zinc-700 dark:text-zinc-300 font-light flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#003087] dark:bg-blue-400 shrink-0 mt-1.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                        <td className="py-5 px-6">
                          <ul className="space-y-1.5">
                            {stage.interventions.map((item, idx) => (
                              <li key={idx} className="text-xs text-zinc-600 dark:text-zinc-400 font-light flex items-start gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] shrink-0 mt-1.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </td>
                        <td className="py-5 px-6">
                          <span className="inline-block px-3 py-1.5 bg-zinc-100 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 text-xs font-mono font-medium">
                            {stage.milestoneOutcome}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>
        </section>

        {/* 4. WHO CAN APPLY & ELIGIBILITY (SOIE Offset Outline Numbers Aesthetic) */}
        <section className="py-8 sm:py-10 px-4 sm:px-12 lg:px-24 w-full bg-[#fafafa] dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
          <div className="w-full flex flex-col lg:flex-row gap-12 lg:gap-20">
            
            {/* Left Sticky Title & Intro */}
            <div className="lg:w-1/3">
              <div className="lg:sticky lg:top-36 space-y-4">
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#C41230] block">
                  Cohort Criteria
                </span>
                <h2 className="text-5xl sm:text-6xl lg:text-7xl font-serif font-black text-zinc-900 dark:text-white leading-[1.05]">
                  Who Can <br />
                  <span className="text-[#003087] dark:text-blue-400">Apply?</span>
                </h2>
                <p className="text-base text-zinc-500 dark:text-zinc-400 font-light max-w-sm leading-relaxed pt-2 text-justify">
                  Built for ambitious venture founders seeking enterprise pilot traction, growth mentoring, and direct institutional funding syndication.
                </p>
              </div>
            </div>
            
            {/* Right Offset Numbered Pillars */}
            <div className="lg:w-2/3 flex flex-col gap-10 sm:gap-20 lg:pt-4">
              {whoCanApplyPillars.map((item, idx) => (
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

                    <h3 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-zinc-900 dark:text-white mb-2 sm:mb-3 group-hover:text-[#003087] dark:group-hover:text-blue-400 transition-colors duration-300">
                      {item.title}
                    </h3>

                    <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-light leading-relaxed mb-4 text-justify">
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

        {/* 5. MEASURABLE PROGRAM OUTCOMES */}
        <section className="py-8 sm:py-10 px-4 sm:px-12 lg:px-24 w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
          <div className="w-full">
            <div className="max-w-2xl mb-12">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-1 bg-[#C41230]" />
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#003087] dark:text-blue-400">
                  Value Creation
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-zinc-900 dark:text-white tracking-tight">
                Tangible Scaling Outcomes
              </h2>
              <p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg mt-2 font-light leading-relaxed text-justify">
                By the conclusion of the 16-week sprint, cohorts achieve verified enterprise traction and institutional investor readiness.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {acceleratorOutcomes.map((item, idx) => (
                <div
                  key={idx}
                  className="p-7 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 flex flex-col justify-between shadow-sm hover:border-[#003087] dark:hover:border-blue-500 transition-all duration-300 group relative"
                >
                  <div className="absolute top-0 left-0 w-8 h-1 bg-transparent group-hover:bg-[#C41230] transition-colors" />

                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#003087] dark:text-blue-400 block mb-2">
                      {item.label}
                    </span>
                    <span className="text-3xl sm:text-4xl font-serif font-black text-zinc-900 dark:text-white block mb-4">
                      {item.metric}
                    </span>
                    <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white leading-snug mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 font-light leading-relaxed text-justify">
                      {item.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-400 uppercase tracking-wider">
                    <span>Target Metric</span>
                    <span className="text-[#003087] dark:text-blue-400 font-bold group-hover:translate-x-1 transition-transform">Verified →</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CALL TO ACTION (Institutional Crimson & Navy Impact) */}
        <section id="apply" className="py-12 sm:py-16 px-4 sm:px-12 lg:px-24 w-full bg-[#003087] text-white relative overflow-hidden">
          <div className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bg-white/5 pointer-events-none" />
          <div className="absolute -left-16 -top-16 w-80 h-80 rounded-full bg-[#C41230]/20 pointer-events-none" />
          
          <div className="max-w-5xl mx-auto text-center relative z-10">
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight">
              Ready to Accelerate Your Enterprise?
            </h2>
            <p className="mt-4 text-blue-100 text-base sm:text-lg max-w-2xl mx-auto font-light leading-relaxed text-justify">
              Join a high-caliber network backed by university R&D infrastructure, seasoned CXO mentors, and active institutional seed capital.
            </p>
            <div className="mt-6 sm:mt-8 flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-3 sm:gap-4 max-w-md mx-auto sm:max-w-none">
              <a
                href="mailto:bennetthatchery@bennett.edu.in?subject=Bennett%20Hatchery%20Accelerator%20Application"
                className="w-full sm:w-auto text-center justify-center px-6 sm:px-8 py-3.5 bg-[#C41230] text-white font-bold text-xs sm:text-sm tracking-wider uppercase hover:bg-red-700 transition-all shadow-xl hover:-translate-y-0.5 inline-flex items-center gap-2 group"
              >
                Apply via CIE Council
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
