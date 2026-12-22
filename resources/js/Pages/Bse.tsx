import React, { useRef, useState } from "react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import ImageLightbox from "@/Components/ImageLightbox";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CheckCircle2, Maximize } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const curriculum = [
  {
    title: "Venture ideation & design thinking",
    desc: "Problem framing, customer discovery, lean canvas validation, prototyping methodology, and structured ideation sprints, giving students a repeatable framework for identifying and testing opportunities."
  },
  {
    title: "Financial modelling & cap tables",
    desc: "Unit economics, three-statement modelling, investor-ready financial projections, dilution mechanics, and SAFE/convertible note structures. Taught by practitioners, not just academics."
  },
  {
    title: "Business law & IP",
    desc: "Company incorporation, founder agreements, IP filing mechanics, term sheet review, and commercial contract fundamentals, the legal literacy every founder needs from day one."
  },
  {
    title: "Pitch craft & digital marketing",
    desc: "Investor narrative structuring, deck design principles, pitch delivery coaching, performance marketing strategy, SEO fundamentals, and growth hacking methodologies."
  }
];

const programmes = [
  {
    num: "01",
    title: "High School Innovation Track",
    meta: "Grades 11 & 12 · Experiential Learning",
    desc: "A structured foundational programme focused on equipping young students with actionable tools. Instead of traditional exams, students build a validated business model canvas and a functional prototype.",
    image: "/assets/School/SoIE/Academic Programmes/IMG_1745.jpg"
  },
  {
    num: "02",
    title: "Venture Building Bootcamp",
    meta: "Intensive · Collaborative Project",
    desc: "An advanced bootcamp for scaling early ideas, covering ideation, basics of funding mechanics, pitch crafting, and introductory growth marketing.",
    image: "/assets/School/SoIE/Academic Programmes/BCP_5965.jpg"
  }
];

export default function BsePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useGSAP(
    () => {
      // Awwwards-style fast & snappy masked text entrance for About section
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: ".bse-about-section",
          start: "top 85%",
          once: true,
        },
      });

      tl.fromTo(
        ".bse-bar",
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 0.4, ease: "expo.out" },
        0
      )
      .fromTo(
        ".bse-anim-line",
        { y: 35, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.035,
          ease: "power4.out",
        },
        0.05
      )
      .fromTo(
        ".bse-right-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
        },
        0.1
      );

      // Section scroll triggers
      gsap.utils.toArray<HTMLElement>(".bse-fade").forEach((el) => {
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
  );  return (
    <div ref={containerRef} className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 transition-colors selection:bg-[#C41230] selection:text-white">
      <Navbar />

      <main className="flex-1">

        {/* HERO */}
        <section className="relative min-h-[50vh] sm:min-h-[55vh] flex flex-col justify-end pb-10 sm:pb-20 overflow-hidden bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
          <div className="absolute inset-0 z-0">
             <img src="/Banners/bse.png" className="w-full h-full object-cover object-right" alt="Bennett High School Entrepreneurship Collaborative" />
             {/* Strengthened Natural Left-to-Right Dark Overlay */}
             <div 
               className="absolute inset-0 pointer-events-none" 
               style={{
                 background: "linear-gradient(90deg, rgba(9, 9, 11, 1) 0%, rgba(9, 9, 11, 0.98) 35%, rgba(9, 9, 11, 0.92) 50%, rgba(9, 9, 11, 0.75) 65%, rgba(9, 9, 11, 0.40) 78%, rgba(9, 9, 11, 0.10) 86%, rgba(9, 9, 11, 0) 92%)"
               }} 
             />
             <div 
               className="absolute inset-0 pointer-events-none md:hidden bg-gradient-to-t from-zinc-950 via-zinc-950/90 to-zinc-950/50" 
             />
          </div>
          
          <div className="relative z-30 w-full px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 flex flex-col items-start mt-16 sm:mt-24">
             <div className="w-12 sm:w-14 h-1 bg-[#C41230] mb-3 sm:mb-4 bse-fade" />
             <div className="inline-flex items-center px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-3 sm:mb-4 bse-fade">
                <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-widest uppercase text-white">Bennett University • BHSEC</span>
             </div>
             <h1 className="bse-fade text-2xl sm:text-5xl lg:text-[5.5rem] font-serif font-black text-white leading-[1.08] sm:leading-[0.98] tracking-tight mb-4 sm:mb-5 max-w-4xl break-words">
               Bennett High School<br className="hidden sm:inline" /> <span className="text-[#C41230] dark:text-red-400">Entrepreneurship Collaborative.</span>
             </h1>
             <p className="bse-fade text-xs sm:text-lg lg:text-2xl text-white/80 font-light max-w-2xl leading-relaxed">
               A transformative national-level initiative designed to cultivate a strong culture of innovation and entrepreneurship among high school students.
             </p>
          </div>
        </section>

        {/* ABOUT BHSEC - EQUAL HEIGHT MATCHED COLUMNS */}
        <section className="bse-about-section py-10 sm:py-14 lg:py-16 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 w-full max-w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 relative transition-colors">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-12 items-stretch w-full">
            
            {/* Left Column: Heading & Mission Narrative */}
            <div className="lg:col-span-7 flex flex-col justify-between h-full space-y-6">
              <div>
                <div className="overflow-hidden mb-3">
                  <div className="bse-bar w-16 h-1 bg-[#C41230] rounded-full" />
                </div>
                
                <div className="overflow-hidden mb-4">
                  <h2 className="bse-anim-line text-3xl sm:text-4xl lg:text-5xl font-serif font-black text-zinc-900 dark:text-white leading-[1.08] tracking-tight">
                    Empowering the next generation of <span className="italic text-[#003087] dark:text-blue-400">innovators.</span>
                  </h2>
                </div>

                <div className="space-y-4 text-sm sm:text-base lg:text-[17px] text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                  <div className="overflow-hidden">
                    <p className="bse-anim-line">
                      The Bennett High School Entrepreneurship Collaborative (BHSEC) is a transformative national-level initiative led by Bennett University, designed to cultivate a strong culture of innovation and entrepreneurship among high school students across India.
                    </p>
                  </div>
                  <div className="overflow-hidden">
                    <p className="bse-anim-line">
                      In alignment with the vision of the National Education Policy (NEP) 2020, BHSEC integrates experiential learning and critical thinking, introducing students to start-up ecosystems at an early stage of their academic journey.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Subtle Indicator / Metric */}
              <div className="overflow-hidden pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
                <div className="bse-anim-line flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#C41230] dark:text-red-400">
                  <span>NEP 2020 Benchmark</span>
                  <span className="text-zinc-300 dark:text-zinc-700">•</span>
                  <span className="text-[#003087] dark:text-blue-400">Experiential High School Ecosystem</span>
                </div>
              </div>
            </div>

            {/* Right Column: Equal Height Stack matching left column */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-4 sm:gap-5 h-full">
              {/* Card 1: Led by Practitioners (Takes flexible remaining space) */}
              <div className="bse-right-card flex-1 p-6 sm:p-7 bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200/90 dark:border-zinc-800 rounded-2xl shadow-sm flex flex-col justify-center relative overflow-hidden group hover:border-[#C41230]/40 transition-colors">
                <div className="w-8 h-1 bg-[#C41230] mb-3 rounded-full" />
                <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-[#C41230] mb-2 block">
                  Led by Practitioners
                </span>
                <p className="text-lg sm:text-xl lg:text-2xl font-serif font-light text-zinc-900 dark:text-white leading-snug">
                  Faculty includes PhD academicians, angel investors, consultants, and founders who have built and exited ventures.
                </p>
              </div>

              {/* Card 2: Leadership Card */}
              <div className="bse-right-card p-4 sm:p-5 bg-zinc-900 text-white border border-zinc-800 rounded-2xl shadow-xl flex flex-row items-center gap-4 shrink-0">
                <img 
                  src="/assets/Leadership/sidharth-tripathy.png" 
                  alt="Prof. Sidharth Shankar Tripathy" 
                  className="w-16 h-16 sm:w-18 sm:h-18 rounded-full object-cover object-top border-2 border-[#C41230] shrink-0 shadow-lg"
                />
                <div className="flex flex-col text-left flex-1 min-w-0">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#C41230] mb-0.5">
                    Director — CIE
                  </span>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-white mb-0.5 truncate">
                    Prof. Sidharth Shankar Tripathy
                  </h3>
                  <p className="text-[11px] sm:text-xs text-zinc-300 font-medium leading-tight mb-1.5 line-clamp-2">
                    Director – Centre for Innovation & Entrepreneurship (CIE) | CEO – Bennett Hatchery Foundation
                  </p>
                  <a href="mailto:sidharth.tripathy@bennett.edu.in" className="text-xs text-red-400 hover:text-white transition-colors underline underline-offset-4">
                    sidharth.tripathy@bennett.edu.in
                  </a>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* CURRICULUM (Bento Grid with Alternating Dual Accents) */}
        <section className="py-10 sm:py-14 lg:py-16 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 w-full max-w-full bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 transition-colors">
           <div className="w-full mb-8 lg:mb-10 bse-fade flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C41230]/10 dark:bg-red-950/40 text-[#C41230] dark:text-red-400 text-xs font-mono font-bold uppercase tracking-wider mb-2.5">
                  Core Curriculum
                </div>
                <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black text-zinc-900 dark:text-white tracking-tight">
                  Foundations of <span className="italic text-[#003087] dark:text-blue-400">venture building.</span>
                </h2>
                <div className="w-16 h-1 bg-[#C41230] mt-3 rounded-full" />
              </div>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-md font-light leading-relaxed">
                Actionable frameworks and tools designed to teach students real-world startup building from day one.
              </p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6 w-full">
              {curriculum.map((item, idx) => {
                const isRed = idx % 2 === 0;
                return (
                  <div 
                    key={idx} 
                    className={`bse-fade group relative p-6 sm:p-8 lg:p-10 border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-950 ${
                      isRed ? "hover:border-[#C41230] dark:hover:border-[#C41230]" : "hover:border-[#003087] dark:hover:border-blue-500"
                    } transition-all duration-300 shadow-sm hover:shadow-xl flex flex-col justify-between rounded-2xl`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-6">
                        <span className={`text-4xl sm:text-5xl font-serif font-black transition-colors ${
                          isRed ? "text-[#C41230] dark:text-red-400" : "text-[#003087] dark:text-blue-400"
                        }`}>
                          0{idx + 1}
                        </span>
                        <div className={`w-2 h-2 rounded-full ${isRed ? "bg-[#C41230]" : "bg-[#003087] dark:bg-blue-400"} group-hover:scale-125 transition-transform`} />
                      </div>
                      <h4 className={`text-xl sm:text-2xl font-serif font-bold text-zinc-900 dark:text-white mb-3 ${
                        isRed ? "group-hover:text-[#C41230] dark:group-hover:text-red-400" : "group-hover:text-[#003087] dark:group-hover:text-blue-400"
                      } transition-colors tracking-tight`}>
                        {item.title}
                      </h4>
                      <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                        {item.desc}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center justify-between text-xs font-mono uppercase tracking-wider text-zinc-400 dark:text-zinc-500">
                      <span>Module 0{idx + 1}</span>
                    </div>
                  </div>
                );
              })}
           </div>
        </section>

        {/* PROGRAMMES / ACADEMIC PATHWAYS */}
        <section className="bse-programmes-section py-10 sm:py-14 lg:py-16 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 w-full max-w-full bg-white dark:bg-zinc-950 transition-colors">
          <div className="w-full mb-10 lg:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 bse-fade">
             <div>
               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#003087]/10 dark:bg-blue-950/40 text-[#003087] dark:text-blue-400 text-xs font-mono font-bold uppercase tracking-wider mb-2.5">
                 Academic Pathways
               </div>
               <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black text-zinc-900 dark:text-white leading-tight">
                 Academic tracks and <span className="text-[#C41230] dark:text-red-400">specialisations.</span>
               </h2>
               <div className="w-16 h-1 bg-[#003087] dark:bg-blue-400 mt-3 rounded-full" />
             </div>
             <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-md font-light leading-relaxed">
               Designed to be scalable, inclusive, and impact-driven, BHSEC offers a structured pathway from ideation to incubation.
             </p>
          </div>
          
          <div className="flex flex-col gap-0 border-t border-zinc-200 dark:border-zinc-800 w-full">
             {programmes.map((p, idx) => {
                const isFirst = idx === 0;
                return (
                   <div 
                     key={idx} 
                     className="bse-programme-row group flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-12 items-start md:items-center justify-between py-8 sm:py-10 border-b border-zinc-200 dark:border-zinc-800 hover:pl-4 pr-3 sm:pr-6 lg:pr-8 transition-all duration-300 relative w-full"
                   >
                      <div className="shrink-0 w-16 sm:w-20">
                        <span className={`text-4xl sm:text-5xl font-serif font-black transition-colors ${
                          isFirst ? "text-[#C41230] dark:text-red-400 group-hover:text-[#003087]" : "text-[#003087] dark:text-blue-400 group-hover:text-[#C41230]"
                        }`}>
                          {p.num}
                        </span>
                      </div>
                      
                      <div className="flex-1 min-w-0 pr-4">
                        <div className="flex flex-wrap items-center gap-3 mb-2">
                          <h4 className="text-xl sm:text-2xl lg:text-3xl font-serif font-bold text-zinc-900 dark:text-white group-hover:text-[#C41230] dark:group-hover:text-red-400 transition-colors">
                            {p.title}
                          </h4>
                          <span className={`inline-block text-[11px] font-mono font-bold tracking-wider uppercase px-2.5 py-0.5 rounded-md ${
                            isFirst 
                              ? "bg-[#C41230]/10 dark:bg-red-950/40 text-[#C41230] dark:text-red-400 border border-[#C41230]/20" 
                              : "bg-[#003087]/10 dark:bg-blue-950/40 text-[#003087] dark:text-blue-400 border border-[#003087]/20"
                          }`}>
                            {p.meta}
                          </span>
                        </div>
                        <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                          {p.desc}
                        </p>
                      </div>

                      {/* Thumbnail preview with Click to enlarge */}
                      <div 
                        onClick={() => setSelectedImage(p.image)}
                        className="hidden sm:block shrink-0 w-32 h-20 sm:w-40 sm:h-24 lg:w-48 lg:h-28 rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 opacity-85 group-hover:opacity-100 group-hover:scale-105 shadow-sm transition-all mr-2 sm:mr-3 relative cursor-pointer group/thumb"
                      >
                        <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover/thumb:scale-105 transition-transform duration-500" />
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
