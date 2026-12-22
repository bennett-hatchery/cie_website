import React, { useRef, useState } from "react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import ImageLightbox from "@/Components/ImageLightbox";
import { Maximize } from "lucide-react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const consulting = [
  {
    title: "Research Matching at Scale",
    tag: "Venture Matching & Synergy",
    desc: "We curate a structured pipeline that identifies high-potential BU researchers and emerging startups, then match them with corporate innovation leads who have well-defined problem statements.",
    image: "/assets/School/SoIE/Academic Programmes/IMG_9919.JPG",
    accent: "red"
  },
  {
    title: "Domain Focus Areas",
    tag: "DeepTech, AI & Cleantech",
    desc: "Artificial intelligence and machine learning, hardware and embedded systems engineering, biochemistry and life sciences, clean technology and enterprise climate solutions.",
    image: "/assets/School/SoIE/Academic Programmes/9Z5A9923.JPG",
    accent: "blue"
  },
  {
    title: "Structured Engagement Models",
    tag: "IP Governance & Licensing",
    desc: "Every engagement is structured with clear deliverables, milestone reviews, and a transparent IP framework, protecting the interests of both the corporate sponsor and the student-faculty team.",
    image: "/assets/School/SoIE/Academic Programmes/BCP_5965.jpg",
    accent: "red"
  }
];

const framework = [
  {
    num: "01",
    title: "Corporate Sponsor Sandbox",
    meta: "R&D Access · API & Hardware Kits",
    desc: "Corporate sponsors provide API access, proprietary developer boards, and technical mentorship to BU research teams, enabling student startups to build production-grade modules integrated directly into enterprise systems.",
    image: "/assets/School/SoIE/Academic Programmes/IMG_1745.jpg"
  },
  {
    num: "02",
    title: "Structured Corporate Cohorts",
    meta: "Accelerator · Industry Co-design",
    desc: "Structured 12-week accelerator programs co-designed with industry partners. Startups receive a customised curriculum and a direct sandbox environment for testing production integrations.",
    image: "/assets/School/SoIE/Academic Programmes/IMG_9961.JPG"
  },
  {
    num: "03",
    title: "Market Integrations & POC Deployment",
    meta: "Commercial · Enterprise Contracts",
    desc: "Facilitating pilot deployments and procurement contracts between large-scale enterprises and Hatchery startups, accelerating customer validation and commercial readiness.",
    image: "/assets/School/SoIE/Academic Programmes/9Z5A6719.JPG"
  },
  {
    num: "04",
    title: "IP Licensing & Joint-Ventures",
    meta: "Legal · Patent Structuring",
    desc: "CCI negotiates intellectual property sharing agreements, patent transfers, and joint venture structures, ensuring student-faculty research is commercialised fairly and transparently.",
    image: "/assets/School/SoIE/Academic Programmes/IMG_9937.JPG"
  }
];

const advantages = [
  "Existing industry engagement and incubation capabilities",
  "Active startup and venture ecosystem presence",
  "Cross-disciplinary academic environment",
  "Prior experience with corporate and CSR partnerships",
  "Institutional commitment to innovation-driven initiatives"
];

export default function CciPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useGSAP(
    () => {
      // 1. About section masked line reveal
      const aboutTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".cci-about-section",
          start: "top 85%",
          once: true,
        },
      });

      aboutTl.fromTo(
        ".cci-bar",
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 0.4, ease: "expo.out" },
        0
      )
      .fromTo(
        ".cci-anim-line",
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.035,
          ease: "power4.out",
        },
        0.05
      );

      // 2. Focus Areas / Consulting entrance timeline
      const focusTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".cci-focus-section",
          start: "top 80%",
          once: true,
        },
      });

      focusTl.fromTo(
        ".cci-focus-bar",
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 0.4, ease: "expo.out" },
        0
      )
      .fromTo(
        ".cci-focus-heading",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power4.out" },
        0.05
      )
      .fromTo(
        ".cci-focus-card",
        { y: 45, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.09,
          ease: "power3.out",
        },
        0.1
      );

      // 3. Structured Pathways / Framework section
      const projectTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".cci-projects-section",
          start: "top 80%",
          once: true,
        },
      });

      projectTl.fromTo(
        ".cci-project-row",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
        },
        0
      );

      // 4. Phone / Mobile center-screen trigger: Auto-reveal hover when card is in center of viewport
      const mm = gsap.matchMedia();
      mm.add("(max-width: 1023px)", () => {
        gsap.utils.toArray<HTMLElement>(".cci-focus-card").forEach((card) => {
          ScrollTrigger.create({
            trigger: card,
            start: "top center+=25%",
            end: "bottom center-=25%",
            toggleClass: "active-center",
          });
        });
      });

      // Generic fade-ins
      gsap.utils.toArray<HTMLElement>(".cci-fade").forEach((el) => {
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
    <div ref={containerRef} className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 transition-colors selection:bg-[#C41230] selection:text-white">
      <Navbar />

      <main className="flex-1">

        {/* HERO */}
        <section className="relative min-h-[50vh] sm:min-h-[55vh] flex flex-col justify-end pb-10 sm:pb-16 lg:pb-20 overflow-hidden bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
          <div className="absolute inset-0 z-0">
             <img src="/Banners/cci.png" className="w-full h-full object-cover object-right" alt="Centre for Corporate Innovation" />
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
          
          <div className="relative z-30 w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 flex flex-col items-start mt-16 sm:mt-24">
             <div className="w-12 sm:w-14 h-1 bg-[#C41230] mb-3 sm:mb-4 cci-fade" />
             <div className="inline-flex items-center px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-3 sm:mb-4 cci-fade">
                <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-widest uppercase text-white">Bennett University • CCI</span>
             </div>
             <h1 className="cci-fade text-2xl sm:text-5xl lg:text-[5.5rem] font-serif font-black text-white leading-[1.08] sm:leading-[0.98] tracking-tight mb-4 sm:mb-5 max-w-4xl break-words">
               Centre for <br className="hidden sm:inline" /> <span className="text-[#C41230] dark:text-red-400">Corporate Innovation.</span>
             </h1>
             <p className="cci-fade text-xs sm:text-lg lg:text-2xl text-white/80 font-light max-w-2xl leading-relaxed">
               A dedicated institutional platform designed to enable structured collaboration between industry, academia, researchers, and startups.
             </p>
          </div>
        </section>

        {/* ABOUT CCI - EQUAL HEIGHT MATCHED COLUMNS */}
        <section className="cci-about-section py-10 sm:py-12 lg:py-14 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 w-full max-w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 relative transition-colors">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-stretch w-full">
            
            {/* Left Column: Heading & Mission Narrative */}
            <div className="lg:col-span-6 flex flex-col justify-between h-full space-y-6">
              <div>
                <div className="overflow-hidden mb-3">
                  <div className="cci-bar w-14 h-1 bg-[#C41230] rounded-full" />
                </div>
                
                <div className="overflow-hidden mb-4">
                  <h2 className="cci-anim-line text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif font-bold text-zinc-900 dark:text-white leading-[1.08] tracking-tight">
                    Bridging research and <br className="hidden sm:block"/> 
                    <span className="italic text-[#003087] dark:text-blue-400">real-world application.</span>
                  </h2>
                </div>

                <div className="space-y-4 text-sm sm:text-base lg:text-lg text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                  <div className="overflow-hidden">
                    <p className="cci-anim-line">
                      The Centre for Corporate Innovation (CCI) at Bennett University is envisioned as a long-term strategic interface supporting corporations navigating technological disruption, digital transformation, and business model evolution.
                    </p>
                  </div>
                  <div className="overflow-hidden">
                    <p className="cci-anim-line">
                      By unlocking university research assets, engineering sandboxes, and venture acceleration, CCI helps enterprises identify emerging market opportunities while elevating institutional research and venture-building capacity.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Subtle Indicator / Metric */}
              <div className="overflow-hidden pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
                <div className="cci-anim-line flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#C41230] dark:text-red-400">
                  <span>Enterprise Sandboxes</span>
                  <span className="text-zinc-300 dark:text-zinc-700">•</span>
                  <span className="text-[#003087] dark:text-blue-400">Commercial Tech Transfer</span>
                </div>
              </div>
            </div>

            {/* Right Column: Institutional Advantages List Expanded to Equal Left Height */}
            <div className="lg:col-span-6 flex flex-col justify-between h-full pt-6 lg:pt-0">
              <div className="flex-1 flex flex-col justify-between h-full p-6 sm:p-8 bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/90 dark:border-zinc-800 rounded-2xl shadow-sm">
                <div className="mb-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#003087]/10 dark:bg-blue-950/40 text-[#003087] dark:text-blue-400 text-xs font-mono font-bold uppercase tracking-wider">
                    Institutional Advantage
                  </span>
                </div>

                <ul className="flex-1 flex flex-col justify-between gap-3 sm:gap-4 divide-y divide-zinc-200/70 dark:divide-zinc-800/80">
                  {advantages.map((adv, idx) => {
                    const isRed = idx % 2 === 1;
                    return (
                      <li key={idx} className="flex items-center gap-4 sm:gap-6 group pt-3.5 first:pt-0 flex-1">
                        <div className={`text-3xl sm:text-4xl font-serif font-black ${
                          isRed ? "text-[#C41230] dark:text-red-400" : "text-[#003087] dark:text-blue-400"
                        } group-hover:scale-105 transition-transform shrink-0`}>
                          0{idx + 1}
                        </div>
                        <span className="text-sm sm:text-base lg:text-[17px] text-zinc-700 dark:text-zinc-300 font-light leading-snug group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">
                          {adv}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

          </div>
        </section>

        {/* CONSULTING / FOCUS DOMAINS - HOVER & PHONE CENTER-SCREEN IMAGE REVEAL CARDS */}
        <section className="cci-focus-section py-10 sm:py-12 lg:py-14 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 w-full max-w-full bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 transition-colors">
           <div className="w-full mb-8 lg:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C41230]/10 dark:bg-red-950/40 text-[#C41230] dark:text-red-400 text-xs font-mono font-bold uppercase tracking-wider mb-2.5">
                  Strategic Domains
                </div>
                <h2 className="cci-focus-heading text-3xl sm:text-5xl lg:text-6xl font-serif font-black text-zinc-900 dark:text-white tracking-tight">
                  Innovation <span className="italic text-[#003087] dark:text-blue-400">Consulting.</span>
                </h2>
                <div className="cci-focus-bar w-16 h-1 bg-[#C41230] mt-3 rounded-full" />
              </div>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-md font-light leading-relaxed">
                Hover or scroll on mobile to preview our research matching pipeline, domain expertise, and engagement frameworks.
              </p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 w-full items-stretch">
              {consulting.map((item, idx) => {
                 const isRed = item.accent === "red";
                 return (
                    <div 
                      key={idx} 
                      className="cci-focus-card group relative p-7 sm:p-8 lg:p-10 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-[#C41230]/60 dark:hover:border-[#C41230]/60 group-[.active-center]:border-[#C41230]/60 transition-all duration-500 shadow-sm hover:shadow-2xl group-[.active-center]:shadow-2xl flex flex-col justify-between overflow-hidden min-h-[400px] sm:min-h-[440px] cursor-pointer"
                    >
                       {/* Background Image Reveal on Hover / Mobile Center with Cinematic Zoom & Gradient */}
                       <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                          <img 
                            src={item.image} 
                            alt={item.title} 
                            className="w-full h-full object-cover object-center scale-110 group-hover:scale-100 group-[.active-center]:scale-100 opacity-0 group-hover:opacity-100 group-[.active-center]:opacity-100 transition-all duration-700 ease-out filter brightness-[0.65] group-hover:brightness-[0.75] group-[.active-center]:brightness-[0.75]" 
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-zinc-950/40 opacity-0 group-hover:opacity-95 group-[.active-center]:opacity-95 transition-opacity duration-500" />
                          <div className={`absolute inset-0 ${isRed ? "bg-[#C41230]/25" : "bg-[#003087]/25"} opacity-0 group-hover:opacity-100 group-[.active-center]:opacity-100 transition-opacity duration-500 mix-blend-overlay`} />
                       </div>

                       {/* Top: Number & Tag */}
                       <div className="relative z-10">
                          <div className="flex items-center justify-between mb-6">
                            <span className={`text-4xl sm:text-5xl lg:text-6xl font-serif font-black transition-all duration-300 ${
                              isRed 
                                ? "text-zinc-200 dark:text-zinc-800 group-hover:text-[#C41230] group-[.active-center]:text-[#C41230] dark:group-hover:text-red-400 dark:group-[.active-center]:text-red-400" 
                                : "text-zinc-200 dark:text-zinc-800 group-hover:text-[#003087] group-[.active-center]:text-[#003087] dark:group-hover:text-blue-400 dark:group-[.active-center]:text-blue-400"
                            }`}>
                              0{idx + 1}
                            </span>
                            <span className="text-[10px] sm:text-[11px] font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400 group-hover:bg-white/10 group-[.active-center]:bg-white/10 group-hover:text-white group-[.active-center]:text-white group-hover:border-white/20 group-[.active-center]:border-white/20 border border-zinc-200 dark:border-zinc-700 transition-all">
                              Domain 0{idx + 1}
                            </span>
                          </div>

                          <div className="mb-2">
                             <span className={`text-xs font-mono uppercase font-bold tracking-widest ${
                               isRed 
                                 ? "text-[#C41230] dark:text-red-400 group-hover:text-red-300 group-[.active-center]:text-red-300" 
                                 : "text-[#003087] dark:text-blue-400 group-hover:text-blue-300 group-[.active-center]:text-blue-300"
                             } transition-colors block mb-1.5`}>
                               {item.tag}
                             </span>
                             <h4 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 dark:text-white group-hover:text-white group-[.active-center]:text-white transition-colors duration-300 tracking-tight">
                               {item.title}
                             </h4>
                          </div>
                       </div>

                       {/* Bottom: Description & Interactive Action */}
                       <div className="relative z-10 mt-6">
                          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 group-hover:text-zinc-200 group-[.active-center]:text-zinc-200 font-light leading-relaxed transition-colors duration-300">
                             {item.desc}
                          </p>

                          <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 group-hover:border-white/20 group-[.active-center]:border-white/20 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-zinc-400 group-hover:text-white/90 group-[.active-center]:text-white/90 transition-colors">
                             <span>Engagement</span>
                             <span className={`${
                               isRed 
                                 ? "text-[#C41230] group-hover:text-red-300 group-[.active-center]:text-red-300" 
                                 : "text-[#003087] group-hover:text-blue-300 group-[.active-center]:text-blue-300"
                             } font-bold group-hover:translate-x-1 group-[.active-center]:translate-x-1 transition-transform inline-flex items-center gap-1`}>
                               Learn More →
                             </span>
                          </div>
                       </div>
                    </div>
                 );
              })}
           </div>
        </section>

        {/* STRUCTURED PATHWAYS / FRAMEWORK */}
        <section className="cci-projects-section py-10 sm:py-12 lg:py-14 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 w-full max-w-full bg-white dark:bg-zinc-950 transition-colors">
          <div className="w-full mb-8 lg:mb-10 flex flex-col md:flex-row md:items-end justify-between gap-4 cci-fade">
             <div>
               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#003087]/10 dark:bg-blue-950/40 text-[#003087] dark:text-blue-400 text-xs font-mono font-bold uppercase tracking-wider mb-2.5">
                 Execution Framework
               </div>
               <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black text-zinc-900 dark:text-white leading-tight">
                 Structured Pathways <span className="text-[#C41230] dark:text-red-400">to Commercialization.</span>
               </h2>
               <div className="w-16 h-1 bg-[#003087] dark:bg-blue-400 mt-3 rounded-full" />
             </div>
             <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-md font-light leading-relaxed">
               We establish a clear pipeline from sandbox testing to market integration, ensuring corporate sponsors receive tangible R&D outputs.
             </p>
          </div>
          
          <div className="flex flex-col gap-0 border-t border-zinc-200 dark:border-zinc-800 w-full">
             {framework.map((f, idx) => {
                const isOdd = idx % 2 === 0;
                return (
                   <div 
                     key={idx} 
                     className="cci-project-row group flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-12 items-start md:items-center justify-between py-8 sm:py-10 border-b border-zinc-200 dark:border-zinc-800 hover:pl-4 pr-3 sm:pr-6 lg:pr-8 transition-all duration-300 relative w-full"
                   >
                      <div className="shrink-0 w-16 sm:w-20">
                        <span className={`text-4xl sm:text-5xl font-serif font-black transition-colors ${
                          isOdd ? "text-[#C41230] dark:text-red-400 group-hover:text-[#003087]" : "text-[#003087] dark:text-blue-400 group-hover:text-[#C41230]"
                        }`}>
                          {f.num}
                        </span>
                      </div>
                      
                      <div className="flex-1 min-w-0 pr-4">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <h4 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-zinc-900 dark:text-white group-hover:text-[#C41230] dark:group-hover:text-red-400 transition-colors">
                            {f.title}
                          </h4>
                          <span className={`inline-block text-[11px] font-mono font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-md ${
                            isOdd 
                              ? "bg-[#C41230]/10 dark:bg-red-950/40 text-[#C41230] dark:text-red-400 border border-[#C41230]/20" 
                              : "bg-[#003087]/10 dark:bg-blue-950/40 text-[#003087] dark:text-blue-400 border border-[#003087]/20"
                          }`}>
                            {f.meta}
                          </span>
                        </div>
                        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                          {f.desc}
                        </p>
                      </div>

                      {/* Thumbnail preview with Click to enlarge */}
                      <div 
                        onClick={() => setSelectedImage(f.image)}
                        className="hidden sm:block shrink-0 w-32 h-20 sm:w-40 sm:h-24 lg:w-48 lg:h-28 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 opacity-85 group-hover:opacity-100 group-hover:scale-105 shadow-sm transition-all mr-2 sm:mr-3 relative cursor-pointer group/thumb"
                      >
                        <img src={f.image} alt={f.title} className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-500" />
                        <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover/thumb:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                          <span className="bg-[#C41230] text-white text-[9px] font-mono font-bold tracking-widest uppercase px-2 py-1 rounded shadow-lg transform -translate-y-0.5 group-hover/thumb:translate-y-0 transition-transform duration-300 flex items-center gap-1">
                            <Maximize size={10} />
                            Enlarge
                          </span>
                        </div>
                      </div>
                   </div>
                );
             })}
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

