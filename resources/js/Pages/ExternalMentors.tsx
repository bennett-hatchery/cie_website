import React, { useState, useRef, useMemo } from "react";
import { Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Search,
  ExternalLink,
  Briefcase,
  Layers,
  Compass,
  Building2,
  Mail,
  TrendingUp,
  Award,
  ShieldCheck,
  X,
  Sparkles
} from "lucide-react";
import { Linkedin } from "@/Components/BrandIcons";
import externalMentorsData from "../../../public/assets/Mentors/external_mentors.json";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface ExternalMentor {
  id: number;
  name: string;
  role: string;
  organization: string;
  department: string;
  category: "Venture Capital & Angel" | "Corporate & Industry Leadership" | "DeepTech & IP Advisory";
  bio: string;
  expertise: string[];
  image: string;
  email?: string;
  linkedin?: string;
}

export default function ExternalMentorsPage({
  siteContents
}: {
  siteContents?: Record<string, string>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<
    "All" | "Venture Capital & Angel" | "Corporate & Industry Leadership" | "DeepTech & IP Advisory"
  >("All");

  const mentorsList: ExternalMentor[] = (externalMentorsData as ExternalMentor[]) || [];

  const heroBadge =
    siteContents?.["external_mentors.banner.badge"] || "INDUSTRY ADVISORY & VENTURE CAPITAL";
  const heroTitle =
    siteContents?.["external_mentors.banner.title"] || "External Mentors";
  const heroSubtitle =
    siteContents?.["external_mentors.banner.subtitle"] ||
    "Tier-1 venture capital partners, angel syndicate leaders, corporate executives, and intellectual property strategists accelerating Bennett Hatchery ventures into national and global markets.";
  const heroImage =
    siteContents?.["external_mentors.banner.image"] || "/assets/Mentors/mentors-banner.jpg";

  // Grouped Mentors by Category
  const vcMentors = useMemo(
    () => mentorsList.filter((m) => m.category === "Venture Capital & Angel"),
    [mentorsList]
  );
  const corporateMentors = useMemo(
    () => mentorsList.filter((m) => m.category === "Corporate & Industry Leadership"),
    [mentorsList]
  );
  const deepTechMentors = useMemo(
    () => mentorsList.filter((m) => m.category === "DeepTech & IP Advisory"),
    [mentorsList]
  );

  // Search filter helper
  const filterList = (list: ExternalMentor[]) => {
    if (!searchQuery.trim()) return list;
    const q = searchQuery.toLowerCase().trim();
    return list.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q) ||
        m.organization.toLowerCase().includes(q) ||
        m.department.toLowerCase().includes(q) ||
        m.bio.toLowerCase().includes(q) ||
        (Array.isArray(m.expertise) && m.expertise.some((e) => e.toLowerCase().includes(q)))
    );
  };

  const filteredVc = useMemo(() => filterList(vcMentors), [vcMentors, searchQuery]);
  const filteredCorporate = useMemo(() => filterList(corporateMentors), [corporateMentors, searchQuery]);
  const filteredDeepTech = useMemo(() => filterList(deepTechMentors), [deepTechMentors, searchQuery]);

  const totalFilteredCount = filteredVc.length + filteredCorporate.length + filteredDeepTech.length;

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-reveal",
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, stagger: 0.12 }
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
              once: true
            }
          }
        );
      });
    },
    { scope: containerRef, dependencies: [searchQuery, activeTab] }
  );

  const renderMentorCard = (mentor: ExternalMentor) => (
    <div
      key={mentor.id}
      className="group bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden flex flex-col justify-between hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
    >
      <div>
        <div className="relative h-64 overflow-hidden bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-800 dark:to-zinc-900 flex items-center justify-center">
          <img
            src={`https://ui-avatars.com/api/?name=${encodeURIComponent(
              mentor.name
            )}&size=512&background=09090b&color=ffffff&bold=true&font-size=0.33`}
            alt={mentor.name}
            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            onError={(e) => {
              e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                mentor.name
              )}&size=512&background=18181b&color=ffffff&bold=true`;
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent pointer-events-none" />
          <span className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider bg-white/90 dark:bg-zinc-950/90 backdrop-blur-md text-[#C41230] px-2.5 py-1 rounded-full border border-white/20">
            {mentor.category}
          </span>
        </div>

        <div className="p-5">
          <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white leading-tight mb-1">
            {mentor.name}
          </h3>
          <p className="text-xs font-semibold text-[#003087] dark:text-blue-400 mb-0.5">
            {mentor.role}
          </p>
          <p className="text-[11px] font-medium text-zinc-500 dark:text-zinc-400 mb-3 flex items-center gap-1">
            <Building2 size={12} className="shrink-0 text-zinc-400" />
            <span className="truncate">{mentor.organization}</span>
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

      <div className="p-4 bg-zinc-50 dark:bg-zinc-950/60 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between">
        <span className="text-[11px] font-medium text-zinc-500">Industry Mentor</span>
        <div className="flex items-center gap-2">
          {mentor.email && (
            <a
              href={`mailto:${mentor.email}`}
              className="text-zinc-400 hover:text-[#C41230] dark:hover:text-red-400 transition-colors p-1"
              title="Email Mentor"
            >
              <Mail size={15} />
            </a>
          )}
          {mentor.linkedin && (
            <a
              href={mentor.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-400 hover:text-[#0077b5] transition-colors p-1"
              title="LinkedIn Profile"
            >
              <Linkedin size={15} />
            </a>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors selection:bg-[#C41230] selection:text-white"
    >
      <Head title="External Mentors | Bennett Hatchery Foundation" />
      <Navbar />

      <main className="flex-1">
        {/* ========================================================= */}
        {/* 1. HERO HEADER SECTION (SAME DESIGN AS HUM CLUB) */}
        {/* ========================================================= */}
        <section className="relative min-h-[42vh] sm:min-h-[48vh] lg:min-h-[52vh] flex flex-col justify-end overflow-hidden bg-zinc-950 pb-8 sm:pb-14 border-b border-zinc-200 dark:border-zinc-800 w-full max-w-full">
          <div className="absolute top-0 right-0 w-full h-full z-0 overflow-hidden">
            <img
              src={heroImage}
              className="w-full h-full object-cover object-right"
              alt="External Mentors Banner"
            />
            {/* Natural Left-to-Right Dark Overlay matching HUM Club & Internal Opportunities */}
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

            {/* Badge pill */}
            <div className="hero-reveal inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white/90 text-xs font-semibold uppercase tracking-widest backdrop-blur-md mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C41230]" /> {heroBadge}
            </div>

            {/* Title with Bennett Red Accent */}
            <h1 className="hero-reveal text-2xl sm:text-5xl lg:text-[4.2rem] font-serif font-black text-white leading-[1.08] sm:leading-[0.98] tracking-tight max-w-5xl mb-3 sm:mb-5 break-words [overflow-wrap:anywhere]">
              External <br />
              <span className="text-[#C41230] dark:text-red-400">Mentors & Advisors.</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-reveal text-xs sm:text-base lg:text-lg text-white/90 font-light max-w-3xl leading-relaxed">
              {heroSubtitle}
            </p>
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
                placeholder="Search mentors by name, organization, domain..."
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
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${activeTab === "All"
                    ? "bg-[#C41230] text-white shadow-sm"
                    : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                  }`}
              >
                All Mentors ({mentorsList.length})
              </button>
              <button
                onClick={() => setActiveTab("Venture Capital & Angel")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${activeTab === "Venture Capital & Angel"
                    ? "bg-[#C41230] text-white shadow-sm"
                    : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                  }`}
              >
                <TrendingUp size={13} />
                VC & Angels ({vcMentors.length})
              </button>
              <button
                onClick={() => setActiveTab("Corporate & Industry Leadership")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${activeTab === "Corporate & Industry Leadership"
                    ? "bg-[#C41230] text-white shadow-sm"
                    : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                  }`}
              >
                <Briefcase size={13} />
                Corporate ({corporateMentors.length})
              </button>
              <button
                onClick={() => setActiveTab("DeepTech & IP Advisory")}
                className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center gap-1.5 ${activeTab === "DeepTech & IP Advisory"
                    ? "bg-[#C41230] text-white shadow-sm"
                    : "bg-zinc-100 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:bg-zinc-200 dark:hover:bg-zinc-800"
                  }`}
              >
                <Layers size={13} />
                DeepTech & IP ({deepTechMentors.length})
              </button>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 3. THREE SEPARATE MENTOR CATEGORY SECTIONS */}
        {/* ========================================================= */}
        <div className="py-8 sm:py-14 px-6 sm:px-12 lg:px-24 w-full space-y-16 sm:space-y-24">
          {mentorsList.length === 0 ? (
            <div className="text-center py-20 px-6 bg-zinc-50 dark:bg-zinc-900/40 rounded-3xl border border-zinc-200 dark:border-zinc-800 max-w-2xl mx-auto my-8">
              <Compass size={44} className="mx-auto text-zinc-400 dark:text-zinc-500 mb-4 stroke-[1.5]" />
              <h3 className="font-serif font-bold text-xl sm:text-2xl text-zinc-900 dark:text-white">
                No External Mentors Listed Yet
              </h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mt-2 max-w-md mx-auto leading-relaxed">
                Our network of Tier-1 venture capitalists, angel syndicates, corporate leaders, and deeptech advisors is continually onboarded across cohort tracks. Profiles will be published here upon induction.
              </p>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                <a
                  href="mailto:cie@bennett.edu.in"
                  className="px-6 py-2.5 rounded-xl text-xs font-bold bg-[#003087] text-white hover:bg-[#002266] transition-colors inline-flex items-center gap-1.5"
                >
                  Join as an External Mentor
                </a>
              </div>
            </div>
          ) : totalFilteredCount === 0 ? (
            <div className="text-center py-20 bg-zinc-50 dark:bg-zinc-900/40 rounded-3xl border border-zinc-200 dark:border-zinc-800">
              <Sparkles size={36} className="mx-auto text-zinc-400 mb-3 stroke-[1.5]" />
              <p className="text-zinc-500 font-medium text-base mb-2">
                No external mentors found matching &quot;{searchQuery}&quot;.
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
          ) : null}

          {/* SECTION 1: VENTURE CAPITAL & ANGEL MENTORS */}
          {(activeTab === "All" || activeTab === "Venture Capital & Angel") && filteredVc.length > 0 && (
            <section id="vc-mentors" className="section-reveal scroll-mt-36">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800 mb-8">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-serif font-black text-zinc-900 dark:text-white tracking-tight">
                    Venture Capital & Angel Network Mentors
                  </h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-2xl font-light">
                    Institutional VCs, angel syndicates, and investment committee partners evaluating early-stage ventures, cap tables, valuation modeling, and growth capital.
                  </p>
                </div>
                <div className="text-xs font-semibold text-zinc-400 shrink-0">
                  Showing <span className="text-zinc-900 dark:text-white font-bold">{filteredVc.length}</span> Venture Advisors
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredVc.map(renderMentorCard)}
              </div>
            </section>
          )}

          {/* SECTION 2: CORPORATE & INDUSTRY LEADERSHIP */}
          {(activeTab === "All" || activeTab === "Corporate & Industry Leadership") && filteredCorporate.length > 0 && (
            <section id="corporate-mentors" className="section-reveal scroll-mt-36">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800 mb-8">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-serif font-black text-zinc-900 dark:text-white tracking-tight">
                    Corporate & Industry Leadership
                  </h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-2xl font-light">
                    Experienced corporate executives, operators, marketing strategists, and incubation heads guiding market entry, corporate pilots, and executive leadership.
                  </p>
                </div>
                <div className="text-xs font-semibold text-zinc-400 shrink-0">
                  Showing <span className="text-zinc-900 dark:text-white font-bold">{filteredCorporate.length}</span> Industry Leaders
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredCorporate.map(renderMentorCard)}
              </div>
            </section>
          )}

          {/* SECTION 3: DEEPTECH & IP ADVISORY */}
          {(activeTab === "All" || activeTab === "DeepTech & IP Advisory") && filteredDeepTech.length > 0 && (
            <section id="deeptech-mentors" className="section-reveal scroll-mt-36">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-zinc-200 dark:border-zinc-800 mb-8">
                <div>
                  <h2 className="text-3xl sm:text-4xl font-serif font-black text-zinc-900 dark:text-white tracking-tight">
                    DeepTech, Hardware & IP Advisory
                  </h2>
                  <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1 max-w-2xl font-light">
                    Technical architects, legal counsels, and hardware prototyping mentors guiding patent filings, cloud infrastructure scalability, and research translation.
                  </p>
                </div>
                <div className="text-xs font-semibold text-zinc-400 shrink-0">
                  Showing <span className="text-zinc-900 dark:text-white font-bold">{filteredDeepTech.length}</span> Technical Advisors
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredDeepTech.map(renderMentorCard)}
              </div>
            </section>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
