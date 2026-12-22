import React, { useState, useEffect, useRef, useMemo } from "react";
import { Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  Search,
  Globe,
  Handshake,
  Building2,
  ExternalLink,
  Sparkles,
  Award,
  ChevronRight,
  ShieldCheck,
  X
} from "lucide-react";

interface Partner {
  id: number;
  name: string;
  category: "Government & Incubator Networks" | "Cloud & Tech Sponsors" | "VC & Angel Networks" | "Corporate & Advisory" | string;
  description: string;
  logo: string;
  badge: string;
  website?: string;
}

const fallbackPartners: Partner[] = [
  {
    id: 1,
    name: "StartinUP",
    category: "Government & Incubator Networks",
    description: "Official startup ecosystem initiative by the Government of Uttar Pradesh, supporting Bennett Hatchery with incubation grants and state incentives.",
    logo: "/assets/Our Partners/StartinUP-Logo.jpg",
    badge: "State Govt Initiative",
    website: "https://startinup.up.gov.in"
  },
  {
    id: 2,
    name: "Startup India",
    category: "Government & Incubator Networks",
    description: "Flagship initiative by the Department for Promotion of Industry and Internal Trade (DPIIT) to facilitate seed funding, tax exemptions, and fast-track IP filing.",
    logo: "/assets/Our Partners/Startup-India.jpg",
    badge: "National Recognition",
    website: "https://www.startupindia.gov.in"
  },
  {
    id: 3,
    name: "UP Government",
    category: "Government & Incubator Networks",
    description: "Government of Uttar Pradesh empowering student entrepreneurship, regional incubator subsidies, and MSME integration at Bennett University.",
    logo: "/assets/Our Partners/UP Governmnet.png",
    badge: "Government Partner",
    website: "https://up.gov.in"
  },
  {
    id: 4,
    name: "MSME",
    category: "Government & Incubator Networks",
    description: "Ministry of Micro, Small & Medium Enterprises driving business incubation grants, technology commercialization, and SME cluster support.",
    logo: "/assets/Our Partners/MSME_LOGO.png",
    badge: "Ministry Scheme",
    website: "https://msme.gov.in"
  },
  {
    id: 5,
    name: "IIC (Institution's Innovation Council)",
    category: "Government & Incubator Networks",
    description: "Ministry of Education (MoE) Innovation Cell initiative driving campus innovation, startup competitions, and IPR generation.",
    logo: "/assets/Our Partners/IIC logo.png",
    badge: "MoE Innovation Cell",
    website: "https://mic.gov.in"
  },
  {
    id: 6,
    name: "ISBA",
    category: "Government & Incubator Networks",
    description: "Indian Science and Technology Entrepreneurs Parks and Business Incubators Association connecting Bennett Hatchery with 100+ premier national incubators.",
    logo: "/assets/Our Partners/ISBA.jpg",
    badge: "Incubator Network",
    website: "https://isba.in"
  },
  {
    id: 7,
    name: "WASME",
    category: "Government & Incubator Networks",
    description: "World Association for Small and Medium Enterprises providing global trade links, enterprise development frameworks, and international exposure.",
    logo: "/assets/Our Partners/wasme.jpg",
    badge: "Global SME Alliance",
    website: "https://wasmeinfo.org"
  },
  {
    id: 8,
    name: "Amazon Web Services (AWS Activate)",
    category: "Cloud & Tech Sponsors",
    description: "Providing up to $100,000 in cloud credits, dedicated 1-on-1 AWS solutions architect support, and infrastructure credits to incubated ventures.",
    logo: "/assets/Our Partners/Amazon-AWS.jpg",
    badge: "Tech Sponsor",
    website: "https://aws.amazon.com"
  },
  {
    id: 9,
    name: "MathWorks",
    category: "Cloud & Tech Sponsors",
    description: "Complimentary access to MATLAB & Simulink tools, engineering support, and accelerator credits for deeptech hardware, robotics, and AI startups.",
    logo: "/assets/Our Partners/Mathworks.png",
    badge: "Tech Sponsor",
    website: "https://mathworks.com"
  },
  {
    id: 10,
    name: "Notion for Startups",
    category: "Cloud & Tech Sponsors",
    description: "Free Notion Plus workspace access, API credits, and tailored startup templates for product roadmaps, documentation, and founder collaboration.",
    logo: "/assets/Our Partners/Notion.jpg",
    badge: "Productivity Partner",
    website: "https://notion.so"
  },
  {
    id: 11,
    name: "NASSCOM",
    category: "Corporate & Advisory",
    description: "Apex body for the Indian technology industry, opening direct mentorship pathways, market access, and ecosystem networking for incubated founders.",
    logo: "/assets/Our Partners/nasscom.jpg",
    badge: "Tech Industry Apex",
    website: "https://nasscom.in"
  },
  {
    id: 12,
    name: "Fluid Ventures",
    category: "VC & Angel Networks",
    description: "Direct investment evaluation, syndicate access, and venture capital funding for early-stage B2B, D2C, and consumer tech startups.",
    logo: "/assets/Our Partners/Fluid-Venture.jpg",
    badge: "Venture Capital Partner",
    website: "https://fluidventures.in"
  },
  {
    id: 13,
    name: "Soonicorn Ventures",
    category: "VC & Angel Networks",
    description: "Syndicate investor group and hybrid angel network evaluating high-growth tech ventures for seed and pre-Series A funding rounds during Demo Days.",
    logo: "/assets/Our Partners/Soonicorn-ventures.jpg",
    badge: "Angel Syndicate",
    website: "https://soonicorn.vc"
  },
  {
    id: 14,
    name: "PayU Money",
    category: "Corporate & Advisory",
    description: "Digital payment gateway integration credits, preferential transaction fee tiers, and fintech advisory for e-commerce and SaaS incubates.",
    logo: "/assets/Our Partners/PayU-Money.jpg",
    badge: "FinTech Partner",
    website: "https://payu.in"
  },
  {
    id: 15,
    name: "Paytm",
    category: "Corporate & Advisory",
    description: "Comprehensive merchant solutions, payment infrastructure credits, and fintech advisory supporting consumer transactions at scale.",
    logo: "/assets/Our Partners/Paytm-.jpg",
    badge: "FinTech Partner",
    website: "https://paytm.com"
  },
  {
    id: 16,
    name: "Satyaki Legal",
    category: "Corporate & Advisory",
    description: "Dedicated IP, patent drafting, corporate structuring, trademark filings, and shareholder agreement advisory for all student and faculty founders.",
    logo: "/assets/Our Partners/Satyaki-Legal.jpg",
    badge: "Legal Partner",
    website: "https://satyakilegal.com"
  },
  {
    id: 17,
    name: "MQDC",
    category: "Corporate & Advisory",
    description: "Corporate innovation partner enabling co-working spaces, real estate innovation pilots, and corporate mentorship collaborations.",
    logo: "/assets/Our Partners/MQDC.jpg",
    badge: "Corporate Partner",
    website: "https://mqdc.com"
  },
  {
    id: 18,
    name: "Netedge Technology",
    category: "Cloud & Tech Sponsors",
    description: "Enterprise IT solutions, cloud computing architecture, and software development consultation for growth-stage technology ventures.",
    logo: "/assets/Our Partners/netedge-logo.jpg",
    badge: "Technology Partner",
    website: "https://netedgecomputing.com"
  },
  {
    id: 19,
    name: "Bhaskar Foundation",
    category: "Corporate & Advisory",
    description: "Socio-economic enterprise enabler supporting social entrepreneurship, rural technology deployment, and grassroots impact initiatives.",
    logo: "/assets/Our Partners/Bhaskar logo.png",
    badge: "Impact Partner",
    website: "https://bhaskarfoundation.org"
  },
  {
    id: 20,
    name: "Mr. Professional",
    category: "Corporate & Advisory",
    description: "Professional accounting, taxation compliance, company incorporation, and financial audit advisory for startup founders.",
    logo: "/assets/Our Partners/Mr.-Professional.jpg",
    badge: "Financial Advisory",
    website: "https://mrprofessional.in"
  },
  {
    id: 21,
    name: "RTAF",
    category: "Corporate & Advisory",
    description: "Research and technology advancement foundation fostering industry-academia collaborative innovation and applied research projects.",
    logo: "/assets/Our Partners/RTAF.jpg",
    badge: "Research Partner"
  }
];

export default function PartnersPage({
  partners,
  siteContents
}: {
  partners?: Partner[];
  siteContents?: Record<string, string>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      const catParam = params.get("category");
      const typeParam = params.get("type")?.toLowerCase();

      if (catParam) {
        setSelectedCategory(catParam);
      } else if (typeParam === "services" || typeParam === "service-providers") {
        setSelectedCategory("Cloud & Tech Sponsors");
      } else if (typeParam === "government" || typeParam === "incubators") {
        setSelectedCategory("Government & Incubator Networks");
      } else if (typeParam === "vc" || typeParam === "investors") {
        setSelectedCategory("VC & Angel Networks");
      }
    }
  }, []);

  const rawPartners = partners && partners.length > 0 ? partners : fallbackPartners;

  const heroTitle = siteContents?.["partners.banner.title"] || "Partners & Collaborators";
  const heroSubtitle =
    siteContents?.["partners.banner.subtitle"] ||
    "Backed by government bodies, Tier-1 venture syndicates, global cloud leaders, and premier industry mentors.";
  const heroImage =
    siteContents?.["partners.banner.image"] ||
    "/startup portfolio/Banner.JPG";

  // Calculate live dynamic metric stats
  const stats = useMemo(() => {
    const total = rawPartners.length;
    const gov = rawPartners.filter((p) => p.category.includes("Government")).length;
    const vc = rawPartners.filter((p) => p.category.includes("VC") || p.category.includes("Angel")).length;
    const categoriesCount = Array.from(new Set(rawPartners.map((p) => p.category))).filter(Boolean).length;
    return {
      total,
      gov: gov || 4,
      vc: vc || 6,
      categories: categoriesCount || 4
    };
  }, [rawPartners]);

  const categories = useMemo(() => {
    return [
      "All",
      "Government & Incubator Networks",
      "Cloud & Tech Sponsors",
      "VC & Angel Networks",
      "Corporate & Advisory"
    ];
  }, []);

  const filteredPartners = useMemo(() => {
    return rawPartners
      .filter((p) => {
        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
          !q ||
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          (p.badge && p.badge.toLowerCase().includes(q)) ||
          p.category.toLowerCase().includes(q);
        const matchesCat = selectedCategory === "All" || p.category === selectedCategory;
        return matchesSearch && matchesCat;
      })
      .sort((a, b) => {
        const aHasLogo = Boolean(a.logo && a.logo.trim());
        const bHasLogo = Boolean(b.logo && b.logo.trim());
        if (aHasLogo && !bHasLogo) return -1;
        if (!aHasLogo && bHasLogo) return 1;
        return 0;
      });
  }, [rawPartners, searchQuery, selectedCategory]);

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
        ".partner-card-container",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.04, ease: "power2.out" }
      );
    },
    { scope: containerRef, dependencies: [searchQuery, selectedCategory] }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors selection:bg-[#C41230] selection:text-white"
    >
      <Head title="Partners & Collaborators | Bennett Hatchery Foundation" />
      <Navbar />

      <main className="flex-1">
        {/* ========================================================= */}
        {/* 1. HERO HEADER SECTION - PORTFOLIO STYLE */}
        {/* ========================================================= */}
        <section className="relative min-h-[42vh] sm:min-h-[48vh] lg:min-h-[52vh] flex flex-col justify-end overflow-hidden bg-zinc-950 pb-8 sm:pb-14 border-b border-zinc-200 dark:border-zinc-800 w-full max-w-full">
          <div className="absolute top-0 right-0 w-full h-full z-0 overflow-hidden">
            <img
              src={heroImage}
              className="w-full h-full object-cover object-right"
              alt="Bennett Hatchery Partners Banner"
            />
            {/* Natural Left-to-Right Dark Overlay matching Portfolio */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(9, 9, 11, 0.98) 0%, rgba(9, 9, 11, 0.95) 25%, rgba(9, 9, 11, 0.85) 45%, rgba(9, 9, 11, 0.65) 65%, rgba(9, 9, 11, 0.45) 85%, rgba(9, 9, 11, 0.35) 100%)"
              }}
            />
            <div className="absolute inset-0 pointer-events-none md:hidden bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
          </div>

          <div className="relative z-30 w-full max-w-full px-4 sm:px-12 lg:px-24 flex flex-col items-start text-left mt-16 sm:mt-28">
            {/* Horizontal Red Brand Bar */}
            <div className="w-12 sm:w-16 h-1 sm:h-1.5 bg-[#C41230] mb-3 sm:mb-5 hero-reveal" />

            {/* Title with Bennett Red Accent */}
            <h1 className="hero-reveal text-2xl sm:text-5xl lg:text-[4.2rem] font-serif font-black text-white leading-[1.08] sm:leading-[0.98] tracking-tight max-w-5xl mb-3 sm:mb-5 break-words [overflow-wrap:anywhere]">
              Partners <br />
              <span className="text-[#C41230] dark:text-red-400">& Collaborators.</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-reveal text-xs sm:text-base lg:text-lg text-white/90 font-light max-w-3xl leading-relaxed mb-5">
              {heroSubtitle}
            </p>

            {/* Executive Live Metric Badges */}
            <div className="hero-reveal flex flex-wrap items-center gap-3 sm:gap-5 text-white">
              <div className="stat-chip bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                  {stats.total}+
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Alliance Network
                </span>
              </div>

              <div className="stat-chip bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                  Gov & DPIIT
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Institutional Backing
                </span>
              </div>

              <div className="stat-chip bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                  $100k+
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Cloud & Tech Grants
                </span>
              </div>

              <div className="stat-chip hidden md:block bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                  {stats.categories} Domains
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Ecosystem Verticals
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
                  placeholder="Search partner, initiative, category..."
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

              {/* Reset Action */}
              {(selectedCategory !== "All" || searchQuery) && (
                <div className="flex items-center gap-3 self-stretch md:self-auto justify-end">
                  <button
                    onClick={resetFilters}
                    className="text-xs font-semibold text-[#C41230] hover:underline cursor-pointer flex items-center gap-1"
                  >
                    <X size={12} /> Clear Filters
                  </button>
                </div>
              )}
            </div>

            {/* Quick Category Filter Chips */}
            <div className="flex items-center gap-2 overflow-x-auto pt-3.5 pb-1 custom-scrollbar">
              <span className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 shrink-0 mr-1">
                Category:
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
        {/* 3. PARTNERS SHOWCASE GRID WITH SLIDE-UP LOGO TABS */}
        {/* ========================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          {/* Header Info Line */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-4 border-b border-zinc-200 dark:border-zinc-800 gap-2">
            <div>
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-zinc-900 dark:text-white">
                All Ecosystem Partners
              </h2>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-0.5">
                Showing{" "}
                <span className="font-semibold text-zinc-900 dark:text-zinc-200">
                  {filteredPartners.length}
                </span>{" "}
                {filteredPartners.length === 1 ? "organization" : "organizations"} supporting Bennett Hatchery
              </p>
            </div>

            <div className="flex items-center gap-2 text-xs text-zinc-400 dark:text-zinc-500">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500" />
              <span>Hover cards to reveal partner identity</span>
            </div>
          </div>

          {filteredPartners.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-28 sm:gap-y-32 pt-24 sm:pt-28 pb-12 items-stretch">
              {filteredPartners.map((partner) => (
                <div
                  key={partner.id}
                  className="partner-card-container relative flex flex-col items-center group select-none w-full"
                >
                  {/* 1. TOP LOGO BADGE (z-0, BEHIND): Slides up out from behind card top on hover */}
                  <div className="absolute bottom-[calc(100%-8px)] left-0 right-0 w-full h-24 sm:h-28 bg-slate-50 dark:bg-zinc-800/95 border-2 border-b-0 rounded-t-3xl p-3 sm:p-4 flex items-center justify-center overflow-hidden transition-all duration-300 ease-out z-0 translate-y-full opacity-0 pointer-events-none border-transparent group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto group-hover:border-[#C41230] dark:group-hover:border-red-500 group-hover:shadow-md">
                    {partner.logo ? (
                      <img
                        src={partner.logo}
                        alt={`${partner.name} logo`}
                        loading="lazy"
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          const parent = (e.target as HTMLElement).parentElement;
                          if (parent) {
                            parent.innerHTML = `<svg xmlns="http://www.w3.org/2005/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#C41230" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="opacity-90"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/><path d="M8 6h.01"/><path d="M16 6h.01"/><path d="M12 6h.01"/><path d="M12 10h.01"/><path d="M12 14h.01"/><path d="M16 10h.01"/><path d="M16 14h.01"/><path d="M8 10h.01"/><path d="M8 14h.01"/></svg>`;
                          }
                        }}
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#C41230]">
                        <Building2 size={36} className="opacity-90 stroke-[1.8]" />
                      </div>
                    )}
                  </div>

                  {/* 2. MAIN CARD BODY (z-10, FOREGROUND): Solid opaque face */}
                  <div className="relative z-10 w-full bg-white dark:bg-zinc-900 border-2 border-zinc-200/80 dark:border-zinc-800 rounded-3xl group-hover:rounded-t-none group-hover:rounded-b-3xl group-hover:border-[#C41230] dark:group-hover:border-red-500 shadow-sm group-hover:shadow-2xl group-hover:shadow-red-950/10 dark:group-hover:shadow-red-950/20 transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between h-full">
                    <div>
                      {/* Top Row: Category Pill + Partner Badge */}
                      <div className="flex items-center justify-between gap-2 mb-4">
                        <span className="inline-flex px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide bg-blue-50 text-[#003087] dark:bg-blue-950/50 dark:text-blue-300 border border-blue-100 dark:border-blue-900/40">
                          {partner.category}
                        </span>
                        <span className="inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-red-50 text-[#C41230] dark:bg-red-950/40 dark:text-red-300 border border-red-100 dark:border-red-900/30">
                          {partner.badge || "Partner"}
                        </span>
                      </div>

                      {/* Title & Classification with Logo Thumbnail */}
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white p-2 border border-zinc-200 dark:border-zinc-700/80 shrink-0 flex items-center justify-center overflow-hidden shadow-xs">
                          {partner.logo ? (
                            <img
                              src={partner.logo}
                              alt={`${partner.name} logo`}
                              loading="lazy"
                              className="w-full h-full object-contain"
                              onError={(e) => {
                                const parent = (e.target as HTMLElement).parentElement;
                                if (parent) {
                                  parent.innerHTML = `<svg xmlns="http://www.w3.org/2005/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C41230" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="opacity-90"><rect width="16" height="20" x="4" y="2" rx="2" ry="2"/><path d="M9 22v-4h6v4"/></svg>`;
                                }
                              }}
                            />
                          ) : (
                            <Building2 size={26} className="text-[#C41230] opacity-90 stroke-[1.8]" />
                          )}
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="font-serif font-bold text-lg sm:text-xl text-zinc-900 dark:text-white group-hover:text-[#C41230] dark:group-hover:text-red-400 transition-colors leading-tight">
                            {partner.name}
                          </h3>
                          <p className="text-xs font-semibold text-zinc-500 dark:text-zinc-400 mt-1 flex items-center gap-1.5">
                            <Handshake size={13} className="text-[#003087] dark:text-blue-400 shrink-0" />
                            <span className="truncate">{partner.category}</span>
                          </p>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-zinc-600 dark:text-zinc-400 text-xs sm:text-sm mt-3.5 leading-relaxed line-clamp-3 font-normal">
                        {partner.description}
                      </p>
                    </div>

                    {/* Bottom Action / Official Link */}
                    <div className="pt-4 mt-6 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-1.5 text-zinc-500 dark:text-zinc-400">
                        <ShieldCheck size={14} className="text-[#C41230] shrink-0" />
                        <span className="font-semibold text-[11px] truncate max-w-[150px]">
                          Verified Partner
                        </span>
                      </div>

                      {partner.website ? (
                        <a
                          href={partner.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-bold text-[#003087] dark:text-blue-400 group-hover:text-[#C41230] dark:group-hover:text-red-400 transition-colors text-xs hover:underline"
                        >
                          <Globe size={13} />
                          <span>Visit Website</span>
                          <ChevronRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                        </a>
                      ) : (
                        <span className="text-zinc-400 dark:text-zinc-500 text-[11px] italic">
                          Official Ecosystem Partner
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-zinc-50 dark:bg-zinc-900/60 rounded-3xl p-12 sm:p-16 text-center border border-zinc-200 dark:border-zinc-800 max-w-2xl mx-auto my-8">
              <Sparkles size={40} className="mx-auto text-zinc-400 mb-4 stroke-[1.5]" />
              <h3 className="font-serif font-bold text-xl text-zinc-900 dark:text-white">
                No matching partners found
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
                Try searching for other keywords or reset the category filter.
              </p>
              <button
                onClick={resetFilters}
                className="mt-6 px-6 py-2.5 rounded-xl text-xs font-bold bg-[#003087] text-white hover:bg-[#002266] transition-colors"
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
