import React, { useRef, useState, useEffect } from "react";
import { ChevronDown, ChevronUp, Search, X, Clock, ArrowRight, Sparkles, GraduationCap, CheckCircle2, BookOpen, Maximize } from "lucide-react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import ImageLightbox from "@/Components/ImageLightbox";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface CourseItem {
  id: string;
  code: string;
  number: string;
  title: string;
  category: "Undergraduate" | "Postgraduate" | "Executive" | "Doctoral";
  levelBadge: string;
  duration: string;
  tagline: string;
  desc1: string;
  desc2: string;
  highlights: string[];
  highlightsLabel?: string;
  career: string[];
  careerLabel?: string;
  image: string;
  accentColor: string;
}

const courses: CourseItem[] = [
  {
    id: "ug-ent",
    code: "B.ENT",
    number: "01",
    title: "Bachelor's in Entrepreneurship & Innovation",
    category: "Undergraduate",
    levelBadge: "Bachelor's Degree",
    duration: "3 Years | Full-Time",
    tagline: "Master the Foundations of Venture Building & Innovation",
    desc1: "An immersive undergraduate degree designed to cultivate an entrepreneurial mindset, business fundamentals, rapid prototyping, and technology innovation from the ground up.",
    desc2: "Integrated directly with Bennett University's incubator and venture creation ecosystem, the programme provides seed grant access, studio prototyping, intellectual property support, and dedicated investor networks alongside university coursework.",
    highlights: ["Idea Validation & Customer Discovery", "Rapid Prototyping & MVP Development", "Venture Finance & Angel Investment", "Go-to-Market Strategy", "Startup Legal & Compliance", "Venture Pitching to Angels & VCs"],
    career: ["Startup Founder / Co-founder", "Venture Architect", "Innovation Lead", "Product Manager", "Early-Stage Operator"],
    image: "/assets/School/SoIE/Academic Programmes/IMG_9937.JPG",
    accentColor: "#003087"
  },
  {
    id: "pg-ent",
    code: "M.ENT",
    number: "02",
    title: "Master's in Entrepreneurship & Innovation",
    category: "Postgraduate",
    levelBadge: "Master's Degree",
    duration: "2 Years | Full-Time",
    tagline: "Transform Ideas into Scalable, High-Growth Enterprises",
    desc1: "The Master's in Entrepreneurship & Innovation is an experiential programme for ambitious founders, next-generation business leaders, and corporate innovators looking to master venture building, scaling, and venture capital.",
    desc2: "The curriculum blends venture finance, lean startup methodologies, AI for entrepreneurs, and hands-on venture incubation with mentorship from top founders and venture capitalists.",
    highlights: ["Lean Startup Methodology", "Venture Finance & Fundraising", "Innovation Strategy", "Growth Marketing", "AI for Entrepreneurs", "Product & Venture Scaling", "Business Analytics", "Startup Law & Governance"],
    career: ["Startup Founder", "Innovation Manager", "Venture Capital Analyst", "Product Leader", "Innovation Consultant", "Corporate Entrepreneur"],
    image: "/assets/School/SoIE/Academic Programmes/IMG_1745.jpg",
    accentColor: "#C41230"
  },
  {
    id: "pg-soc",
    code: "M.SOC",
    number: "03",
    title: "Master's in Social Entrepreneurship",
    category: "Postgraduate",
    levelBadge: "Master's Degree",
    duration: "2 Years | Full-Time",
    tagline: "Build Ventures That Create Lasting Social Impact",
    desc1: "The Master's in Social Entrepreneurship prepares changemakers to solve complex social and environmental challenges through sustainable business models. Students learn how to create ventures that generate measurable social impact while remaining financially sustainable.",
    desc2: "Provides immersion in grassroots ecosystems, impact evaluation methodologies, and global grant/impact investment channels.",
    highlights: ["Social Innovation", "Impact Investing", "Sustainable Development", "Inclusive Business Models", "Rural & Community Entrepreneurship", "ESG & Sustainability", "Public Policy", "Impact Measurement"],
    career: ["Social Entrepreneur", "CSR Leader", "NGO Leadership", "Impact Investment Analyst", "Development Consultant", "Sustainability Professional"],
    image: "/assets/School/SoIE/Academic Programmes/IMG_9961.JPG",
    accentColor: "#003087"
  },
  {
    id: "pgd-ent",
    code: "PGD.ENT",
    number: "04",
    title: "PG Diploma in Entrepreneurship & Innovation",
    category: "Postgraduate",
    levelBadge: "Postgraduate Diploma",
    duration: "1 Year",
    tagline: "Accelerate Your Entrepreneurial Journey",
    desc1: "The PG Diploma in Entrepreneurship & Innovation is an intensive, practice-oriented programme for aspiring entrepreneurs, working professionals, and family business successors looking to build entrepreneurial capabilities in a short duration.",
    desc2: "The programme focuses on transforming ideas into viable ventures through mentorship, business validation, and real-world application.",
    highlights: ["Business Idea Validation", "Customer Discovery", "Startup Finance", "Business Model Development", "Product & Market Fit", "Investor Readiness"],
    career: ["Aspiring Entrepreneurs", "Startup Founders", "Working Professionals", "Family Business Successors", "Corporate Innovators"],
    careerLabel: "Ideal For",
    image: "/assets/School/SoIE/Academic Programmes/9Z5A9923.JPG",
    accentColor: "#C41230"
  },
  {
    id: "exec-cifp",
    code: "CIFP",
    number: "05",
    title: "Corporate Innovation Fellows Programme",
    category: "Executive",
    levelBadge: "Executive Fellowship",
    duration: "1 Year",
    tagline: "Lead Innovation from Within",
    desc1: "The Corporate Innovation Fellows Programme develops professionals capable of driving innovation, digital transformation, and entrepreneurial thinking within established organizations. The programme blends strategic management with innovation practices to help participants build new products, businesses, and growth opportunities.",
    desc2: "Tailored for senior executives, intrapreneurs, and corporate strategy leaders seeking actionable tools to foster internal innovation.",
    highlights: ["Corporate Entrepreneurship", "Innovation Strategy", "Design Thinking", "Digital Transformation", "AI & Emerging Technologies", "New Venture Creation", "Innovation Leadership"],
    career: ["Mid-Career Professionals", "Corporate Leaders", "Innovation Teams", "Business Managers", "Family Business Leaders"],
    careerLabel: "Target Audience",
    image: "/assets/School/SoIE/Academic Programmes/9Z5A6719.JPG",
    accentColor: "#003087"
  },
  {
    id: "doc-phd-ent",
    code: "PHD.ENT",
    number: "06",
    title: "Applied PhD in Entrepreneurship & Innovation",
    category: "Doctoral",
    levelBadge: "Doctoral Degree",
    duration: "3-5 Years | Full-Time",
    tagline: "Advancing Applied Research in Entrepreneurship & Innovation",
    desc1: "The Applied PhD in Entrepreneurship & Innovation offers rigorous academic training and practical research for scholars interested in advancing knowledge in entrepreneurship, innovation ecosystems, venture finance, and technology commercialization.",
    desc2: "Scholars work closely with faculty mentors, incubation centers, and industry leaders to produce high-impact publications, patents, and policy frameworks.",
    highlights: ["Advanced Research Methodologies", "Innovation Ecosystem Studies", "Venture Capital & Entrepreneurial Finance", "Social & Inclusive Entrepreneurship", "Technology Commercialization", "Academic Publishing & Teaching"],
    career: ["Academia & Faculty", "Policy & Government", "International Development Organizations", "NGOs & CSR", "Research Institutions", "Social Enterprise Leadership"],
    image: "/assets/School/SoIE/Academic Programmes/BCP_5965.jpg",
    accentColor: "#C41230"
  },
  {
    id: "doc-phd-soc",
    code: "PHD.SOC",
    number: "07",
    title: "Applied PhD in Social Entrepreneurship",
    category: "Doctoral",
    levelBadge: "Doctoral Degree",
    duration: "3-5 Years | Full-Time",
    tagline: "Researching Scalable Solutions for Social & Economic Impact",
    desc1: "The Applied PhD in Social Entrepreneurship is dedicated to advanced scholarly and policy research exploring sustainable social ventures, inclusive business models, impact investment frameworks, and rural development.",
    desc2: "Scholars investigate systemic socioeconomic interventions and partner with leading development agencies, NGOs, and global impact funds.",
    highlights: ["Advanced Social Impact Methodologies", "Impact Investing & ESG Frameworks", "Inclusive Business Ecosystems", "Public Policy & Social Innovation", "Field-Based Empirical Research", "Academic Publishing & Teaching"],
    career: ["Academic Professor / Researcher", "Social Impact Policy Advisor", "Think Tank Leader", "International Development Director", "ESG & CSR Strategist"],
    image: "/assets/School/SoIE/Academic Programmes/IMG_9919.JPG",
    accentColor: "#003087"
  }
];

const categoryTabs = [
  { key: "All", label: "All Programmes (7)" },
  { key: "Undergraduate", label: "Undergraduate" },
  { key: "Postgraduate", label: "Master's & PG" },
  { key: "Executive", label: "Executive" },
  { key: "Doctoral", label: "Doctoral / PhD" },
];

const whyChooseUs = [
  {
    title: "Venture-Led Incubation",
    desc: "Practice-driven learning fully integrated with the Bennett Hatchery Foundation and dedicated Venture Studios."
  },
  {
    title: "Expert Mentorship",
    desc: "Learn directly from successful founders and investors while tackling live industry challenges and projects."
  },
  {
    title: "Global Exposure",
    desc: "A future-ready, interdisciplinary curriculum enriched with exclusive national and international immersion programs."
  },
  {
    title: "Impact-Driven Innovation",
    desc: "A powerful focus on technology commercialization, scalable business models, and creating meaningful societal impact."
  }
];

export default function SiePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const programmeSectionRef = useRef<HTMLDivElement>(null);

  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [expandedCourse, setExpandedCourse] = useState<number | null>(null);
  const [expandedDetails, setExpandedDetails] = useState<{ [key: string]: boolean }>({});
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useGSAP(
    () => {
      // Immediate reliable hero animations
      gsap.fromTo(
        ".sie-hero-fade",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power2.out",
        }
      );

      // Section scroll triggers
      gsap.utils.toArray<HTMLElement>(".sie-fade").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none none",
              once: true,
            }
          }
        );
      });
    },
    { scope: containerRef }
  );

  // Keep ScrollTrigger measurements synchronized when accordion expands/contracts
  useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 400);
    return () => clearTimeout(timer);
  }, [expandedCourse, expandedDetails, activeCategory, searchQuery]);

  const filteredCourses = courses.filter((course) => {
    const matchesCategory = activeCategory === "All" || course.category === activeCategory;
    if (!matchesCategory) return false;

    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase().trim();
    return (
      course.title.toLowerCase().includes(q) ||
      course.tagline.toLowerCase().includes(q) ||
      course.duration.toLowerCase().includes(q) ||
      course.desc1.toLowerCase().includes(q) ||
      course.levelBadge.toLowerCase().includes(q) ||
      course.highlights.some((h) => h.toLowerCase().includes(q)) ||
      course.career.some((c) => c.toLowerCase().includes(q))
    );
  });

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 transition-colors selection:bg-[#C41230] selection:text-white">
      <Navbar />

      <main className="flex-1">

        {/* HERO */}
        <section className="relative min-h-[50vh] sm:min-h-[70vh] flex flex-col justify-end overflow-hidden bg-zinc-950 pb-10 sm:pb-24 border-b border-zinc-200 dark:border-zinc-800 w-full max-w-full">
          <div className="absolute top-0 right-0 w-full h-full z-0 overflow-hidden">
             <img src="/Banners/sie.png" className="w-full h-full object-cover object-right" alt="School of Inclusive Entrepreneurship Banner" />
             {/* Natural Left-to-Center Dark Overlay */}
             <div 
               className="absolute inset-0 pointer-events-none" 
               style={{
                 background: "linear-gradient(90deg, rgba(9, 9, 11, 0.98) 0%, rgba(9, 9, 11, 0.92) 20%, rgba(9, 9, 11, 0.75) 38%, rgba(9, 9, 11, 0.35) 54%, rgba(9, 9, 11, 0.08) 68%, rgba(9, 9, 11, 0) 78%)"
               }} 
             />
             <div 
               className="absolute inset-0 pointer-events-none md:hidden bg-gradient-to-t from-zinc-950 via-zinc-950/70 to-transparent" 
             />
          </div>
          <div className="relative z-30 w-full max-w-full px-4 sm:px-12 lg:px-24 flex flex-col items-start text-left mt-20 sm:mt-40">
             <div className="w-12 sm:w-20 h-1 sm:h-1.5 bg-[#C41230] mb-4 sm:mb-8 sie-hero-fade" />
             <h1 className="sie-hero-fade text-2xl sm:text-5xl lg:text-[5.2rem] font-serif font-black text-white leading-[1.12] sm:leading-[0.95] tracking-tight max-w-4xl mb-4 sm:mb-8 break-words [overflow-wrap:anywhere]">
               School of Inclusive <span className="text-[#C41230] dark:text-red-400">Entrepreneurship.</span>
             </h1>
             <p className="sie-hero-fade text-xs sm:text-xl lg:text-2xl text-white/90 font-light max-w-2xl leading-relaxed">
               Fostering entrepreneurial thinking, innovation, venture creation, and impactful research across comprehensive academic pathways.
             </p>
          </div>
        </section>

        {/* ABOUT SOIE */}
        <section className="py-10 sm:py-12 lg:py-14 px-4 sm:px-12 lg:px-24 w-full max-w-full bg-white dark:bg-zinc-950 relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800">
          {/* Subtle architectural background corner accents */}
          <div className="absolute top-0 right-0 w-48 h-48 border-t-2 border-r-2 border-[#C41230]/20 pointer-events-none hidden md:block" />
          <div className="absolute bottom-0 left-0 w-48 h-48 border-b-2 border-l-2 border-[#003087]/20 dark:border-blue-500/20 pointer-events-none hidden md:block" />

          <div className="w-full flex flex-col lg:flex-row gap-12 lg:gap-20 items-center relative z-10">
            {/* Left Column: Vision & Narrative with Red Accent Framing */}
            <div className="lg:w-1/2 flex flex-col sie-fade">
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-8 h-1 bg-[#C41230]" />
                <span className="text-xs uppercase font-mono font-bold tracking-widest text-[#003087] dark:text-blue-400">
                  Institutional Vision
                </span>
              </div>

              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-serif font-black text-zinc-900 dark:text-white leading-[1.1] mb-5 sm:mb-6">
                A pioneering <span className="text-[#003087] dark:text-blue-400 italic">ecosystem</span> for changemakers.
              </h2>

              <div className="w-full flex items-center mb-5 sm:mb-6">
                <div className="w-16 h-[2px] bg-[#C41230]" />
                <div className="flex-1 h-[1px] bg-zinc-200 dark:bg-zinc-800" />
              </div>

              <div className="p-4 sm:p-5 bg-zinc-50/80 dark:bg-zinc-900/50 border-l-4 border-[#C41230] mb-5 sm:mb-6">
                <p className="text-sm sm:text-base font-serif italic text-zinc-800 dark:text-zinc-200 leading-relaxed">
                  "Positioning Bennett University as a national benchmark in entrepreneurship education, venture creation, and applied innovation."
                </p>
              </div>

              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-light leading-relaxed mb-4">
                Entrepreneurship education is rapidly evolving beyond traditional classroom learning into dynamic venture-building ecosystems integrated within universities. Leading global institutions have demonstrated that entrepreneurship can serve multiple roles—as an academic discipline, a platform for venture creation, a thriving research domain, and a driver of institutional innovation.
              </p>

              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-light leading-relaxed mb-6 sm:mb-8">
                The School creates an ecosystem where students, faculty, researchers, startups, industry partners, and policymakers collaborate to transform ideas into sustainable ventures with meaningful social and economic impact.
              </p>

              {/* Authentic Editorial Impact Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 pt-5 sm:pt-6 border-t border-zinc-200 dark:border-zinc-800">
                <div>
                  <div className="text-2xl sm:text-4xl font-serif font-black text-[#C41230] tracking-tight">
                    7+
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                    Undergraduate, Master's, Executive, and Doctoral degree pathways.
                  </p>
                </div>
                <div>
                  <div className="text-2xl sm:text-4xl font-serif font-black text-[#003087] dark:text-blue-400 tracking-tight">
                    100%
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed">
                    Practice-driven learning integrated with Bennett Hatchery Foundation.
                  </p>
                </div>
              </div>
            </div>
            
            {/* Right Column: Framed Image with Distinct Red Framing & Centered Layout on Mobile */}
            <div className="lg:w-1/2 relative sie-fade mt-6 lg:mt-0 w-full max-w-lg lg:max-w-none mx-auto lg:mx-0">
              {/* Bold Red Architectural Framing Box */}
              <div className="absolute -top-3 -right-3 -bottom-3 -left-3 border-2 border-[#C41230] z-0 pointer-events-none" />
              <div className="absolute -top-5 -right-5 w-16 sm:w-24 h-16 sm:h-24 border-t-4 border-r-4 border-[#003087] dark:border-blue-500 z-0 pointer-events-none hidden sm:block" />
              
              <div className="relative z-10 flex flex-col items-center lg:items-start">
                <div 
                  onClick={() => setSelectedImage("/assets/School/SoIE/img1.png")}
                  className="w-full border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden shadow-xl relative cursor-pointer group/enlarge"
                >
                  <img
                    src="/assets/School/SoIE/img1.png"
                    alt="About SoIE Ecosystem"
                    className="w-full h-auto aspect-[4/3] object-cover group-hover/enlarge:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/enlarge:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                    <span className="bg-[#C41230] text-white text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1.5 rounded shadow-lg transform -translate-y-1 group-hover/enlarge:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                      <Maximize size={12} />
                      Click to enlarge
                    </span>
                  </div>
                </div>

                {/* Floating Quote Card: Centered on mobile with clean width & margins, offset anchored on desktop */}
                <div className="relative z-20 w-full max-w-md lg:w-auto lg:max-w-md lg:absolute mt-4 sm:mt-5 lg:mt-0 lg:-bottom-10 lg:-left-12 bg-[#003087] p-6 sm:p-8 shadow-2xl border-t-4 border-[#C41230] text-center lg:text-left mx-auto lg:mx-0">
                  <div className="w-10 h-1 bg-[#C41230] mb-4 mx-auto lg:mx-0"></div>
                  <p className="text-white font-serif text-sm sm:text-base lg:text-lg font-medium leading-snug">
                    "Inspired by global best practices, Bennett University envisions establishing SoIE as a pioneering interdisciplinary school."
                  </p>
                  <div className="mt-3 text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-blue-200">
                    Bennett University • SoIE
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ACADEMIC PROGRAMMES - FULL SCREEN WIDTH WITH PROGRESSIVE OVERVIEW & VIEW-MORE */}
        <section
          ref={programmeSectionRef}
          id="academic-programmes"
          className="py-10 sm:py-12 lg:py-14 px-4 sm:px-12 lg:px-24 w-full bg-zinc-50/70 dark:bg-zinc-900/30 relative overflow-hidden border-y border-zinc-200 dark:border-zinc-800 transition-colors"
        >
          <div className="w-full relative z-10">
            {/* Header */}
            <div className="sie-fade mb-8 sm:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-1 bg-[#C41230]" />
                  <span className="text-xs uppercase font-mono font-bold tracking-widest text-[#003087] dark:text-blue-400">
                    Curriculum & Pathways
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-zinc-900 dark:text-white tracking-tight">
                  Academic Programmes
                </h2>
              </div>
              <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-lg font-light leading-relaxed">
                Explore our degree tracks, executive fellowships, and applied research programs designed to cultivate world-class entrepreneurs.
              </p>
            </div>

            {/* Filter & Search Bar Toolbar */}
            <div className="sie-fade flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-8 pb-6 border-b border-zinc-200 dark:border-zinc-800">
              {/* Category Filter Pills (Straight edges, horizontal scroll on mobile) */}
              <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1 -mx-4 px-4 sm:mx-0 sm:px-0">
                {categoryTabs.map((tab) => {
                  const isActive = activeCategory === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => {
                        setActiveCategory(tab.key);
                        setExpandedCourse(null);
                      }}
                      className={`shrink-0 px-3.5 py-2 text-xs font-mono font-bold uppercase tracking-wider transition-all duration-200 border cursor-pointer ${
                        isActive
                          ? "bg-[#003087] text-white border-[#003087] shadow-sm dark:bg-blue-700 dark:border-blue-600"
                          : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 hover:text-zinc-900 dark:hover:text-white"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Search Bar */}
              <div className="relative w-full lg:w-96 shrink-0">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                  <Search size={16} />
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setExpandedCourse(null);
                  }}
                  placeholder="Search programmes, keywords..."
                  className="w-full pl-10 pr-9 py-2 text-xs sm:text-sm bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white placeholder-zinc-400 focus:outline-none focus:border-[#003087] dark:focus:border-blue-500 transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>
            </div>

            {/* Search results status if filtering */}
            {(searchQuery.trim() !== "" || activeCategory !== "All") && (
              <div className="flex items-center justify-between text-xs font-mono text-zinc-500 dark:text-zinc-400 mb-4 px-1">
                <span>
                  Showing {filteredCourses.length} of {courses.length} programmes
                  {searchQuery.trim() && <span> matching "<strong>{searchQuery}</strong>"</span>}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("All");
                  }}
                  className="text-[#C41230] hover:underline font-semibold cursor-pointer"
                >
                  Clear filters
                </button>
              </div>
            )}

            {/* ACCORDION DROPDOWN LIST */}
            {filteredCourses.length > 0 ? (
              <div className="flex flex-col border-t border-zinc-200 dark:border-zinc-800 w-full">
                {filteredCourses.map((course, idx) => {
                  const isActive = expandedCourse === idx;
                  const isFullOpen = Boolean(expandedDetails[course.id]);

                  return (
                    <div
                      key={course.id}
                      className={`border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-300 ${
                        isActive ? "bg-white/80 dark:bg-zinc-900/60" : "hover:bg-zinc-100/50 dark:hover:bg-zinc-900/20"
                      }`}
                    >
                      {/* Accordion Row Header Button */}
                      <button
                        type="button"
                        className="w-full py-5 sm:py-6 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left cursor-pointer group px-2 sm:px-4"
                        onClick={() => {
                          setExpandedCourse(isActive ? null : idx);
                        }}
                      >
                        <div className="flex items-start sm:items-center gap-4 sm:gap-8 lg:w-3/5">
                          <span
                            className={`text-2xl sm:text-3xl font-serif font-black transition-colors duration-300 shrink-0 ${
                              isActive
                                ? "text-[#C41230]"
                                : "text-zinc-300 dark:text-zinc-700 group-hover:text-[#C41230]"
                            }`}
                          >
                            {course.number}
                          </span>

                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700">
                                {course.levelBadge}
                              </span>
                            </div>
                            <h3
                              className={`text-lg sm:text-2xl font-serif font-bold transition-colors duration-300 ${
                                isActive
                                  ? "text-[#003087] dark:text-blue-400"
                                  : "text-zinc-900 dark:text-white group-hover:text-[#003087] dark:group-hover:text-blue-400"
                              }`}
                            >
                              {course.title}
                            </h3>
                          </div>
                        </div>

                        <div className="flex items-center justify-between md:justify-end gap-4 sm:gap-6 pl-10 md:pl-0">
                          <div className="flex items-center gap-1.5 text-xs font-mono font-semibold tracking-wider text-zinc-500 dark:text-zinc-400 uppercase">
                            <Clock size={13} className="text-[#C41230] shrink-0" />
                            <span>{course.duration}</span>
                          </div>

                          <div
                            className={`w-9 h-9 flex items-center justify-center border transition-all duration-300 ${
                              isActive
                                ? "rotate-180 bg-[#C41230] border-[#C41230] text-white"
                                : "border-zinc-200 dark:border-zinc-700 text-zinc-500 dark:text-zinc-400 group-hover:border-[#003087] group-hover:text-[#003087] dark:group-hover:text-blue-400 bg-white dark:bg-zinc-900"
                            }`}
                          >
                            <ChevronDown size={18} />
                          </div>
                        </div>
                      </button>

                      {/* Accordion Expandable Content (Tier 1: Overview) */}
                      <div
                        className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isActive
                            ? "grid-rows-[1fr] opacity-100 pb-8 sm:pb-12 px-2 sm:px-4"
                            : "grid-rows-[0fr] opacity-0 pb-0 px-2 sm:px-4 pointer-events-none"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-col gap-6">
                            {/* STAGE 1: OVERVIEW SECTION */}
                            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-zinc-50 dark:bg-zinc-950 p-5 sm:p-7 border border-zinc-200 dark:border-zinc-800">
                              <div className="lg:w-3/4 space-y-2.5">
                                <h4 className="text-base sm:text-xl font-serif font-bold italic text-[#C41230]">
                                  "{course.tagline}"
                                </h4>
                                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 font-light leading-relaxed">
                                  {course.desc1}
                                </p>
                                <div className="flex flex-wrap gap-2 pt-2">
                                  {course.highlights.slice(0, 3).map((h, i) => (
                                    <span
                                      key={i}
                                      className="text-[11px] px-2.5 py-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium"
                                    >
                                      • {h}
                                    </span>
                                  ))}
                                  {course.highlights.length > 3 && (
                                    <span className="text-[11px] px-2.5 py-1 bg-[#003087]/10 dark:bg-blue-950/40 text-[#003087] dark:text-blue-400 font-medium">
                                      +{course.highlights.length - 3} more modules
                                    </span>
                                  )}
                                </div>
                              </div>

                              <div className="lg:w-1/4 flex flex-col sm:flex-row lg:flex-col items-start lg:items-end justify-between gap-4 shrink-0">
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setExpandedDetails((prev) => ({
                                      ...prev,
                                      [course.id]: !prev[course.id],
                                    }));
                                  }}
                                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#003087] hover:bg-[#C41230] dark:bg-blue-700 dark:hover:bg-[#C41230] text-white text-xs font-mono font-bold uppercase tracking-wider transition-all duration-300 shadow-sm cursor-pointer"
                                >
                                  <span>{isFullOpen ? "Show Less" : "View Full Details"}</span>
                                  {isFullOpen ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                                </button>
                              </div>
                            </div>

                            {/* STAGE 2: FULL CONTENT DETAILS (Smooth Dropdown via CSS Grid Transition) */}
                            <div
                              className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                                isFullOpen
                                  ? "grid-rows-[1fr] opacity-100 mt-2"
                                  : "grid-rows-[0fr] opacity-0 mt-0 pointer-events-none"
                              }`}
                            >
                              <div className="overflow-hidden">
                                <div className="pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-col lg:flex-row gap-8 lg:gap-14">
                                  {/* Left Column: Image with crisp straight borders */}
                                  <div className="lg:w-5/12 shrink-0">
                                    <div 
                                      onClick={() => setSelectedImage(course.image)}
                                      className="relative border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-md cursor-pointer group/enlarge"
                                    >
                                      <img
                                        src={course.image}
                                        alt={course.title}
                                        className="w-full aspect-[4/3] object-cover group-hover/enlarge:scale-105 transition-transform duration-500"
                                        loading="lazy"
                                      />
                                      <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/enlarge:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none z-10">
                                        <span className="bg-[#C41230] text-white text-[10px] font-mono font-bold tracking-widest uppercase px-3 py-1.5 rounded shadow-lg transform -translate-y-1 group-hover/enlarge:translate-y-0 transition-transform duration-300 flex items-center gap-1.5">
                                          <Maximize size={12} />
                                          Click to enlarge
                                        </span>
                                      </div>
                                      <div className="absolute bottom-0 inset-x-0 p-3 bg-gradient-to-t from-black/90 to-transparent text-white text-xs font-mono z-10 pointer-events-none">
                                        Bennett University • SoIE
                                      </div>
                                    </div>
                                  </div>

                                  {/* Right Column: In-depth Descriptions, Highlights & Career */}
                                  <div className="lg:w-7/12 flex flex-col">
                                    {course.desc2 && (
                                      <div className="text-sm sm:text-base text-zinc-600 dark:text-zinc-300 font-light leading-relaxed mb-6">
                                        <p>{course.desc2}</p>
                                      </div>
                                    )}

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 border-t border-zinc-200 dark:border-zinc-800 pt-6 mt-auto">
                                      <div>
                                        <h5 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                                          <span className="w-2 h-2 bg-[#C41230]" />
                                          {course.highlightsLabel || "Programme Highlights"}
                                        </h5>
                                        <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                                          {course.highlights.map((item, i) => (
                                            <li key={i} className="flex items-start gap-2.5">
                                              <div className="w-1.5 h-1.5 bg-[#C41230] mt-1.5 shrink-0" />
                                              <span>{item}</span>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>

                                      <div>
                                        <h5 className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-zinc-900 dark:text-white mb-4 flex items-center gap-2">
                                          <span className="w-2 h-2 bg-[#003087] dark:bg-blue-400" />
                                          {course.careerLabel || "Career Pathways"}
                                        </h5>
                                        <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                                          {course.career.map((item, i) => (
                                            <li key={i} className="flex items-start gap-2.5">
                                              <div className="w-1.5 h-1.5 bg-[#003087] dark:bg-blue-400 mt-1.5 shrink-0" />
                                              <span>{item}</span>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="p-10 text-center border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 my-4 w-full">
                <p className="text-lg font-serif font-bold text-zinc-900 dark:text-white mb-2">
                  No programmes found
                </p>
                <p className="text-sm text-zinc-500 mb-4">
                  No courses matched your search "{searchQuery}" under {activeCategory}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setActiveCategory("All");
                  }}
                  className="px-4 py-2 bg-[#003087] text-white text-xs font-mono font-bold uppercase tracking-wider cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section className="py-10 sm:py-12 lg:py-14 px-4 sm:px-12 lg:px-24 w-full bg-[#fafafa] dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800">
          <div className="w-full flex flex-col lg:flex-row gap-16 lg:gap-24">
            <div className="lg:w-1/3 sie-fade">
              <h2 className="text-5xl sm:text-7xl font-serif font-black text-zinc-900 dark:text-white leading-tight mb-8 lg:sticky lg:top-32">
                Why <br/><span className="text-[#C41230]">SoIE?</span>
              </h2>
            </div>
            
            <div className="lg:w-2/3 flex flex-col gap-10 sm:gap-16 lg:pt-8">
              {whyChooseUs.map((item, idx) => (
                <div key={idx} className={`sie-fade group flex flex-col sm:flex-row gap-6 sm:gap-12 ${idx % 2 !== 0 ? 'sm:-ml-12 lg:-ml-24' : ''}`}>
                  <div className="text-5xl sm:text-7xl font-serif font-black text-transparent [-webkit-text-stroke:1.5px_#003087] opacity-20 group-hover:opacity-100 transition-opacity duration-500 shrink-0 mt-1">
                    0{idx + 1}
                  </div>
                  <div className="flex flex-col pt-2">
                    <h4 className="text-2xl sm:text-4xl font-serif font-bold text-zinc-900 dark:text-white mb-4 group-hover:text-[#003087] transition-colors duration-300">
                      {item.title}
                    </h4>
                    <p className="text-lg sm:text-xl text-zinc-600 dark:text-zinc-400 font-light leading-relaxed max-w-lg">
                      {item.desc}
                    </p>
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

