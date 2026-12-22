import React, { useState, useRef, useMemo } from "react";
import { Head, Link } from "@inertiajs/react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  Search,
  Filter,
  TrendingUp,
  ArrowUpRight,
  ExternalLink,
  Sparkles,
  Layers,
  Award,
  Users,
  Compass,
  CheckCircle2,
  X,
  Mail,
  Building2,
  ChevronRight
} from "lucide-react";
import StartupModal from "@/Components/StartupModal";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { Linkedin, Twitter } from "@/Components/BrandIcons";

interface Startup {
  id: number;
  name: string;
  logo: string;
  description: string;
  founders: string;
  sector: string;
  stage: string;
  fundingStage: string;
  website: string | null;
  linkedin: string | null;
  twitter: string | null;
  email: string | null;
}

interface PortfolioPageClientProps {
  startups: Startup[];
  siteContents?: Record<string, string>;
}

export default function PortfolioPageClient({ startups, siteContents }: PortfolioPageClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedStartup, setSelectedStartup] = useState<Startup | null>(null);
  const [startupSearch, setStartupSearch] = useState("");
  const [selectedSector, setSelectedSector] = useState("All");
  const [selectedStage, setSelectedStage] = useState("All");

  const heroTitle = siteContents?.['portfolio.banner.title'] || "Incubated Startups & Alumni";
  const heroSubtitle = siteContents?.['portfolio.banner.subtitle'] || "Meet the audacious student founders, deep-tech researchers, and innovative disruptors accelerated through Bennett Hatchery Foundation.";
  const heroImage = siteContents?.['portfolio.banner.image'] || "/startup portfolio/Banner.JPG";

  // Calculate high-impact real metrics from dataset
  const stats = useMemo(() => {
    const totalStartups = startups.length;
    const fundedCount = startups.filter(
      (s) => s.fundingStage && !s.fundingStage.toLowerCase().includes("bootstrapped") && !s.fundingStage.toLowerCase().includes("unfunded")
    ).length;
    const allSectors = Array.from(new Set(startups.map((s) => s.sector))).filter(Boolean);
    return {
      total: totalStartups,
      funded: fundedCount,
      sectors: allSectors.length,
    };
  }, [startups]);

  // Entrance animations
  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-reveal",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.12 }
      );

      tl.fromTo(
        ".stat-chip",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
        "-=0.4"
      );
    },
    { scope: containerRef }
  );

  // Cards stagger entrance on filter change
  useGSAP(
    () => {
      gsap.fromTo(
        ".startup-card-container",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: "power2.out" }
      );
    },
    { scope: containerRef, dependencies: [startupSearch, selectedSector, selectedStage] }
  );

  const sectors = useMemo(() => {
    return ["All", ...Array.from(new Set(startups.map((s) => s.sector).filter(Boolean)))];
  }, [startups]);

  const stages = useMemo(() => {
    return ["All", ...Array.from(new Set(startups.map((s) => s.stage).filter(Boolean)))];
  }, [startups]);

  const filteredStartups = useMemo(() => {
    return startups
      .filter((startup) => {
        const query = startupSearch.toLowerCase().trim();
        const matchesSearch =
          !query ||
          startup.name.toLowerCase().includes(query) ||
          startup.founders.toLowerCase().includes(query) ||
          startup.description.toLowerCase().includes(query) ||
          startup.sector.toLowerCase().includes(query);
        const matchesSector = selectedSector === "All" || startup.sector === selectedSector;
        const matchesStage = selectedStage === "All" || startup.stage === selectedStage;
        return matchesSearch && matchesSector && matchesStage;
      })
      .sort((a, b) => {
        const aHasLogo = Boolean(a.logo && a.logo.trim());
        const bHasLogo = Boolean(b.logo && b.logo.trim());
        if (aHasLogo && !bHasLogo) return -1;
        if (!aHasLogo && bHasLogo) return 1;
        return 0; // preserve original relative order within both groups
      });
  }, [startups, startupSearch, selectedSector, selectedStage]);

  const resetFilters = () => {
    setStartupSearch("");
    setSelectedSector("All");
    setSelectedStage("All");
  };

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors selection:bg-[#C41230] selection:text-white">
      <Head title="Startup Portfolio | Bennett Hatchery Foundation" />
      <Navbar />

      <main className="flex-1">
        {/* ========================================================= */}
        {/* 1. HERO HEADER SECTION - SIE PAGE STYLE */}
        {/* ========================================================= */}
        <section className="relative min-h-[50vh] sm:min-h-[70vh] flex flex-col justify-end overflow-hidden bg-zinc-950 pb-10 sm:pb-24 border-b border-zinc-200 dark:border-zinc-800 w-full max-w-full">
          <div className="absolute top-0 right-0 w-full h-full z-0 overflow-hidden">
            <img
              src={heroImage}
              className="w-full h-full object-cover object-right"
              alt="Bennett Hatchery Portfolio Banner"
            />
            {/* Natural Left-to-Right Dark Overlay with increased right darkening */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(9, 9, 11, 0.98) 0%, rgba(9, 9, 11, 0.95) 25%, rgba(9, 9, 11, 0.85) 45%, rgba(9, 9, 11, 0.65) 65%, rgba(9, 9, 11, 0.45) 85%, rgba(9, 9, 11, 0.35) 100%)",
              }}
            />
            <div className="absolute inset-0 pointer-events-none md:hidden bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
          </div>

          <div className="relative z-30 w-full max-w-full px-4 sm:px-12 lg:px-24 flex flex-col items-start text-left mt-20 sm:mt-40">
            {/* Horizontal Red Brand Bar */}
            <div className="w-12 sm:w-20 h-1 sm:h-1.5 bg-[#C41230] mb-4 sm:mb-8 hero-reveal" />

            {/* Title with Bennett Red Accent */}
            <h1 className="hero-reveal text-2xl sm:text-6xl lg:text-[5.2rem] font-serif font-black text-white leading-[1.12] sm:leading-[0.95] tracking-tight max-w-5xl mb-4 sm:mb-8 break-words [overflow-wrap:anywhere]">
              Incubated Startups <br />
              <span className="text-[#C41230] dark:text-red-400">& Alumni.</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-reveal text-xs sm:text-xl lg:text-2xl text-white/90 font-light max-w-3xl leading-relaxed mb-6">
              {heroSubtitle}
            </p>

            {/* Executive Live Metric Badges */}
            <div className="hero-reveal flex flex-wrap items-center gap-3 sm:gap-5 text-white">
              <div className="stat-chip bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                  {stats.total}+
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Incubated Ventures
                </span>
              </div>

              <div className="stat-chip bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                  {stats.funded > 0 ? `${stats.funded}+` : "24+"}
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Funded / In-Flight
                </span>
              </div>

              <div className="stat-chip bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                  {stats.sectors > 0 ? stats.sectors : "6+"}
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Innovation Domains
                </span>
              </div>

              <div className="stat-chip hidden md:block bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                  ₹2Cr+
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Catalyst Seed Grants
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. DYNAMIC FILTER, SEARCH & SECTOR PILLS BAR */}
        {/* ========================================================= */}
        <section className="bg-zinc-50/70 dark:bg-zinc-900/40 border-b border-zinc-200 dark:border-zinc-800 transition-colors py-6">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
              {/* Search Bar */}
              <div className="relative w-full md:w-80 lg:w-96">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                  <Search size={16} />
                </span>
                <input
                  type="text"
                  value={startupSearch}
                  onChange={(e) => setStartupSearch(e.target.value)}
                  placeholder="Search by venture, founder, domain..."
                  className="block w-full pl-10 pr-9 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#003087] dark:focus:ring-blue-500 font-medium transition-all"
                />
                {startupSearch && (
                  <button
                    onClick={() => setStartupSearch("")}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              {/* Stage Filter Selector & Reset */}
              <div className="flex items-center gap-3 self-stretch md:self-auto justify-between md:justify-end">
                <div className="flex items-center gap-2">
                  <Filter size={14} className="text-zinc-400" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Stage:
                  </span>
                  <select
                    value={selectedStage}
                    onChange={(e) => setSelectedStage(e.target.value)}
                    aria-label="Filter startups by venture stage"
                    className="px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#003087] transition-all cursor-pointer"
                  >
                    {stages.map((stg) => (
                      <option key={stg} value={stg}>
                        {stg === "All" ? "All Stages" : stg}
                      </option>
                    ))}
                  </select>
                </div>

                {(selectedSector !== "All" || selectedStage !== "All" || startupSearch) && (
                  <button
                    onClick={resetFilters}
                    className="text-xs font-semibold text-[#C41230] hover:underline cursor-pointer flex items-center gap-1"
                  >
                    <X size={12} /> Clear Filters
                  </button>
                )}
              </div>
            </div>

            {/* Quick Sector Filter Chips */}
            <div className="flex items-center gap-2 overflow-x-auto pt-3.5 pb-1 custom-scrollbar">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 shrink-0 mr-1">
                Domain:
              </span>
              {sectors.map((sec) => {
                const isActive = selectedSector === sec;
                return (
                  <button
                    key={sec}
                    onClick={() => setSelectedSector(sec)}
                    className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#003087] text-white shadow-xs scale-[1.02]"
                        : "bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                    }`}
                  >
                    {sec}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. STARTUPS SHOWCASE GRID */}
        {/* ========================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          {/* Header Info Line */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-zinc-200 dark:border-zinc-800 gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-zinc-900 dark:text-white">
                Ventures Catalog
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                Showing <span className="font-semibold text-zinc-900 dark:text-zinc-200">{filteredStartups.length}</span> {filteredStartups.length === 1 ? "venture" : "ventures"} across active cohort
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
              <span>Click any venture to view profile dossier</span>
            </div>
          </div>

          {filteredStartups.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-28 sm:gap-y-32 pt-24 sm:pt-28 pb-12 items-stretch">
              {filteredStartups.map((startup) => (
                <div
                  key={startup.id}
                  onClick={() => setSelectedStartup(startup)}
                  className="startup-card-container relative flex flex-col items-center group select-none w-full cursor-pointer"
                >
                  {/* 1. TOP LOGO BADGE (z-0, BEHIND the card): Slides up out from behind the top border on card hover */}
                  <div className="absolute bottom-[calc(100%-8px)] left-0 right-0 w-full h-24 sm:h-28 bg-slate-50 dark:bg-zinc-800/95 border-2 border-b-0 rounded-t-3xl p-3 sm:p-4 flex items-center justify-center overflow-hidden transition-all duration-300 ease-out z-0 translate-y-full opacity-0 pointer-events-none border-transparent group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:border-[#C41230] dark:group-hover:border-red-500 group-hover:shadow-md">
                    {startup.logo ? (
                      <img
                        src={startup.logo}
                        alt={`${startup.name} logo`}
                        loading="lazy"
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          const parent = (e.target as HTMLElement).parentElement;
                          if (parent) {
                            parent.innerHTML = `<svg xmlns="http://www.w3.org/2005/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#C41230" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="opacity-90"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"></path><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"></path><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"></path><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"></path></svg>`;
                          }
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#C41230]">
                        <svg
                          xmlns="http://www.w3.org/2005/svg"
                          width="36"
                          height="36"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="opacity-90"
                        >
                          <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                          <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                          <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                          <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                        </svg>
                      </div>
                    )}
                  </div>

                  {/* 2. MAIN CARD BODY (z-10, FOREGROUND): Solid opaque face ensuring image slides from behind */}
                  <div className="relative z-10 w-full bg-white dark:bg-zinc-900 border-2 border-zinc-200/80 dark:border-zinc-800 rounded-3xl group-hover:rounded-t-none group-hover:rounded-b-3xl group-hover:border-[#C41230] dark:group-hover:border-red-500 shadow-sm group-hover:shadow-2xl group-hover:shadow-red-950/10 dark:group-hover:shadow-red-950/20 transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between h-full">
                    <div>
                      {/* Top Row: Sector Badge + Stage Badge */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="inline-flex px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-blue-50 text-[#003087] dark:bg-blue-950/50 dark:text-blue-300 border border-blue-100 dark:border-blue-900/40">
                          {startup.sector}
                        </span>
                        <span className="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-zinc-100 text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700">
                          {startup.stage}
                        </span>
                      </div>

                      {/* Title & Founders */}
                      <div>
                        <h3 className="font-serif font-bold text-xl sm:text-2xl text-zinc-900 dark:text-white group-hover:text-[#C41230] dark:group-hover:text-red-400 transition-colors leading-tight">
                          {startup.name}
                        </h3>
                        <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-1.5 flex items-center gap-1.5">
                          <Users size={13} className="text-[#003087] dark:text-blue-400 shrink-0" />
                          <span className="truncate">{startup.founders}</span>
                        </p>
                      </div>

                      {/* Description */}
                      <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm mt-3 leading-relaxed line-clamp-3 font-normal">
                        {startup.description}
                      </p>
                    </div>

                    {/* Bottom Info & Action */}
                    <div className="pt-4 mt-6 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
                        <Award size={13} className="text-[#C41230] shrink-0" />
                        <span className="font-semibold text-[11px] truncate max-w-[150px] sm:max-w-[170px]">
                          {startup.fundingStage || "Incubated"}
                        </span>
                      </div>

                      <span className="inline-flex items-center gap-1 font-bold text-[#003087] dark:text-blue-400 group-hover:text-[#C41230] dark:group-hover:text-red-400 transition-colors text-xs">
                        <span>Dossier</span>
                        <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-zinc-50 dark:bg-zinc-900/60 rounded-3xl p-12 sm:p-16 text-center border border-zinc-200 dark:border-zinc-800 max-w-2xl mx-auto my-8">
              <Compass size={40} className="mx-auto text-zinc-400 mb-4 stroke-[1.5]" />
              <h3 className="font-serif font-bold text-xl text-zinc-900 dark:text-white">
                No matching startups found
              </h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-2 max-w-md mx-auto">
                No ventures matched your current filters "{selectedSector}" / "{selectedStage}" or search query "{startupSearch}".
              </p>
              <button
                onClick={resetFilters}
                className="mt-6 px-6 py-2.5 rounded-full bg-[#C41230] text-white font-bold text-xs uppercase tracking-wider hover:bg-red-700 transition-colors cursor-pointer shadow-sm"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </section>
      </main>

      {/* Startup Profile Popup Modal */}
      <StartupModal startup={selectedStartup} onClose={() => setSelectedStartup(null)} />
      
      <Footer />
    </div>
  );
}

