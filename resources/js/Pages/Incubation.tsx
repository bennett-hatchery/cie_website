import React, { useRef, useState } from "react";
import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import ImageLightbox from "@/Components/ImageLightbox";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Clock, 
  LayoutGrid, 
  Table as TableIcon, 
  ListOrdered,
  Filter,
  Rocket,
  Zap,
  Check,
  Maximize
} from "lucide-react";

interface CatalyticModuleItem {
  id: number;
  code: string;
  shortLabel: string;
  title: string;
  focusArea: string;
  accentColor: "blue" | "teal" | "emerald" | "purple" | "red";
  masterclasses: string[];
  workshops: string[];
  reviewAndHandholding: string;
}

const catalyticModules: CatalyticModuleItem[] = [
  {
    id: 1,
    code: "Module 1",
    shortLabel: "Prototyping",
    title: "Venture Formation & Applied Prototyping",
    focusArea: "MVP Design & Early Tech Validation",
    accentColor: "blue",
    masterclasses: [
      "Product Architecture",
      "MVP vs Prototype",
      "IP 101"
    ],
    workshops: [
      "Figma UI",
      "3D Printing & IoT",
      "Product Roadmap",
      "Lean Canvas Sprint"
    ],
    reviewAndHandholding: "Weekly prototype reviews"
  },
  {
    id: 2,
    code: "Module 2",
    shortLabel: "Validation",
    title: "TRL & Innovation Verification",
    focusArea: "Tech Validation",
    accentColor: "teal",
    masterclasses: [
      "TRL Roadmap",
      "Compliance & Standards",
      "Pilot Studies",
      "Simulation & Benchmarking"
    ],
    workshops: [
      "TRL Diagnostic",
      "Test Cases",
      "Technical Pitching"
    ],
    reviewAndHandholding: "Weekly MVP refinement reviews"
  },
  {
    id: 3,
    code: "Module 3",
    shortLabel: "Market Fit",
    title: "Market Fit & Funding",
    focusArea: "Customer Validation & Finance",
    accentColor: "emerald",
    masterclasses: [
      "GTM Strategy",
      "Startup Finance",
      "Fundraising",
      "Term Sheets"
    ],
    workshops: [
      "Business Model",
      "Customer Discovery",
      "Financial Model",
      "Pitch Deck",
      "Grant Mapping"
    ],
    reviewAndHandholding: "Weekly market & finance reviews"
  },
  {
    id: 4,
    code: "Module 4",
    shortLabel: "Launchpad",
    title: "Innovation-to-Market Launchpad",
    focusArea: "Launch & Investor Readiness",
    accentColor: "purple",
    masterclasses: [
      "Product Launch",
      "Growth Marketing",
      "Legal Checks",
      "Investor Readiness"
    ],
    workshops: [
      "Demo Day Simulation",
      "GTM Sprint",
      "Branding",
      "Demo Video",
      "Showcase"
    ],
    reviewAndHandholding: "Weekly launch readiness reviews"
  },
  {
    id: 5,
    code: "Module 5",
    shortLabel: "Scaling",
    title: "Accelerator & Venture Scaling",
    focusArea: "Scale & Growth",
    accentColor: "red",
    masterclasses: [
      "1:1 mentor sessions",
      "Investor feedback",
      "Growth & fundraising reviews",
      "Market access support",
      "Post-programme handholding"
    ],
    workshops: [
      "Investor Connects",
      "Fundraising Sprint",
      "Growth Experiments",
      "Strategic Partnerships",
      "Demo Day"
    ],
    reviewAndHandholding: "Direct partner & investor advisory"
  }
];

const incubationPhases = [
  {
    step: "01",
    title: "Application & Initial Screening",
    lead: "Transparent, rolling evaluations focused on problem gravity and founder commitment.",
    points: [
      "Submit pitch deck, functional prototype/demo, and founder background.",
      "Comprehensive initial technical and market viability assessment.",
      "Evaluation of core team capability and IP defensibility."
    ]
  },
  {
    step: "02",
    title: "Pitch to Selection Committee",
    lead: "Interactive presentation before seasoned founders, faculty, and industry veterans.",
    points: [
      "Shortlisted ventures pitch directly to the Bennett Hatchery Investment & Incubation Council.",
      "Rigorous Q&A on customer discovery, unit economics, and technology roadmap.",
      "Determination of cohort fit and seed grant eligibility."
    ]
  },
  {
    step: "03",
    title: "Diagnostic & Incubation Agreement",
    lead: "Tailoring the venture roadmap and establishing milestone-driven targets.",
    points: [
      "Execute mutual incubation agreement and founder commitments.",
      "Map custom milestone deliverables, mentor pairing, and KPI tracking.",
      "Unlock 24x7 physical co-working access, cloud credits, and prototyping labs."
    ]
  },
  {
    step: "04",
    title: "Milestone-Based Scaling & Demo Day",
    lead: "Aggressive sprint toward customer acquisition, revenue traction, and institutional capital.",
    points: [
      "Fortnightly reporting and handholding reviews with CIE leadership.",
      "Achieve measurable customer validation and revenue benchmarks.",
      "Live stage pitching before angel syndicates and VC funds at Hatchery Demo Day."
    ]
  }
];

export default function IncubationPage({ siteContents }: { siteContents?: Record<string, string> }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedModule, setSelectedModule] = useState<number>(0);
  const [viewMode, setViewMode] = useState<"interactive" | "table">("interactive");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        ".inc-fade",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: "power2.out" }
      );
    },
    { scope: containerRef }
  );

  const activeModuleData = catalyticModules[selectedModule];

  return (
    <div ref={containerRef} className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col transition-colors selection:bg-[#C41230] selection:text-white">
      <Head title="Incubation Program (CatalytiX) | Bennett Hatchery Foundation" />
      <Navbar />

      <main className="flex-1">

        {/* 1. HERO SECTION - Follows the exact Pre-Incubation formula (min-h-[calc(100vh-106px)]) */}
        <section className="relative min-h-[560px] sm:min-h-[calc(100vh-106px)] flex flex-col justify-between overflow-hidden bg-zinc-950 px-4 sm:px-8 lg:px-24 py-8 sm:py-10 border-b border-zinc-200 dark:border-zinc-800">
          {/* Background image & subtle cinematic overlays */}
          <div className="absolute top-0 right-0 w-full h-full z-0 pointer-events-none">
            <img 
              src="/assets/Programs/Banners/Incubation.jpg" 
              className="w-full h-full object-cover opacity-85" 
              alt="Bennett Incubation Track Banner" 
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
            <div className="w-12 sm:w-20 h-1 sm:h-1.5 bg-[#C41230] mb-4 sm:mb-6 inc-fade" />

            <h1 className="inc-fade text-2xl sm:text-5xl lg:text-7xl font-serif font-black text-white leading-[1.1] sm:leading-[0.98] tracking-tight max-w-4xl mb-3 sm:mb-6">
              Incubation Track: <span className="text-[#C41230]">CatalytiX</span>
            </h1>

            <p className="inc-fade text-xs sm:text-lg lg:text-xl text-white/90 font-light max-w-3xl leading-relaxed text-justify">
              A comprehensive, institutional venture runway empowering early and growth-stage startups with seed capital, state-of-the-art makerspaces, marquee mentorship, and direct access to top-tier venture funds.
            </p>

            <div className="inc-fade mt-5 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <a
                href="https://forms.gle/bennett-incubation"
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto text-center justify-center px-6 sm:px-8 py-3.5 bg-[#C41230] text-white font-bold text-xs sm:text-sm tracking-wider uppercase hover:bg-red-700 transition-all shadow-xl hover:-translate-y-0.5 inline-flex items-center gap-2 group"
              >
                Apply for Incubation 
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <Link
                href="/portfolio"
                className="w-full sm:w-auto text-center justify-center px-6 sm:px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs sm:text-sm tracking-wider uppercase transition-all border border-white/20 backdrop-blur-sm hover:-translate-y-0.5"
              >
                Explore 80+ Incubated Startups
              </Link>
            </div>
          </div>

          {/* Bottom Numbers Bar: anchored inside 100vh frame */}
          <div className="inc-fade relative z-30 pt-4 sm:pt-6 mt-6 sm:mt-0 border-t border-white/15 w-full grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 max-w-7xl text-left">
            <div className="p-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">Framework</span>
              <span className="text-lg sm:text-3xl font-serif font-bold text-white">5 Modules</span>
              <span className="block text-[10px] sm:text-xs text-slate-400 mt-0.5">Structured Roadmap</span>
            </div>
            <div className="p-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">Duration</span>
              <span className="text-lg sm:text-3xl font-serif font-bold text-white">Upto 12 Months</span>
              <span className="block text-[10px] sm:text-xs text-slate-400 mt-0.5">Acceleration Cycle</span>
            </div>
            <div className="p-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">Mentorship</span>
              <span className="text-lg sm:text-3xl font-serif font-bold text-white">Fortnightly</span>
              <span className="block text-[10px] sm:text-xs text-slate-400 mt-0.5">Progress Audits</span>
            </div>
            <div className="p-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-400 block">Tech Readiness</span>
              <span className="text-lg sm:text-3xl font-serif font-bold text-white">TRL 3 - 6</span>
              <span className="block text-[10px] sm:text-xs text-slate-400 mt-0.5">IP & Tech Validation</span>
            </div>
          </div>
        </section>

        {/* 2. OVERVIEW NARRATIVE & QUOTE BOX (SOIE Editorial Aesthetic) */}
        <section className="py-8 sm:py-10 px-4 sm:px-12 lg:px-24 w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
          <div className="w-full flex flex-col lg:flex-row gap-12 lg:gap-24 items-center">
            
            {/* Left Narrative Column */}
            <div className="lg:w-5/12 flex flex-col pt-4">
              <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#C41230] mb-3 block">
                Institutional Venture Engine
              </span>
              
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-zinc-900 dark:text-white leading-tight mb-6 sm:mb-8">
                Building Scalable <span className="text-[#003087] dark:text-blue-400 italic">Enterprises</span> with Deep Support.
              </h2>

              <div className="w-full flex items-center mb-6 sm:mb-8">
                <div className="w-16 h-[2px] bg-[#C41230]" />
                <div className="flex-1 h-[1px] bg-zinc-200 dark:bg-zinc-800" />
              </div>

              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-light leading-relaxed mb-6 text-justify">
                The Bennett Hatchery Foundation (BHF) is a DPIIT-recognized, world-class incubator designed to take high-potential concepts and early-stage ventures from TRL 1 validation all the way to commercial growth.
              </p>

              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-400 font-light leading-relaxed mb-8 sm:mb-10 text-justify">
                Operating with government-backed funding mechanisms like the Startup India Seed Fund Scheme (SISFS) and UP StartinUP, we combine academic rigor, makerspace capabilities, and investor networks to de-risk venture scaling.
              </p>

              {/* Dual Metric Strip */}
              <div className="grid grid-cols-2 gap-4 border-t border-zinc-200 dark:border-zinc-800 pt-6">
                <div className="p-3 sm:p-4 border-l-2 border-[#003087] dark:border-blue-400">
                  <span className="text-xl sm:text-2xl font-serif font-black text-[#003087] dark:text-blue-400 block">80+ Startups</span>
                  <span className="text-[11px] sm:text-xs text-zinc-500 uppercase tracking-wider font-semibold">Incubated Across Sectors</span>
                </div>
                <div className="p-3 sm:p-4 border-l-2 border-[#C41230]">
                  <span className="text-xl sm:text-2xl font-serif font-black text-[#C41230] block">₹2+ Crore</span>
                  <span className="text-[11px] sm:text-xs text-zinc-500 uppercase tracking-wider font-semibold">Grants & Capital Disbursed</span>
                </div>
              </div>
            </div>

            {/* Right Visual Column with SOIE Style Geometric Corner Accents & Quote Box */}
            <div className="lg:w-7/12 relative mt-4 sm:mt-6 lg:mt-0 w-full">
              {/* Geometric corner accents */}
              <div className="absolute -top-4 -right-4 w-32 h-32 border-t-2 border-r-2 border-[#C41230]/30 z-0 pointer-events-none" />
              <div className="absolute -bottom-4 -left-4 w-32 h-32 border-b-2 border-l-2 border-[#003087]/30 z-0 pointer-events-none" />
              
              <div 
                onClick={() => setSelectedImage("/assets/Programs/incubation/1st image.jpeg")}
                className="relative z-10 overflow-hidden shadow-2xl cursor-pointer group/enlarge"
              >
                <img 
                  src="/assets/Programs/incubation/1st image.jpeg" 
                  alt="Bennett Hatchery Incubation Ecosystem" 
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
                  "A catalyst for disruptive innovation - turning ambitious ideas into market leaders with world-class labs and capital."
                </p>
                <span className="block text-[11px] font-mono text-blue-200 mt-2 sm:mt-3 uppercase tracking-wider">
                  Bennett Hatchery Foundation
                </span>
              </div>
            </div>

          </div>
        </section>

        {/* 3. SPACETECH VENTURE COHORT BANNER (Full-Width Major CatalytiX Deeptech Initiative) */}
        <section className="w-full bg-[#031536] text-white border-y-2 border-blue-950 py-10 sm:py-16 px-4 sm:px-12 lg:px-24 relative overflow-hidden">
          {/* Subtle deep midnight ambient overlay without bright center glare */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#020b1c] via-[#031536] to-[#020b1c] pointer-events-none" />
          <div className="absolute inset-0 opacity-[0.04] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
          
          <div className="w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24 relative z-10">
            
            <div className="relative z-10 max-w-2xl flex-1">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-blue-950/80 border border-white/25 text-white text-[10px] sm:text-xs font-mono font-bold uppercase tracking-widest mb-6">
                Cohort 2026 // Active
              </span>
              <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black text-white mb-6 uppercase leading-[0.95] tracking-tight">
                Bennett Hatchery<br />
                <span className="text-[#C41230]">SpaceTech</span> Cohort
              </h2>
              <p className="text-blue-100/90 text-sm sm:text-base font-light leading-relaxed mb-8 border-l-2 border-[#C41230] pl-4 text-justify">
                India's space sector is opening up. The next opportunity is to build. The SpaceTech Venture Cohort is a dedicated venture-building platform for students, researchers, and early-stage innovators to explore problems, validate technologies, and build scalable deeptech enterprises.
              </p>
              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/programs/spacetech"
                  className="px-8 py-3.5 bg-[#C41230] text-white font-bold text-sm tracking-wider uppercase hover:bg-red-700 transition-all shadow-xl hover:-translate-y-0.5 inline-flex items-center gap-3 group"
                >
                  Explore the Cohort <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
            
            <div className="hidden lg:block relative flex-1 w-full max-w-lg">
              <div 
                onClick={() => setSelectedImage("/assets/Programs/SpaceTech/1786546679608.jpg")}
                className="aspect-[4/3] border-2 border-white/20 relative p-3 cursor-pointer group/spaceimg"
              >
                 <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-[#C41230] pointer-events-none"></div>
                 <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-[#C41230] pointer-events-none"></div>
                 <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-[#C41230] pointer-events-none"></div>
                 <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-[#C41230] pointer-events-none"></div>
                 
                 <div className="w-full h-full bg-blue-950/60 border border-white/15 relative overflow-hidden flex items-center justify-center">
                    <img 
                      src="/assets/Programs/SpaceTech/1786546679608.jpg" 
                      alt="SpaceTech Cohort" 
                      className="absolute inset-0 w-full h-full object-cover opacity-60 grayscale group-hover/spaceimg:grayscale-0 group-hover/spaceimg:scale-105 transition-all duration-500"
                    />
                    <div className="relative z-10 text-center p-4 bg-black/60 backdrop-blur-xs border border-white/15">
                      <p className="text-[#C41230] font-mono font-bold tracking-widest uppercase text-xs mb-1">Build What's Next.</p>
                      <p className="text-white/90 font-mono text-[11px]">TRL 1 - 9 PIPELINE</p>
                    </div>
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/spaceimg:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none z-20">
                      <span className="bg-[#C41230] text-white text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1.5 rounded shadow-lg transform -translate-y-1 group-hover/spaceimg:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                        <Maximize size={12} />
                        Click to enlarge
                      </span>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. CATALYTIX VENTURE ROADMAP (Consistent Architectural Design) */}
        <section className="py-8 sm:py-10 px-4 sm:px-12 lg:px-24 w-full bg-zinc-50 dark:bg-zinc-900/30 border-b border-zinc-200 dark:border-zinc-800 relative">
          <div className="w-full">
            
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
                  The CatalytiX Venture Curriculum
                </h2>
                <p className="text-zinc-600 dark:text-zinc-400 text-base sm:text-lg mt-3 font-light leading-relaxed text-justify">
                  A 5-stage progressive curriculum guiding founders from MVP prototyping and deeptech validation to traction and scale.
                </p>
              </div>

              {/* View Switcher: Interactive Stage vs Matrix (Clean Architectural Button Group) */}
              <div className="inline-flex items-center p-1 bg-zinc-200 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 shrink-0 self-start md:self-auto">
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
                  onClick={() => setViewMode("table")}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all ${
                    viewMode === "table"
                      ? "bg-[#003087] text-white shadow-sm"
                      : "text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                  }`}
                >
                  <TableIcon size={14} />
                  Curriculum Matrix
                </button>
              </div>
            </div>

            {/* VIEW A: INTERACTIVE STAGE ROADMAP */}
            {viewMode === "interactive" && (
              <div className="space-y-6">
                {/* Horizontal Stepper Strip: Crisp architectural boxes */}
                <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-x-auto scrollbar-none -mx-4 sm:mx-0 px-4 sm:px-0">
                  <div className="flex items-center min-w-[580px] sm:min-w-[650px] divide-x divide-zinc-200 dark:divide-zinc-800">
                    {catalyticModules.map((item, idx) => {
                      const isSelected = selectedModule === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setSelectedModule(idx)}
                          className={`flex-1 min-w-[110px] sm:min-w-[120px] py-3.5 sm:py-4 px-2 sm:px-3 text-center transition-all relative ${
                            isSelected
                              ? "bg-[#003087] text-white"
                              : "hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-600 dark:text-zinc-400"
                          }`}
                        >
                          <span className={`block text-[10px] font-mono uppercase tracking-widest font-bold ${
                            isSelected ? "text-blue-200" : "text-zinc-400"
                          }`}>
                            {item.code}
                          </span>
                          <span className="block text-xs sm:text-sm lg:text-base font-serif font-black mt-0.5 truncate px-1 sm:px-2">
                            0{item.id} - {item.shortLabel}
                          </span>
                          {isSelected && (
                            <div className="absolute top-0 left-0 right-0 h-1 bg-[#C41230]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Focused Module Feature Card with Architectural Framing */}
                <div className="relative bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 p-5 sm:p-8 lg:p-12 shadow-lg">
                  {/* Subtle Top Red Accent Line */}
                  <div className="absolute top-0 left-0 w-24 h-1 bg-[#C41230]" />

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
                    <div className="lg:col-span-7 space-y-5 sm:space-y-6">
                      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                        <span className="px-2.5 sm:px-3 py-1 font-mono text-[11px] sm:text-xs font-black uppercase tracking-wider bg-zinc-100 dark:bg-zinc-900 text-[#C41230] border border-zinc-200 dark:border-zinc-800">
                          {activeModuleData.code}
                        </span>
                        <span className="text-[11px] sm:text-xs font-mono font-semibold text-zinc-400 uppercase tracking-widest">
                          {activeModuleData.focusArea}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-3xl lg:text-4xl font-serif font-bold text-zinc-900 dark:text-white leading-tight">
                        {activeModuleData.title}
                      </h3>

                      {/* Review & Handholding Banner */}
                      {activeModuleData.reviewAndHandholding && (
                        <div className="p-3.5 sm:p-4 bg-zinc-50 dark:bg-zinc-900 border-l-4 border-[#003087] text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 flex items-start sm:items-center gap-3">
                          <CheckCircle2 size={18} className="text-[#003087] dark:text-blue-400 shrink-0 mt-0.5 sm:mt-0" />
                          <span><strong>Review Cadence:</strong> {activeModuleData.reviewAndHandholding}</span>
                        </div>
                      )}

                      {/* Dual Column for Masterclasses & Workshops */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-2">
                        {/* Masterclasses */}
                        <div className="p-4 sm:p-5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#003087] dark:text-blue-400 block mb-3">
                            Masterclasses
                          </span>
                          <ul className="space-y-2">
                            {activeModuleData.masterclasses.map((cls, cIdx) => (
                              <li key={cIdx} className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 flex items-start gap-2 leading-relaxed">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#003087] dark:bg-blue-400 shrink-0 mt-1.5" />
                                <span>{cls}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Workshops */}
                        <div className="p-4 sm:p-5 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                          <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#C41230] block mb-3">
                            Workshops / Activities
                          </span>
                          <ul className="space-y-2">
                            {activeModuleData.workshops.map((act, aIdx) => (
                              <li key={aIdx} className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 flex items-start gap-2 leading-relaxed">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] shrink-0 mt-1.5" />
                                <span>{act}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Right Stepper Box with Square Frame */}
                    <div className="lg:col-span-5 flex flex-col items-center justify-center p-6 sm:p-8 bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-center relative w-full">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#003087] text-white flex items-center justify-center shadow-md mb-3 sm:mb-4">
                        <Layers size={26} className="sm:w-[30px] sm:h-[30px]" />
                      </div>
                      <span className="text-xs font-mono font-bold uppercase tracking-widest text-zinc-400">Curriculum Progression</span>
                      <span className="text-lg sm:text-xl font-serif font-black text-zinc-900 dark:text-white mt-1">Module 0{activeModuleData.id} of 05</span>
                      <p className="text-xs text-zinc-500 mt-2 max-w-xs">
                        Progress to subsequent modules requires successful stage verification and metric milestones.
                      </p>

                      <div className="mt-5 sm:mt-6 flex items-center gap-3 w-full">
                        <button
                          type="button"
                          disabled={selectedModule === 0}
                          onClick={() => setSelectedModule((prev) => Math.max(0, prev - 1))}
                          className="flex-1 py-2.5 sm:py-3 px-3 sm:px-4 text-xs font-bold uppercase tracking-wider border border-zinc-300 dark:border-zinc-700 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-white dark:hover:bg-zinc-800 transition-colors"
                        >
                          ← Previous
                        </button>
                        <button
                          type="button"
                          disabled={selectedModule === catalyticModules.length - 1}
                          onClick={() => setSelectedModule((prev) => Math.min(catalyticModules.length - 1, prev + 1))}
                          className="flex-1 py-2.5 sm:py-3 px-3 sm:px-4 text-xs font-bold uppercase tracking-wider bg-[#003087] text-white hover:bg-blue-900 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                        >
                          Next Module →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Direct Architectural Policies Bar */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3.5 p-4 sm:p-5 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                    <div className="w-2.5 h-2.5 bg-[#003087] dark:bg-blue-400 shrink-0" />
                    <p className="text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 leading-snug">
                      Program can be renewed subject to approval from BHF governance
                    </p>
                  </div>
                  <div className="flex items-center gap-3.5 p-4 sm:p-5 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                    <div className="w-2.5 h-2.5 bg-[#C41230] shrink-0" />
                    <p className="text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 leading-snug">
                      Progress to next stage will depend on startup current stage completion
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* VIEW B: FULL CURRICULUM MATRIX TABLE */}
            {viewMode === "table" && (
              <div className="w-full space-y-6">
                <div className="text-xs text-zinc-500 py-2 sm:hidden flex items-center justify-center gap-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800">
                  <span>← Scroll horizontally to view all columns →</span>
                </div>
                
                <div className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 overflow-x-auto shadow-sm">
                  <table className="w-full text-left border-collapse min-w-[1020px]">
                    <thead>
                      <tr className="bg-[#003087] text-white border-b-2 border-[#C41230]">
                        <th className="py-4 px-6 font-mono text-xs font-bold uppercase tracking-wider text-white w-[22%]">
                          Module
                        </th>
                        <th className="py-4 px-6 font-mono text-xs font-bold uppercase tracking-wider text-white w-[18%]">
                          Focus Area
                        </th>
                        <th className="py-4 px-6 font-mono text-xs font-bold uppercase tracking-wider text-white w-[25%]">
                          Masterclasses
                        </th>
                        <th className="py-4 px-6 font-mono text-xs font-bold uppercase tracking-wider text-white w-[22%]">
                          Workshops / Activities
                        </th>
                        <th className="py-4 px-6 font-mono text-xs font-bold uppercase tracking-wider text-white w-[13%]">
                          Review
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
                      {catalyticModules.map((module) => {
                        return (
                          <tr 
                            key={module.id} 
                            className="hover:bg-zinc-50 dark:hover:bg-zinc-900/50 transition-colors border-l-4 border-l-[#003087]"
                          >
                            {/* Module */}
                            <td className="py-5 px-6 align-top">
                              <div className="flex items-start gap-3">
                                <span className="w-8 h-8 font-mono text-xs font-black flex items-center justify-center shrink-0 bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white border border-zinc-200 dark:border-zinc-700">
                                  0{module.id}
                                </span>
                                <div>
                                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#C41230] block">
                                    {module.code}
                                  </span>
                                  <h4 className="font-serif font-bold text-zinc-900 dark:text-white text-base leading-snug mt-0.5">
                                    {module.title}
                                  </h4>
                                </div>
                              </div>
                            </td>

                            {/* Focus Area */}
                            <td className="py-5 px-6 align-top">
                              <span className="inline-block px-3 py-1 bg-zinc-100 dark:bg-zinc-900 text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 text-xs font-semibold">
                                {module.focusArea}
                              </span>
                            </td>

                            {/* Masterclasses */}
                            <td className="py-5 px-6 align-top">
                              <ul className="space-y-2">
                                {module.masterclasses.map((cls, cIdx) => (
                                  <li key={cIdx} className="text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-2 leading-relaxed">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#003087] dark:bg-blue-400 mt-1.5 shrink-0" />
                                    <span>{cls}</span>
                                  </li>
                                ))}
                              </ul>
                            </td>

                            {/* Workshops / Activities */}
                            <td className="py-5 px-6 align-top">
                              <ul className="space-y-2">
                                {module.workshops.map((act, aIdx) => (
                                  <li key={aIdx} className="text-xs text-zinc-600 dark:text-zinc-400 flex items-start gap-2 leading-relaxed">
                                    <span className="w-1.5 h-1.5 rounded-full bg-[#C41230] mt-1.5 shrink-0" />
                                    <span>{act}</span>
                                  </li>
                                ))}
                              </ul>
                            </td>

                            {/* Review & Handholding */}
                            <td className="py-5 px-6 align-top">
                              {module.reviewAndHandholding ? (
                                <span className="text-xs text-zinc-800 dark:text-zinc-300 font-medium leading-relaxed block">
                                  {module.reviewAndHandholding}
                                </span>
                              ) : (
                                <span className="text-zinc-400 font-mono text-center text-sm block">
                                  -
                                </span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Direct Architectural Policies Bar */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3.5 p-4 sm:p-5 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                    <div className="w-2.5 h-2.5 bg-[#003087] dark:bg-blue-400 shrink-0" />
                    <p className="text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 leading-snug">
                      Program can be renewed subject to approval from BHF governance
                    </p>
                  </div>
                  <div className="flex items-center gap-3.5 p-4 sm:p-5 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800">
                    <div className="w-2.5 h-2.5 bg-[#C41230] shrink-0" />
                    <p className="text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 leading-snug">
                      Progress to next stage will depend on startup current stage completion
                    </p>
                  </div>
                </div>
              </div>
            )}

          </div>
        </section>

        {/* 4. THE 4-STAGE INCUBATION LIFECYCLE (Architectural Connected Process Timeline) */}
        <section className="py-10 sm:py-16 px-4 sm:px-12 lg:px-24 w-full bg-slate-100/90 dark:bg-[#080d1a] text-zinc-900 dark:text-white border-b border-zinc-200 dark:border-zinc-800 relative overflow-hidden transition-colors">
          {/* Subtle architectural grid pattern */}
          <div className="absolute inset-0 opacity-15 dark:opacity-10 bg-[radial-gradient(#003087_1px,transparent_1px)] dark:bg-[radial-gradient(#3b82f6_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none" />
          <div className="w-full relative z-10">
            
            {/* Section Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
              <div className="max-w-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-1 bg-[#C41230]" />
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-[#003087] dark:text-blue-400">
                    Structured Timeline
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-zinc-900 dark:text-white tracking-tight">
                  The 4-Stage Incubation Lifecycle
                </h2>
                <p className="text-zinc-600 dark:text-slate-300 text-base sm:text-lg mt-2 font-light leading-relaxed text-justify">
                  A disciplined transition model guiding startups from initial screening and diagnostic validation to demo day syndication.
                </p>
              </div>

              <div className="hidden lg:flex items-center gap-2 text-xs font-mono text-zinc-500">
                <span className="w-2 h-2 rounded-full bg-[#C41230] animate-pulse" />
                <span>Quarterly Rolling Admissions</span>
              </div>
            </div>

            {/* Mobile & Tablet Timeline Step Indicator Strip */}
            <div className="lg:hidden mb-8 overflow-x-auto scrollbar-none -mx-4 px-4">
              <div className="flex items-center min-w-[340px] justify-between relative">
                <div className="absolute top-5 left-6 right-6 h-[2px] bg-zinc-200 dark:bg-zinc-800 z-0" />
                {incubationPhases.map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center text-center relative z-10">
                    <div className="w-10 h-10 bg-white dark:bg-zinc-900 border-2 border-[#003087] dark:border-blue-400 text-[#003087] dark:text-blue-400 flex items-center justify-center font-mono font-black text-xs shadow-xs mb-2">
                      {item.step}
                    </div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#C41230]">
                      Phase 0{idx + 1}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Desktop Connected Horizontal Timeline Bar (4 columns with connecting progress track) */}
            <div className="hidden lg:block relative mb-12">
              {/* Horizontal Connecting Guide Line */}
              <div className="absolute top-6 left-12 right-12 h-[2px] bg-zinc-200 dark:bg-zinc-800 z-0" />
              <div className="absolute top-6 left-12 w-1/3 h-[2px] bg-gradient-to-r from-[#003087] to-[#C41230] z-0" />

              <div className="grid grid-cols-4 gap-6 relative z-10">
                {incubationPhases.map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center text-center">
                    {/* Step Node */}
                    <div className="w-12 h-12 bg-white dark:bg-zinc-900 border-2 border-[#003087] dark:border-blue-400 text-[#003087] dark:text-blue-400 flex items-center justify-center font-mono font-black text-sm shadow-md mb-4 group-hover:bg-[#003087] group-hover:text-white transition-colors">
                      {item.step}
                    </div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#C41230]">
                      Phase 0{idx + 1}
                    </span>
                    <h4 className="font-serif font-bold text-sm text-zinc-900 dark:text-white mt-1 px-2">
                      {item.title}
                    </h4>
                  </div>
                ))}
              </div>
            </div>

            {/* Stage Cards: Architectural Process Blocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {incubationPhases.map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-zinc-900/90 border border-zinc-200 dark:border-zinc-800 p-5 sm:p-6 flex flex-col justify-between relative shadow-sm dark:shadow-xl hover:border-[#003087] dark:hover:border-blue-500 hover:shadow-md transition-all duration-300 group"
                >
                  {/* Top Red Indicator */}
                  <div className="absolute top-0 left-0 w-8 h-1 bg-transparent group-hover:bg-[#C41230] transition-colors" />

                  <div>
                    {/* Header with Step badge & Phase */}
                    <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-zinc-100 dark:border-zinc-800">
                      <span className="px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-widest bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700">
                        Stage {item.step}
                      </span>
                      <span className="text-xs font-mono font-bold text-[#003087] dark:text-blue-400">
                        0{idx + 1} / 04
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white leading-snug group-hover:text-[#003087] dark:group-hover:text-blue-400 transition-colors">
                      {item.title}
                    </h3>

                    {/* Lead */}
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2 font-light leading-relaxed text-justify">
                      {item.lead}
                    </p>

                    {/* Key Action Points */}
                    <div className="mt-5 pt-4 border-t border-zinc-100 dark:border-zinc-800">
                      <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#C41230] block mb-2.5">
                        Key Milestones
                      </span>
                      <ul className="space-y-2">
                        {item.points.map((pt, pIdx) => (
                          <li key={pIdx} className="text-xs text-zinc-600 dark:text-zinc-300 font-light flex items-start gap-2 leading-relaxed text-justify">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#003087] dark:bg-blue-400 shrink-0 mt-1.5" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Bottom Advancement Indicator */}
                  <div className="mt-6 pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between text-[11px] font-mono text-zinc-400">
                    <span>{idx === 3 ? "Final Milestone" : "Next Milestone"}</span>
                    <span className="text-[#003087] dark:text-blue-400 font-bold group-hover:translate-x-1 transition-transform">
                      {idx === 3 ? "Seed Demo Day ★" : "Pass Criteria →"}
                    </span>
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
