import React, { useRef, useState, useEffect } from "react";
import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  Quote, 
  Mail, 
  ChevronLeft, 
  ChevronRight, 
  Pause, 
  Play 
} from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const milestones = [
  {
    tag: "Ventures",
    title: "21+ Years Serial Entrepreneur",
    subtitle: "5 Global Ventures across 70+ Countries",
    desc: "Founder of Brandgain (Asia’s first Sales & Marketing BPO) and Skillizen (world’s first Critical Life Skills curriculum)."
  },
  {
    tag: "Pedigree",
    title: "Harvard & Purdue Pedigree",
    subtitle: "ALM (General Management) & Doctoral Scholar",
    desc: "Master’s from Harvard University, PGDM from SPJIMR Mumbai, BE from Bangalore University, and doctoral researcher at Purdue."
  },
  {
    tag: "Corporate",
    title: "Global Enterprise Leadership",
    subtitle: "FedEx, Godrej-GE & Jasubhai Media",
    desc: "Led strategy, sales, and global technology divisions across multinational enterprises before transitioning to incubation."
  },
  {
    tag: "Ecosystem",
    title: "Ecosystem Builder at Scale",
    subtitle: "University Incubation Architect",
    desc: "Architected university venture pipelines, seed disbursement funds, and cross-border innovation corridors."
  }
];

export default function DirectorMessagePage({ siteContents }: { siteContents?: Record<string, string> }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const [leftColHeight, setLeftColHeight] = useState<number | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [showAllMilestones, setShowAllMilestones] = useState(false);
  const touchStartX = useRef<number | null>(null);

  // Sync right card height with left section height on desktop
  useEffect(() => {
    const updateHeight = () => {
      if (typeof window !== "undefined" && window.innerWidth >= 1024 && leftColRef.current) {
        setLeftColHeight(leftColRef.current.offsetHeight);
      } else {
        setLeftColHeight(null);
      }
    };

    updateHeight();
    const ro = new ResizeObserver(updateHeight);
    if (leftColRef.current) ro.observe(leftColRef.current);
    window.addEventListener("resize", updateHeight);

    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, [showAllMilestones]);

  // Auto-play timer for milestones carousel (4.5s)
  useEffect(() => {
    if (isHovered || showAllMilestones) return;
    const timer = setInterval(() => {
      setActiveMilestone((prev) => (prev + 1) % milestones.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isHovered, showAllMilestones]);

  const nextMilestone = () => {
    setActiveMilestone((prev) => (prev + 1) % milestones.length);
  };

  const prevMilestone = () => {
    setActiveMilestone((prev) => (prev - 1 + milestones.length) % milestones.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 45) {
      nextMilestone();
    } else if (diff < -45) {
      prevMilestone();
    }
    touchStartX.current = null;
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("sidharth.tripathy@bennett.edu.in");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  useGSAP(
    () => {
      // Hero entrances
      gsap.fromTo(
        ".dm-hero-fade",
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power2.out",
        }
      );

      // Generic fade-ins
      gsap.utils.toArray<HTMLElement>(".dm-fade").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 20 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            }
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors selection:bg-[#C41230] selection:text-white font-sans">
      <Head title="Director's Message | Bennett University & Hatchery Foundation - CIE" />
      <Navbar />

      <main className="flex-1">

        {/* 1. HERO BANNER - CINEMATIC CONSISTENT WITH FLAGSHIP PAGES */}
        <section className="relative min-h-[46vh] sm:min-h-[52vh] lg:min-h-[58vh] flex flex-col justify-end pb-8 sm:pb-12 lg:pb-16 overflow-hidden bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 w-full max-w-full">
          <div className="absolute inset-0 z-0">
            <img
              src="/Banners/Governance.png"
              className="w-full h-full object-cover object-[75%_center] sm:object-right blur-[1.5px] sm:blur-[2px] scale-[1.02]"
              alt="Bennett Hatchery Strategic Vision"
            />
            {/* Desktop Left-to-Right Heavy Cinematic Gradient */}
            <div
              className="absolute inset-0 pointer-events-none hidden md:block"
              style={{
                background:
                  "linear-gradient(90deg, #09090b 0%, #09090b 28%, rgba(9, 9, 11, 0.95) 42%, rgba(9, 9, 11, 0.76) 56%, rgba(9, 9, 11, 0.38) 72%, rgba(9, 11, 11, 0.1) 88%, rgba(9, 9, 11, 0) 100%)",
              }}
            />
            {/* Mobile Full-Screen Gradient */}
            <div
              className="absolute inset-0 pointer-events-none md:hidden"
              style={{
                background:
                  "linear-gradient(180deg, rgba(9, 9, 11, 0.55) 0%, rgba(9, 9, 11, 0.78) 40%, rgba(9, 9, 11, 0.96) 82%, #09090b 100%)",
              }}
            />
            {/* Subtle base vignette */}
            <div className="absolute inset-0 bg-black/30 pointer-events-none" />
          </div>

          <div className="relative z-30 w-full max-w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 flex flex-col items-start mt-16 sm:mt-24 lg:mt-28">
            <div className="w-10 sm:w-14 h-1 bg-[#C41230] mb-3 sm:mb-4 dm-hero-fade" />
            <div className="inline-flex items-center px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-3.5 sm:mb-4 dm-hero-fade">
              <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-widest uppercase text-white">
                Bennett University • Executive Direction
              </span>
            </div>
            <h1 className="dm-hero-fade text-2xl sm:text-5xl lg:text-6xl xl:text-[4.75rem] font-serif font-black text-white leading-[1.1] sm:leading-[1.02] tracking-tight mb-3 sm:mb-4 max-w-5xl break-words">
              Director's <br className="hidden sm:inline" />
              <span className="text-[#C41230] dark:text-red-400">Message & Vision.</span>
            </h1>
            <p className="dm-hero-fade text-xs sm:text-base lg:text-lg text-white/85 font-light max-w-2xl leading-relaxed">
              Strategic guidance, venture building conviction, and institutional commitment from Prof. Sidharth Shankar Tripathy to build India’s most prolific campus launchpad.
            </p>
          </div>
        </section>

        {/* 2. THE DIRECTOR'S ADDRESS & DOSSIER - BALANCED CLEAN GRID */}
        <section className="py-10 sm:py-12 lg:py-16 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 w-full max-w-full bg-slate-50 dark:bg-zinc-950 transition-colors">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-start w-full">
            
            {/* Left Column (5 Cols): Director Profile Card & Badges */}
            <div ref={leftColRef} className="lg:col-span-5 flex flex-col space-y-5">
              
              {/* Profile Card */}
              <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 p-5 sm:p-7 shadow-sm relative overflow-hidden group">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-[#C41230] via-[#003087] to-[#C41230]" />

                <div className="flex flex-col sm:flex-row lg:flex-col items-center sm:items-start lg:items-center gap-5 text-center sm:text-left lg:text-center">
                  <div className="relative w-40 h-44 sm:w-44 sm:h-48 lg:w-48 lg:h-56 rounded-2xl overflow-hidden shrink-0 shadow-md border-2 border-zinc-100 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-800">
                    <img
                      src="/assets/Leadership/sidharth-tripathy.png"
                      alt="Prof. Sidharth Shankar Tripathy"
                      className="w-full h-full object-cover object-top filter contrast-[1.02] transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 text-white text-center">
                      <span className="text-[10px] font-mono tracking-widest uppercase bg-white/20 backdrop-blur-md px-2 py-0.5 rounded-full border border-white/20">
                        Director & CEO
                      </span>
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl sm:text-2xl font-serif font-bold text-zinc-900 dark:text-white leading-tight">
                      Prof. Sidharth Shankar Tripathy
                    </h3>
                    <div className="space-y-1 mt-2">
                      <p className="text-xs sm:text-sm font-semibold text-[#C41230] dark:text-red-400 leading-snug">
                        Director – Centre for Innovation & Entrepreneurship (CIE)
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-[#C41230] dark:text-red-400 leading-snug">
                        CEO – Bennett Hatchery Foundation (BHF)
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-[#C41230] dark:text-red-400 leading-snug">
                        Professor of Practice, School of Liberal Arts (SOLA)
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-center sm:justify-start lg:justify-center gap-2 mt-4">
                      <button
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-[#C41230] hover:text-white dark:hover:bg-[#C41230] dark:hover:text-white transition-colors"
                        title="Click to copy email"
                      >
                        <Mail size={13} />
                        <span>{copiedEmail ? "Email Copied!" : "sidharth.tripathy@bennett.edu.in"}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Executive Credentials Carousel */}
              <div 
                className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 p-5 sm:p-6 pb-4 sm:pb-4.5 shadow-sm relative overflow-hidden transition-all group"
                onMouseEnter={() => setIsHovered(true)}
                onMouseLeave={() => setIsHovered(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                {/* Header bar: Label, slide indicator, controls */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-zinc-100 dark:border-zinc-800/80">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#C41230] animate-pulse" />
                    <span className="text-[11px] font-mono uppercase tracking-wider font-bold text-zinc-900 dark:text-zinc-100">
                      Executive Dossier
                    </span>
                    <span className="text-[10px] font-mono text-zinc-400 dark:text-zinc-500 font-medium">
                      ({activeMilestone + 1} of {milestones.length})
                    </span>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setShowAllMilestones((prev) => !prev)}
                      className="px-2.5 py-1 rounded-lg text-[10px] font-bold border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 transition-colors mr-1"
                      title={showAllMilestones ? "Switch to Carousel view" : "View all credentials"}
                    >
                      {showAllMilestones ? "Carousel View" : "View All"}
                    </button>

                    {!showAllMilestones && (
                      <div className="flex items-center gap-1 bg-zinc-100 dark:bg-zinc-800/70 p-0.5 rounded-lg border border-zinc-200/60 dark:border-zinc-700/60">
                        <button
                          onClick={() => setIsHovered((prev) => !prev)}
                          className="w-6 h-6 rounded-md hover:bg-white dark:hover:bg-zinc-700 flex items-center justify-center text-zinc-500 hover:text-zinc-900 dark:hover:text-white transition-colors"
                          title={isHovered ? "Resume auto-rotation" : "Pause auto-rotation"}
                        >
                          {isHovered ? <Play size={10} /> : <Pause size={10} />}
                        </button>
                        <button
                          onClick={prevMilestone}
                          className="w-6 h-6 rounded-md hover:bg-white dark:hover:bg-zinc-700 flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors"
                          aria-label="Previous credential"
                        >
                          <ChevronLeft size={13} />
                        </button>
                        <button
                          onClick={nextMilestone}
                          className="w-6 h-6 rounded-md hover:bg-white dark:hover:bg-zinc-700 flex items-center justify-center text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-colors"
                          aria-label="Next credential"
                        >
                          <ChevronRight size={13} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Carousel Card Content */}
                {!showAllMilestones ? (
                  <div>
                    <div 
                      key={activeMilestone}
                      className="min-h-[82px] flex flex-col justify-center transition-all duration-300 py-0.5"
                    >
                      <h4 className="text-sm font-bold text-zinc-900 dark:text-white leading-snug">
                        {milestones[activeMilestone].title}
                      </h4>
                      <p className="text-xs font-semibold text-[#003087] dark:text-blue-400 mt-0.5">
                        {milestones[activeMilestone].subtitle}
                      </p>
                      <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 leading-relaxed text-justify">
                        {milestones[activeMilestone].desc}
                      </p>
                    </div>

                    {/* Interactive Tab Pills (Quick Selector) */}
                    <div className="grid grid-cols-4 gap-1.5 mt-3 pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
                      {milestones.map((m, idx) => {
                        const isActive = idx === activeMilestone;
                        return (
                          <button
                            key={idx}
                            onClick={() => setActiveMilestone(idx)}
                            className={`flex items-center justify-center py-2 px-1 rounded-xl border text-[10px] font-semibold transition-all ${
                              isActive
                                ? "bg-red-50 dark:bg-red-950/40 border-[#C41230]/40 text-[#C41230] dark:text-red-400 shadow-xs font-bold"
                                : "border-transparent bg-zinc-50/80 dark:bg-zinc-800/40 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-800 dark:hover:text-zinc-200"
                            }`}
                            title={m.title}
                          >
                            <span className="truncate">{m.tag}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  /* Expanded Grid/List of all 4 */
                  <div className="space-y-2.5 pt-1">
                    {milestones.map((m, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200/60 dark:border-zinc-700/50"
                      >
                        <h4 className="text-xs font-bold text-zinc-900 dark:text-white leading-snug">
                          {m.title}
                        </h4>
                        <p className="text-[10px] font-semibold text-[#003087] dark:text-blue-400 mt-0.5">
                          {m.subtitle}
                        </p>
                        <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5 leading-relaxed text-justify">
                          {m.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* Right Column (7 Cols): The Director's Address with Scrollable Body */}
            <div 
              style={{ height: leftColHeight ? `${leftColHeight}px` : undefined }}
              className="lg:col-span-7 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 shadow-sm relative overflow-hidden flex flex-col h-[520px] lg:h-auto"
            >
              <Quote size={90} className="text-zinc-100 dark:text-zinc-800/30 absolute -top-4 -right-4 pointer-events-none select-none z-0" />

              {/* Card Header (Fixed at top) */}
              <div className="relative z-10 p-5 sm:p-7 lg:px-8 lg:pt-7 lg:pb-4 border-b border-zinc-100 dark:border-zinc-800/80 shrink-0">
                <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/40 text-[#C41230] dark:text-red-400 text-xs font-bold uppercase tracking-wider mb-2.5">
                  Founding Philosophy
                </div>

                <h2 className="text-xl sm:text-2xl lg:text-[1.65rem] font-serif font-bold text-zinc-900 dark:text-white leading-tight">
                  "Building India’s Most Dynamic Launchpad for Purpose-Driven Founders"
                </h2>
                <div className="w-12 h-1 bg-[#C41230] rounded-full mt-3" />
              </div>

              {/* Scrollable Message Body */}
              <div className="relative z-10 flex-1 min-h-0 overflow-y-auto overscroll-contain p-5 sm:p-7 lg:px-8 lg:py-5 space-y-4 text-zinc-700 dark:text-zinc-300 text-sm sm:text-base leading-relaxed font-light text-justify [scrollbar-width:thin] [scrollbar-color:rgba(196,18,48,0.4)_transparent] hover:[scrollbar-color:rgba(196,18,48,0.7)_transparent] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-zinc-100/60 dark:[&::-webkit-scrollbar-track]:bg-zinc-800/40 [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-thumb]:bg-zinc-300 dark:[&::-webkit-scrollbar-thumb]:bg-zinc-700 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-[#C41230]">
                <p className="text-base font-normal text-zinc-900 dark:text-zinc-100 leading-relaxed">
                  At the Centre for Innovation & Entrepreneurship (CIE) and Bennett Hatchery Foundation, our vision is to transform higher education into a living launchpad for high-impact entrepreneurs, deeptech inventors, and global changemakers.
                </p>

                <div className="p-4 rounded-xl bg-gradient-to-r from-red-50/70 via-blue-50/40 to-transparent dark:from-red-950/20 dark:via-blue-950/20 dark:to-transparent border-l-4 border-[#C41230] text-zinc-800 dark:text-zinc-200">
                  <p className="text-xs sm:text-sm italic font-serif leading-relaxed">
                    "Sustainable enterprises are never built in lecture halls alone; they are forged in the real world through calculated risk, customer discovery, continuous prototyping, and resilience in the face of uncertainty."
                  </p>
                </div>

                <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
                  Backed by <strong className="font-semibold text-zinc-900 dark:text-white">The Times Group (BCCL)</strong>, we equip founders with an unfair advantage: seed capital under StartinUP, corporate sandbox trials, patent protection, and direct access to angel syndicates.
                </p>

                <p>
                  For decades, conventional higher education has treated entrepreneurship as an academic elective—a syllabus of theories, case studies, and business plan competitions. We reject this superficial approach. We instil the psychological resilience, commercial acumen, and intellectual humility required to sustain a business across decades.
                </p>

                <p>
                  To achieve this, Bennett University has constructed an integrated, full-lifecycle venture support system. Through initiatives like the <strong className="font-semibold text-zinc-900 dark:text-white">Entrepreneurship Boot Camp (EBC)</strong>, our <strong className="font-semibold text-zinc-900 dark:text-white">CatalytiX Incubation Track</strong>, and specialized domains in <strong className="font-semibold text-zinc-900 dark:text-white">Corporate Innovation (CCI)</strong> and <strong className="font-semibold text-zinc-900 dark:text-white">Social Entrepreneurship (CSE)</strong>, we ensure that every spark of creativity receives the institutional backing and capital velocity it deserves.
                </p>

                <p>
                  Our founders validate products directly with enterprise clients and angel networks like Fluid Ventures and Soonicorn. Collegiate innovation from Greater Noida is now competing and scaling internationally, backed by academic linkages with institutions such as Babson College.
                </p>

                <p>
                  I encourage every student, innovator, researcher, and faculty colleague to step forward. Don't wait for permission to build. Embrace calculated risk, think fearlessly, and leverage Bennett Hatchery to engineer the future of our nation.
                </p>
              </div>

              {/* Card Footer (Fixed at bottom) */}
              <div className="relative z-10 px-5 py-3 sm:px-7 lg:px-8 border-t border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/50 shrink-0 flex items-center justify-between text-[11px] font-mono text-zinc-400 dark:text-zinc-500">
                <span className="flex items-center gap-1.5 font-medium">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#C41230]" />
                  Scroll to read full address
                </span>
                <span>CIE • Bennett University</span>
              </div>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </div>
  );
}
