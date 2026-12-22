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

const focusAreas = [
  {
    title: "Women Entrepreneurship",
    tag: "Gender Equality & Inclusion",
    desc: "Dedicated incubation cohorts, legal aid, financial literacy training, and grant matching programs designed specifically to empower female startup founders and support ventures led by women.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1200&q=80",
    accent: "red"
  },
  {
    title: "Rural Development",
    tag: "Grassroots Innovation & Agri-Tech",
    desc: "Supporting projects in agricultural efficiency, clean energy generation, water purification, and local supply chain logistics, tailored specifically to the constraints and opportunities of Indian villages.",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80",
    accent: "blue"
  },
  {
    title: "SDG Alignment",
    tag: "UN 2030 Global Impact Framework",
    desc: "Guiding startups to align their core business operations with the United Nations Sustainable Development Goals, making them eligible for global impact capital and international grant frameworks.",
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?auto=format&fit=crop&w=1200&q=80",
    accent: "red"
  }
];

const projects = [
  {
    num: "01",
    title: "Solar Lights for Rural Classrooms",
    meta: "Active Project · Engineering × Community",
    desc: "A collaboration between BU engineering students and local communities, deploying robust solar-powered lighting systems to 15 rural schools facing frequent power outages.",
    image: "https://images.unsplash.com/photo-1545208942-e1c9c916524b?auto=format&fit=crop&w=800&q=80"
  },
  {
    num: "02",
    title: "Grassroots Bio-Composters",
    meta: "Milestone Achieved · Agri-Waste Management",
    desc: "Incubating a waste management venture that converts agricultural stubble into high-grade organic bio-fertilizer, directly reducing open-field burning practices.",
    image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80"
  }
];

const approach = [
  "Rigorous impact-assessment process before receiving grant support",
  "Mentorship from development economists and NGO leaders",
  "Commercial scale and sustainability planning",
  "Direct validation with communities and beneficiaries"
];

export default function CsePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useGSAP(
    () => {
      // 1. About section masked line reveal
      const aboutTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".cse-about-section",
          start: "top 85%",
          once: true,
        },
      });

      aboutTl.fromTo(
        ".cse-bar",
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 0.4, ease: "expo.out" },
        0
      )
      .fromTo(
        ".cse-anim-line",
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

      // 2. Focus Areas entrance timeline
      const focusTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".cse-focus-section",
          start: "top 80%",
          once: true,
        },
      });

      focusTl.fromTo(
        ".cse-focus-bar",
        { scaleX: 0, transformOrigin: "left" },
        { scaleX: 1, duration: 0.4, ease: "expo.out" },
        0
      )
      .fromTo(
        ".cse-focus-heading",
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power4.out" },
        0.05
      )
      .fromTo(
        ".cse-focus-card",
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

      // 3. Projects section
      const projectTl = gsap.timeline({
        scrollTrigger: {
          trigger: ".cse-projects-section",
          start: "top 80%",
          once: true,
        },
      });

      projectTl.fromTo(
        ".cse-project-row",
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
        gsap.utils.toArray<HTMLElement>(".cse-focus-card").forEach((card) => {
          ScrollTrigger.create({
            trigger: card,
            start: "top center+=25%",
            end: "bottom center-=25%",
            toggleClass: "active-center",
          });
        });
      });

      // Generic fade-ins
      gsap.utils.toArray<HTMLElement>(".cse-fade").forEach((el) => {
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
        <section className="relative min-h-[50vh] sm:min-h-[55vh] flex flex-col justify-end pb-10 sm:pb-20 overflow-hidden bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
          <div className="absolute inset-0 z-0">
             <img src="/Banners/cse.jpeg" className="w-full h-full object-cover object-right" alt="Centre for Social Entrepreneurship & CSR" />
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
             <div className="w-12 sm:w-14 h-1 bg-[#C41230] mb-3 sm:mb-4 cse-fade" />
             <div className="inline-flex items-center px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md mb-3 sm:mb-4 cse-fade">
                <span className="text-[10px] sm:text-[11px] font-mono font-bold tracking-widest uppercase text-white">Bennett University • CSE & CSR</span>
             </div>
             <h1 className="cse-fade text-2xl sm:text-5xl lg:text-[5.5rem] font-serif font-black text-white leading-[1.08] sm:leading-[0.98] tracking-tight mb-4 sm:mb-5 max-w-4xl break-words">
               Centre for Social <br className="hidden sm:inline" /> Entrepreneurship <br className="hidden sm:inline" /> <span className="text-[#C41230] dark:text-red-400">& CSR.</span>
             </h1>
             <p className="cse-fade text-xs sm:text-lg lg:text-2xl text-white/80 font-light max-w-2xl leading-relaxed">
               Nurturing double bottom-line startups that build commercial sustainability alongside lasting social and environmental value.
             </p>
          </div>
        </section>

        {/* ABOUT CSE - EQUAL HEIGHT MATCHED COLUMNS */}
        <section className="cse-about-section py-10 sm:py-14 lg:py-16 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 w-full max-w-full bg-white dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800 relative transition-colors">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 xl:gap-16 items-stretch w-full">
            
            {/* Left Column: Heading & Mission Narrative */}
            <div className="lg:col-span-6 flex flex-col justify-between h-full space-y-6">
              <div>
                <div className="overflow-hidden mb-3">
                  <div className="cse-bar w-14 h-1 bg-[#C41230] rounded-full" />
                </div>
                
                <div className="overflow-hidden mb-4">
                  <h2 className="cse-anim-line text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-serif font-bold text-zinc-900 dark:text-white leading-[1.08] tracking-tight">
                    Driving sustainable <br className="hidden sm:block"/> 
                    <span className="italic text-[#003087] dark:text-blue-400">social impact.</span>
                  </h2>
                </div>

                <div className="space-y-4 text-sm sm:text-base lg:text-lg text-zinc-600 dark:text-zinc-400 font-light leading-relaxed">
                  <div className="overflow-hidden">
                    <p className="cse-anim-line">
                      The Centre for Social Entrepreneurship & CSR (CSE & CSR) at Bennett University is a dedicated platform committed to nurturing and scaling innovative social enterprises that address India's most pressing social, economic, and environmental challenges.
                    </p>
                  </div>
                  <div className="overflow-hidden">
                    <p className="cse-anim-line">
                      By integrating research, incubation, mentorship, funding, and strategic partnerships, the Centre empowers entrepreneurs to transform innovative ideas into scalable solutions that create measurable social and economic impact.
                    </p>
                  </div>
                </div>
              </div>

              {/* Bottom Subtle Indicator / Metric */}
              <div className="overflow-hidden pt-3 border-t border-zinc-100 dark:border-zinc-800/80">
                <div className="cse-anim-line flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#C41230] dark:text-red-400">
                  <span>UN SDG Framework</span>
                  <span className="text-zinc-300 dark:text-zinc-700">•</span>
                  <span className="text-[#003087] dark:text-blue-400">Community Validated Incubation</span>
                </div>
              </div>
            </div>

            {/* Right Column: Approach List Expanded to Equal Left Height */}
            <div className="lg:col-span-6 flex flex-col justify-between h-full pt-6 lg:pt-0">
              <div className="flex-1 flex flex-col justify-between h-full p-6 sm:p-8 bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/90 dark:border-zinc-800 rounded-2xl shadow-sm">
                <div className="mb-4">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#003087]/10 dark:bg-blue-950/40 text-[#003087] dark:text-blue-400 text-xs font-mono font-bold uppercase tracking-wider">
                    Our Approach
                  </span>
                </div>

                <ul className="flex-1 flex flex-col justify-between gap-3 sm:gap-4 divide-y divide-zinc-200/70 dark:divide-zinc-800/80">
                  {approach.map((app, idx) => {
                    const isRed = idx % 2 === 1;
                    return (
                      <li key={idx} className="flex items-center gap-4 sm:gap-6 group pt-3.5 first:pt-0 flex-1">
                        <div className={`text-3xl sm:text-4xl font-serif font-black ${
                          isRed ? "text-[#C41230] dark:text-red-400" : "text-[#003087] dark:text-blue-400"
                        } group-hover:scale-105 transition-transform shrink-0`}>
                          0{idx + 1}
                        </div>
                        <span className="text-sm sm:text-base lg:text-[17px] text-zinc-700 dark:text-zinc-300 font-light leading-snug group-hover:text-zinc-900 dark:group-hover:text-white transition-colors">
                          {app}
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

          </div>
        </section>

        {/* FOCUS AREAS - AWWWARDS HOVER & PHONE CENTER-SCREEN IMAGE REVEAL CARDS */}
        <section className="cse-focus-section py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 w-full max-w-full bg-zinc-50 dark:bg-zinc-900/60 border-b border-zinc-200 dark:border-zinc-800 transition-colors">
           <div className="w-full mb-10 lg:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C41230]/10 dark:bg-red-950/40 text-[#C41230] dark:text-red-400 text-xs font-mono font-bold uppercase tracking-wider mb-2.5">
                  Strategic Domains
                </div>
                <h2 className="cse-focus-heading text-3xl sm:text-5xl lg:text-6xl font-serif font-black text-zinc-900 dark:text-white tracking-tight">
                  Targeted <span className="italic text-[#003087] dark:text-blue-400">Focus Areas.</span>
                </h2>
                <div className="cse-focus-bar w-16 h-1 bg-[#C41230] mt-3 rounded-full" />
              </div>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-md font-light leading-relaxed">
                Hover or scroll on mobile to preview our venture cohorts, field interventions, and global impact models.
              </p>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 w-full items-stretch">
              {focusAreas.map((item, idx) => {
                 const isRed = item.accent === "red";
                 return (
                    <div 
                      key={idx} 
                      className="cse-focus-card group relative p-7 sm:p-8 lg:p-10 rounded-2xl border border-zinc-200/90 dark:border-zinc-800 bg-white dark:bg-zinc-950 hover:border-[#C41230]/60 dark:hover:border-[#C41230]/60 group-[.active-center]:border-[#C41230]/60 transition-all duration-500 shadow-sm hover:shadow-2xl group-[.active-center]:shadow-2xl flex flex-col justify-between overflow-hidden min-h-[400px] sm:min-h-[440px] cursor-pointer"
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
                             <span>Impact Focus</span>
                             <span className={`${
                               isRed 
                                 ? "text-[#C41230] group-hover:text-red-300 group-[.active-center]:text-red-300" 
                                 : "text-[#003087] group-hover:text-blue-300 group-[.active-center]:text-blue-300"
                             } font-bold group-hover:translate-x-1 group-[.active-center]:translate-x-1 transition-transform inline-flex items-center gap-1`}>
                               Explore Cohort →
                             </span>
                          </div>
                       </div>
                    </div>
                 );
              })}
           </div>
        </section>

        {/* PROJECTS */}
        <section className="cse-projects-section py-12 sm:py-16 lg:py-20 px-4 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 w-full max-w-full bg-white dark:bg-zinc-950 transition-colors">
          <div className="w-full mb-10 lg:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4 cse-fade">
             <div>
               <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#003087]/10 dark:bg-blue-950/40 text-[#003087] dark:text-blue-400 text-xs font-mono font-bold uppercase tracking-wider mb-2.5">
                 Incubation Portfolio
               </div>
               <h2 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-black text-zinc-900 dark:text-white leading-tight">
                 Real-world interventions driving <span className="text-[#C41230] dark:text-red-400">tangible change.</span>
               </h2>
               <div className="w-16 h-1 bg-[#003087] dark:bg-blue-400 mt-3 rounded-full" />
             </div>
             <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 max-w-md font-light leading-relaxed">
               Highlighting student-led ventures and field deployments creating verifiable ground-level socio-economic impact.
             </p>
          </div>
          
          <div className="flex flex-col gap-0 border-t border-zinc-200 dark:border-zinc-800 w-full">
             {projects.map((p, idx) => {
                const isFirst = idx === 0;
                return (
                   <div 
                     key={idx} 
                     className="cse-project-row group flex flex-col md:flex-row gap-6 md:gap-8 lg:gap-12 items-start md:items-center justify-between py-8 sm:py-10 border-b border-zinc-200 dark:border-zinc-800 hover:pl-4 pr-3 sm:pr-6 lg:pr-8 transition-all duration-300 relative w-full"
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
