import React, { useState, useRef, useMemo } from "react";
import { Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, ExternalLink, Cpu, Briefcase, Layers, Compass, ArrowRight, X } from "lucide-react";
import mentorsData from "../../../public/assets/HUM Club/hum_club_mentors.json";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface HumMentor {
  id: number;
  name: string;
  role: string;
  organization: string;
  department: string;
  category: "Technical Mentor" | "Business Mentor" | "Business & Technical Mentor";
  bio: string;
  expertise: string[];
  image: string;
  profile_url: string;
}

export default function HumClubPage({ siteContents }: { siteContents?: Record<string, string> }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"All" | "Technical" | "Business" | "Hybrid">("All");

  const mentorsList: HumMentor[] = (mentorsData as HumMentor[]) || [];

  const heroBadge = siteContents?.["hum_club.banner.badge"] || "FACULTY INCUBATION & RESEARCH NETWORK";
  const heroTitle = siteContents?.["hum_club.banner.title"] || "HUM Club";
  const heroSubtitle =
    siteContents?.["hum_club.banner.subtitle"] ||
    "Distinguished faculty researchers, industry practitioners, and academic domain leaders from Bennett University guiding student startups, patent generation, and venture development.";
  const heroImage = siteContents?.["hum_club.banner.image"] || "/assets/HUM Club/Banner.png";

  // Grouped Mentors
  const technicalMentors = useMemo(
    () => mentorsList.filter((m) => m.category === "Technical Mentor"),
    [mentorsList]
  );
  const businessMentors = useMemo(
    () => mentorsList.filter((m) => m.category === "Business Mentor"),
    [mentorsList]
  );
  const hybridMentors = useMemo(
    () => mentorsList.filter((m) => m.category === "Business & Technical Mentor"),
    [mentorsList]
  );

  // Search filter helper
  const filterList = (list: HumMentor[]) => {
    if (!searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase().trim();
    return list.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q) ||
        m.bio.toLowerCase().includes(q) ||
        (Array.isArray(m.expertise) && m.expertise.some((e) => e.toLowerCase().includes(q)))
    );
  };

  const filteredTechnical = useMemo(() => filterList(technicalMentors), [technicalMentors, searchQuery]);
  const filteredBusiness = useMemo(() => filterList(businessMentors), [businessMentors, searchQuery]);
  const filteredHybrid = useMemo(() => filterList(hybridMentors), [hybridMentors, searchQuery]);

  const totalFilteredCount = filteredTechnical.length + filteredBusiness.length + filteredHybrid.length;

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
      gsap.utils.toArray<HTMLElement>(".section-reveal").forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    },
    { scope: containerRef, dependencies: [searchQuery, activeTab] }
  );

  const renderMentorCard = (mentor: HumMentor) => (
    <div
      key={mentor.id}
      className="group bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div>
        <div className="relative h-64 overflow-hidden bg-zinc-100 dark:bg-zinc-800">
          <img
            src={mentor.image}
            alt={mentor.name}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                mentor.name
              )}&size=512&background=e2e8f0&color=333`;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent" />
        </div>

        <div className="p-5">
          <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white leading-tight mb-1">
            {mentor.name}
          </h3>
          <p className="text-xs font-semibold text-[#003087] dark:text-blue-400 mb-0.5">
            {mentor.role}
          </p>
          <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-3 flex items-center gap-1">
            <Compass size={12} className="shrink-0 text-zinc-400" />
            <span className="truncate">{mentor.department}</span>
          </p>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed line-clamp-3 mb-4 font-light">
            {mentor.bio}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-100 dark:border-zinc-800">
            {Array.isArray(mentor.expertise) &&
              mentor.expertise.map((exp, i) => (
                <span
                  key={i}
                  className="text-[10px] font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 px-2 py-0.5 rounded-md"
                >
                  {exp}
                </span>
              ))}
          </div>
        </div>
      </div>

      {mentor.profile_url ? (
        <div className="p-4 bg-zinc-50 dark:bg-zinc-950/60 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
          <span className="text-[11px] font-medium text-zinc-500">Bennett Faculty Profile</span>
          <a
            href={mentor.profile_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#003087] dark:text-blue-400 hover:text-[#C41230] dark:hover:text-red-400 transition-colors"
            title="View Official Profile"
          >
            <span>View Profile</span>
            <ExternalLink size={13} />
          </a>
        </div>
      ) : (
        <div className="p-4 bg-zinc-50 dark:bg-zinc-950/60 border-t border-zinc-100 dark:border-zinc-800">
          <span className="text-[11px] font-medium text-zinc-400">Bennett University Faculty</span>
        </div>
      )}
    </div>
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors selection:bg-[#C41230] selection:text-white"
    >
      <Head title="HUM Club Faculty Mentors | Bennett Hatchery Foundation" />
      <Navbar />

      <main className="flex-1">
        {/* ========================================================= */}
        {/* 1. HERO HEADER SECTION - INTERNAL OPPORTUNITIES INSPIRATION */}
        {/* ========================================================= */}
        <section className="relative min-h-[42vh] sm:min-h-[48vh] lg:min-h-[52vh] flex flex-col justify-end overflow-hidden bg-zinc-950 pb-8 sm:pb-14 border-b border-zinc-200 dark:border-zinc-800 w-full max-w-full">
          <div className="absolute top-0 right-0 w-full h-full z-0 overflow-hidden">
            <img
              src={heroImage}
              className="w-full h-full object-cover object-right"
              alt="HUM Club Banner"
            />
            {/* Natural Left-to-Right Dark Overlay matching Internal Opportunities & Portfolio */}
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

            {/* Badge pill */}
            <div className="hero-reveal inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/90 text-xs font-semibold uppercase tracking-widest backdrop-blur-md mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C41230]" /> {heroBadge}
            </div>

            {/* Title with Bennett Red Accent */}
            <h1 className="hero-reveal text-2xl sm:text-5xl lg:text-[4.2rem] font-serif font-black text-white leading-[1.08] sm:leading-[0.98] tracking-tight max-w-5xl mb-3 sm:mb-5 break-words [overflow-wrap:anywhere]">
              HUM Club <br />
              <span className="text-[#C41230] dark:text-red-400">Faculty Mentors.</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-reveal text-xs sm:text-base lg:text-lg text-white/90 font-light max-w-3xl leading-relaxed mb-5">
              {heroSubtitle}
            </p>

            {/* Executive Live Metric Glassmorphism Badges */}
            <div className="hero-reveal flex flex-wrap items-center gap-3 sm:gap-5 text-white">
              <a
                href="#technical-mentors"
                className="stat-chip bg-white/[0.08] hover:bg-white/[0.14] transition-all backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px] group cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                    {technicalMentors.length}
                  </span>
                  <Cpu size={16} className="text-red-400 group-hover:scale-110 transition-transform" />
                </div>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Technical Mentors
                </span>
              </a>

              <a
                href="#business-mentors"
                className="stat-chip bg-white/[0.08] hover:bg-white/[0.14] transition-all backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px] group cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                    {businessMentors.length}
                  </span>
                  <Briefcase size={16} className="text-blue-400 group-hover:scale-110 transition-transform" />
                </div>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Business Mentors
                </span>
              </a>

              <a
                href="#hybrid-mentors"
                className="stat-chip bg-white/[0.08] hover:bg-white/[0.14] transition-all backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px] group cursor-pointer"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                    {hybridMentors.length}
                  </span>
                  <Layers size={16} className="text-emerald-400 group-hover:scale-110 transition-transform" />
                </div>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Business & Tech
                </span>
              </a>

              <div className="stat-chip hidden md:block bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                  5 Schools
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Bennett Ecosystem
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. SEARCH & SECTION SHORTCUT TABS */}
        {/* ========================================================= */}
        <section className="py-6 px-6 sm:px-12 lg:px-24 w-full border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/70 dark:bg-zinc-900/40">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search Input */}
            <div className="relative w-full lg:w-96">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-400" />
              <input
                type="text"
                placeholder="Search mentors by name, department, research area..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-sm font-medium text-zinc-900 dark:text-white placeholder:text-zinc-400 focus:outline-none focus:border-[#C41230] transition-colors"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Quick Section View Filter Tabs */}
            <div className="flex items-center gap-2 w-full lg:w-auto overflow-x-auto pb-1 lg:pb-0">
              <button
                onClick={() => setActiveTab("All")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  activeTab === "All"
                    ? "bg-[#C41230] text-white shadow-sm"
                    : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                }`}
              >
                All Mentors ({mentorsList.length})
              </button>
              <button
                onClick={() => setActiveTab("Technical")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "Technical"
                    ? "bg-[#C41230] text-white shadow-sm"
                    : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                }`}
              >
                <Cpu size={13} />
                Technical ({technicalMentors.length})
              </button>
              <button
                onClick={() => setActiveTab("Business")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "Business"
                    ? "bg-[#C41230] text-white shadow-sm"
                    : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                }`}
              >
                <Briefcase size={13} />
                Business ({businessMentors.length})
              </button>
              <button
                onClick={() => setActiveTab("Hybrid")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "Hybrid"
                    ? "bg-[#C41230] text-white shadow-sm"
                    : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                }`}
              >
                <Layers size={13} />
                Business & Technical ({hybridMentors.length})
              </button>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. THREE SEPARATE MENTOR SECTIONS */}
        {/* ========================================================= */}
        <div className="py-8 sm:py-14 px-6 sm:px-12 lg:px-24 w-full space-y-16 sm:space-y-24">
          {totalFilteredCount === 0 && (
            <div className="text-center py-20 bg-zinc-50 dark:bg-zinc-900/40 rounded-3xl border border-zinc-200 dark:border-zinc-800">
              <p className="text-zinc-500 font-medium text-base mb-2">
                No mentors found matching &quot;{searchQuery}&quot;.
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveTab("All");
                }}
                className="mt-2 text-xs font-semibold text-[#C41230] hover:underline cursor-pointer"
              >
                Clear Search Filter
              </button>
            </div>
          )}

          {/* SECTION 1: TECHNICAL MENTORS */}
          {(activeTab === "All" || activeTab === "Technical") && filteredTechnical.length > 0 && (
            <section id="technical-mentors" className="section-reveal scroll-mt-36">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800 mb-8">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-serif font-black text-zinc-900 dark:text-white tracking-tight">
                    Technical Mentors
                  </h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-2xl font-light">
                    Specialized professors and research scholars in AI, Machine Learning, Robotics, Sensor Systems, IoT, Embedded Systems, Biotechnology, and Deep Computing.
                  </p>
                </div>
                <div className="text-xs font-semibold text-zinc-400 shrink-0">
                  Showing <span className="text-zinc-900 dark:text-white font-bold">{filteredTechnical.length}</span> Faculty Experts
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredTechnical.map(renderMentorCard)}
              </div>
            </section>
          )}

          {/* SECTION 2: BUSINESS MENTORS */}
          {(activeTab === "All" || activeTab === "Business") && filteredBusiness.length > 0 && (
            <section id="business-mentors" className="section-reveal scroll-mt-36">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800 mb-8">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-serif font-black text-zinc-900 dark:text-white tracking-tight">
                    Business Mentors
                  </h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-2xl font-light">
                    Faculty leaders advising on Intellectual Property Law, Corporate Policies, Financial Risk & Modelling, Supply Chain Operations, Marketing, and Venture Growth.
                  </p>
                </div>
                <div className="text-xs font-semibold text-zinc-400 shrink-0">
                  Showing <span className="text-zinc-900 dark:text-white font-bold">{filteredBusiness.length}</span> Faculty Experts
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredBusiness.map(renderMentorCard)}
              </div>
            </section>
          )}

          {/* SECTION 3: BUSINESS & TECHNICAL MENTORS */}
          {(activeTab === "All" || activeTab === "Hybrid") && filteredHybrid.length > 0 && (
            <section id="hybrid-mentors" className="section-reveal scroll-mt-36">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800 mb-8">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-serif font-black text-zinc-900 dark:text-white tracking-tight">
                    Business & Technical Mentors
                  </h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-2xl font-light">
                    Interdisciplinary researchers bridging advanced deeptech prototypes with commercial product design, ESG sustainability strategy, and techno-economic validation.
                  </p>
                </div>
                <div className="text-xs font-semibold text-zinc-400 shrink-0">
                  Showing <span className="text-zinc-900 dark:text-white font-bold">{filteredHybrid.length}</span> Faculty Experts
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredHybrid.map(renderMentorCard)}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
