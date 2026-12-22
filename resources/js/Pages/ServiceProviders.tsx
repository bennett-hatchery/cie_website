import React, { useRef, useState, useMemo } from "react";
import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { 
  CheckCircle2, 
  Search, 
  Gift, 
  ArrowRight,
  ExternalLink,
  ChevronRight,
  X,
  Filter,
  Sparkles,
  Award
} from "lucide-react";

interface PerkItem {
  id: number;
  name: string;
  category: "Cloud & Infrastructure" | "Developer & Hardware Tools" | "Fintech & Payments" | "Legal & IP Advisory" | "Workspace & Productivity";
  value: string;
  badge: string;
  logo: string;
  description: string;
  perks: string[];
  eligibility: string;
  claimUrl: string;
}

const serviceProvidersList: PerkItem[] = [
  {
    id: 1,
    name: "Amazon Web Services (AWS Activate)",
    category: "Cloud & Infrastructure",
    value: "Up to $100,000 Credits",
    badge: "Cloud Credits",
    logo: "/assets/Our Partners/Amazon-AWS.jpg",
    description: "Empowering Bennett Hatchery incubated startups with enterprise cloud infrastructure, compute power, and 1-on-1 solutions architecture support.",
    perks: [
      "Up to $100k AWS Promotional Credits for 1-2 years",
      "1 year of AWS Business Support (up to $10,000 value)",
      "80 free credits for self-paced labs and training",
      "Direct consultation with AWS Startup Solutions Architects"
    ],
    eligibility: "All registered Bennett Hatchery Incubates with working MVP",
    claimUrl: "https://aws.amazon.com/activate/"
  },
  {
    id: 2,
    name: "MathWorks for Startups",
    category: "Developer & Hardware Tools",
    value: "Full Suite + Mentorship",
    badge: "Engineering Software",
    logo: "/assets/Our Partners/Mathworks.png",
    description: "Complimentary access to MATLAB & Simulink tools for IoT, robotics, deeptech hardware, EV systems, and artificial intelligence prototyping.",
    perks: [
      "1-year complimentary access to 100+ MATLAB & Simulink toolboxes",
      "Dedicated technical engineering support from MathWorks experts",
      "MATLAB Accelerator Program co-marketing exposure",
      "Subsidized cloud simulation pipelines"
    ],
    eligibility: "Hardware, Deeptech, AI and Robotics incubate teams",
    claimUrl: "https://mathworks.com/products/startups.html"
  },
  {
    id: 3,
    name: "Notion for Startups",
    category: "Workspace & Productivity",
    value: "$1,000+ Workspace Credit",
    badge: "Productivity Suite",
    logo: "/assets/Our Partners/Notion.jpg",
    description: "Unlimited Notion Plus workspace access with AI features, tailored founder databases, sprint trackers, and investor dataroom templates.",
    perks: [
      "Up to $1,000 credit toward Notion Plus with unlimited AI",
      "Pre-built startup operating systems & documentation templates",
      "Collaborative wiki & product sprint planning integrations",
      "Priority founder customer support tier"
    ],
    eligibility: "All active student & faculty incubator cohorts",
    claimUrl: "https://notion.so/startups"
  },
  {
    id: 4,
    name: "PayU Payments",
    category: "Fintech & Payments",
    value: "Zero Gateway Fees Tier",
    badge: "FinTech Partner",
    logo: "/assets/Our Partners/PayU-Money.jpg",
    description: "Preferred payment gateway integration with instant digital onboarding, discounted transaction fee slabs, and international checkout support.",
    perks: [
      "Zero setup and annual maintenance fees for first year",
      "Subsidized 1.8% MDR transaction rate on domestic cards/UPI",
      "Multi-currency support for global cross-border sales",
      "Dedicated merchant risk & compliance manager"
    ],
    eligibility: "E-Commerce, D2C, and SaaS startups with registered entities",
    claimUrl: "https://payu.in"
  },
  {
    id: 5,
    name: "Satyaki Legal",
    category: "Legal & IP Advisory",
    value: "Pro-bono IP & Patent Clinic",
    badge: "Legal Partner",
    logo: "/assets/Our Partners/Satyaki-Legal.jpg",
    description: "Full-service intellectual property, trademark filing, patent drafting, and corporate term-sheet legal advisory for student innovators.",
    perks: [
      "Free initial patentability assessment & prior art search",
      "Subsidized provisional patent application drafting",
      "Founder equity splitting & co-founder agreement templates",
      "DPIIT fast-track patent scheme filing assistance"
    ],
    eligibility: "All Bennett University student and faculty inventors",
    claimUrl: "https://satyakilegal.com"
  },
  {
    id: 6,
    name: "MQDC Corporate Innovation",
    category: "Workspace & Productivity",
    value: "Co-working & Pilot Access",
    badge: "Infrastructure Partner",
    logo: "/assets/Our Partners/MQDC.jpg",
    description: "Corporate innovation partnership enabling dedicated co-working space access, urban tech testbeds, and B2B corporate pilot opportunities.",
    perks: [
      "Access to Whizdom Club co-working innovation spaces in NCR",
      "Corporate demo day presentation opportunities",
      "Smart-city and prop-tech startup pilot deployments",
      "Direct industry mentorship from corporate leaders"
    ],
    eligibility: "Growth-stage Hatchery incubates with pilot-ready solutions",
    claimUrl: "https://mqdc.com"
  }
];

export default function ServiceProvidersPage({ siteContents }: { siteContents?: Record<string, string> }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const heroTitle = siteContents?.['service_providers.banner.title'] || "Service Providers";
  const heroSubtitle = siteContents?.['service_providers.banner.subtitle'] || "Empowering Bennett Hatchery incubated startups with subsidized cloud compute credits, pro-bono IP legal clinics, rapid prototyping suites, and corporate innovation sandboxes.";
  const heroImage = siteContents?.['service_providers.banner.image'] || "/Banners/service providers.png";

  const categories = useMemo(() => {
    return [
      "All",
      "Cloud & Infrastructure",
      "Developer & Hardware Tools",
      "Workspace & Productivity",
      "Fintech & Payments",
      "Legal & IP Advisory"
    ];
  }, []);

  const filteredProviders = useMemo(() => {
    return serviceProvidersList.filter((item) => {
      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q) ||
        item.value.toLowerCase().includes(q) ||
        item.perks.some((p) => p.toLowerCase().includes(q));
      const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, selectedCategory]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
  };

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

  useGSAP(
    () => {
      gsap.fromTo(
        ".provider-card-container",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: "power2.out" }
      );
    },
    { scope: containerRef, dependencies: [searchQuery, selectedCategory] }
  );

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors selection:bg-[#C41230] selection:text-white">
      <Head title="Service Providers & Founder Perks | Bennett Hatchery Foundation" />
      <Navbar />

      <main className="flex-1">
        {/* ========================================================= */}
        {/* 1. HERO HEADER SECTION - SIE / PORTFOLIO STYLE */}
        {/* ========================================================= */}
        <section className="relative min-h-[42vh] sm:min-h-[48vh] lg:min-h-[52vh] flex flex-col justify-end overflow-hidden bg-zinc-950 pb-8 sm:pb-14 border-b border-zinc-200 dark:border-zinc-800 w-full max-w-full">
          <div className="absolute top-0 right-0 w-full h-full z-0 overflow-hidden">
            <img
              src={heroImage}
              className="w-full h-full object-cover object-right"
              alt="Bennett Hatchery Service Providers Banner"
            />
            {/* Natural Left-to-Right Dark Overlay matching Portfolio */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(9, 9, 11, 0.98) 0%, rgba(9, 9, 11, 0.95) 25%, rgba(9, 9, 11, 0.85) 45%, rgba(9, 9, 11, 0.65) 65%, rgba(9, 9, 11, 0.45) 85%, rgba(9, 9, 11, 0.35) 100%)",
              }}
            />
            <div className="absolute inset-0 pointer-events-none md:hidden bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
          </div>

          <div className="relative z-30 w-full max-w-full px-4 sm:px-12 lg:px-24 flex flex-col items-start text-left mt-16 sm:mt-28">
            {/* Horizontal Red Brand Bar */}
            <div className="w-12 sm:w-16 h-1 sm:h-1.5 bg-[#C41230] mb-3 sm:mb-5 hero-reveal" />

            {/* Title with Bennett Red Accent */}
            <h1 className="hero-reveal text-2xl sm:text-5xl lg:text-[4.2rem] font-serif font-black text-white leading-[1.08] sm:leading-[0.98] tracking-tight max-w-5xl mb-3 sm:mb-5 break-words [overflow-wrap:anywhere]">
              Service Providers <br />
              <span className="text-[#C41230] dark:text-red-400">& Founder Perks.</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-reveal text-xs sm:text-base lg:text-lg text-white/90 font-light max-w-3xl leading-relaxed mb-5">
              {heroSubtitle}
            </p>

            {/* Executive Live Metric Badges */}
            <div className="hero-reveal flex flex-wrap items-center gap-3 sm:gap-5 text-white">
              <div className="stat-chip bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                  $100k+
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Cloud Credits / Startup
                </span>
              </div>

              <div className="stat-chip bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                  100% Free
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Patent & IP Consults
                </span>
              </div>

              <div className="stat-chip bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                  Zero MDR
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Payment Gateway Slabs
                </span>
              </div>

              <div className="stat-chip hidden md:block bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                  100+ Tools
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Engineering Software
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. DYNAMIC FILTER, SEARCH & CATEGORY PILLS BAR */}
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
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search perks, cloud credits, legal..."
                  className="block w-full pl-10 pr-9 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm focus:outline-none focus:ring-2 focus:ring-[#003087] dark:focus:ring-blue-500 font-medium transition-all"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery("")}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
                  >
                    <X size={15} />
                  </button>
                )}
              </div>

              {/* Reset / Category Indicator */}
              <div className="flex items-center gap-3 self-stretch md:self-auto justify-between md:justify-end">
                <div className="flex items-center gap-2">
                  <Filter size={14} className="text-zinc-400" />
                  <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
                    Category:
                  </span>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    aria-label="Filter perks by category"
                    className="px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#003087] transition-all cursor-pointer"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat === "All" ? "All Categories" : cat}
                      </option>
                    ))}
                  </select>
                </div>

                {(selectedCategory !== "All" || searchQuery) && (
                  <button
                    onClick={resetFilters}
                    className="text-xs font-semibold text-[#C41230] hover:underline cursor-pointer flex items-center gap-1"
                  >
                    <X size={12} /> Clear Filters
                  </button>
                )}
              </div>
            </div>

            {/* Quick Category Filter Chips */}
            <div className="flex items-center gap-2 overflow-x-auto pt-3.5 pb-1 custom-scrollbar">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 shrink-0 mr-1">
                Domain:
              </span>
              {categories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`whitespace-nowrap px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#003087] text-white shadow-xs scale-[1.02]"
                        : "bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-900 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-white"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. SERVICE PROVIDERS SHOWCASE GRID */}
        {/* ========================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          {/* Header Info Line */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-zinc-200 dark:border-zinc-800 gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-zinc-900 dark:text-white">
                Available Founder Perks
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                Showing <span className="font-semibold text-zinc-900 dark:text-zinc-200">{filteredProviders.length}</span> {filteredProviders.length === 1 ? "provider perk" : "provider perks"} available to active cohort
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
              <span>Hover card to reveal partner logo & perks</span>
            </div>
          </div>

          {filteredProviders.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-28 sm:gap-y-32 pt-24 sm:pt-28 pb-12 items-stretch">
              {filteredProviders.map((provider) => (
                <div
                  key={provider.id}
                  className="provider-card-container relative flex flex-col items-center group select-none w-full"
                >
                  {/* 1. TOP LOGO BADGE (z-0, BEHIND the card): Slides up out from behind the top border on card hover */}
                  <div className="absolute bottom-[calc(100%-8px)] left-0 right-0 w-full h-24 sm:h-28 bg-slate-50 dark:bg-zinc-800/95 border-2 border-b-0 rounded-t-3xl p-3 sm:p-4 flex items-center justify-center overflow-hidden transition-all duration-300 ease-out z-0 translate-y-full opacity-0 pointer-events-none border-transparent group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:border-[#C41230] dark:group-hover:border-red-500 group-hover:shadow-md">
                    <img
                      src={provider.logo}
                      alt={`${provider.name} logo`}
                      loading="lazy"
                      className="w-full h-full object-contain"
                    />
                  </div>

                  {/* 2. MAIN CARD BODY (z-10, FOREGROUND): Solid opaque face ensuring image slides from behind */}
                  <div className="relative z-10 w-full bg-white dark:bg-zinc-900 border-2 border-zinc-200/80 dark:border-zinc-800 rounded-3xl group-hover:rounded-t-none group-hover:rounded-b-3xl group-hover:border-[#C41230] dark:group-hover:border-red-500 shadow-sm group-hover:shadow-2xl group-hover:shadow-red-950/10 dark:group-hover:shadow-red-950/20 transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between h-full">
                    <div>
                      {/* Top Row: Category Badge + Value Pill */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="inline-flex px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-blue-50 text-[#003087] dark:bg-blue-950/50 dark:text-blue-300 border border-blue-100 dark:border-blue-900/40">
                          {provider.badge}
                        </span>
                        <span className="text-xs font-bold text-[#C41230] dark:text-red-400 text-right">
                          {provider.value}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-serif font-bold text-xl sm:text-2xl text-zinc-900 dark:text-white group-hover:text-[#C41230] dark:group-hover:text-red-400 transition-colors leading-tight">
                        {provider.name}
                      </h3>

                      {/* Description */}
                      <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm mt-3 leading-relaxed font-normal">
                        {provider.description}
                      </p>

                      {/* Included Benefits List */}
                      <div className="mt-5 space-y-2">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-zinc-400">
                          Included Benefits:
                        </p>
                        {provider.perks.map((perk, pIdx) => (
                          <div key={pIdx} className="flex items-start gap-2 text-xs text-zinc-600 dark:text-zinc-300">
                            <CheckCircle2 size={13} className="text-emerald-500 shrink-0 mt-0.5" />
                            <span className="leading-snug">{perk}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action Button */}
                    <div className="pt-5 mt-6 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
                        <Award size={13} className="text-[#C41230] shrink-0" />
                        <span className="text-[11px] font-semibold truncate max-w-[150px] sm:max-w-[180px]">
                          {provider.eligibility}
                        </span>
                      </div>

                      <a
                        href={provider.claimUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#003087] hover:bg-[#002266] text-white text-xs font-bold shadow-sm hover:shadow-md transition-all group/btn"
                      >
                        <span>Claim Perk</span>
                        <ArrowRight size={13} className="group-hover/btn:translate-x-0.5 transition-transform" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-zinc-50 dark:bg-zinc-900/40 rounded-3xl border border-zinc-200 dark:border-zinc-800 my-8">
              <Sparkles size={36} className="mx-auto text-zinc-400 mb-3" />
              <h3 className="font-serif font-bold text-xl text-zinc-900 dark:text-white">
                No matching perks found
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
                Try searching for other keywords or clearing the category filter.
              </p>
              <button
                onClick={resetFilters}
                className="mt-5 px-5 py-2 rounded-xl text-xs font-bold bg-[#003087] text-white hover:bg-[#002266] transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </section>

      </main>

      <Footer />
    </div>
  );
}
