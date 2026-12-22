import React, { useRef } from "react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FileText, Download, ShieldCheck, FileSignature, FileBadge2, Briefcase } from "lucide-react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const BENNETT_RED = "#C41230";

const documents = [
  {
    id: 1,
    title: "BHF Incubation Policy",
    category: "Policy",
    description: "Comprehensive guidelines outlining the eligibility, selection process, and operational framework for startups incubating at Bennett Hatchery Foundation.",
    date: "Updated Oct 2023",
    size: "2.4 MB",
    icon: <ShieldCheck size={28} className="text-[#C41230]" />,
    link: "#"
  },
  {
    id: 2,
    title: "Startup Incubation Agreement",
    category: "Agreement",
    description: "Standard incubation agreement detailing the terms, conditions, and equity structures for ventures accepted into the BHF portfolio.",
    date: "Updated Jan 2024",
    size: "1.8 MB",
    icon: <FileSignature size={28} className="text-[#C41230]" />,
    link: "#"
  },
  {
    id: 3,
    title: "Non-Disclosure Agreement (NDA)",
    category: "Legal",
    description: "Mutual non-disclosure agreement template to protect intellectual property and confidential information during early-stage discussions.",
    date: "Updated Aug 2023",
    size: "845 KB",
    icon: <FileText size={28} className="text-[#C41230]" />,
    link: "#"
  },
  {
    id: 4,
    title: "Mentor Onboarding Contract",
    category: "Agreement",
    description: "Official contract and guidelines for industry experts and alumni joining the BHF Mentor Network.",
    date: "Updated Feb 2024",
    size: "1.2 MB",
    icon: <Briefcase size={28} className="text-[#C41230]" />,
    link: "#"
  },
  {
    id: 5,
    title: "Seed Fund Utilization Guidelines",
    category: "Policy",
    description: "Guidelines and reporting formats for the utilization of seed grants disbursed through StartinUP and other BHF channels.",
    date: "Updated Nov 2023",
    size: "3.1 MB",
    icon: <FileBadge2 size={28} className="text-[#C41230]" />,
    link: "#"
  }
];

export default function ResourceCentre() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      // Hero Animations
      gsap.fromTo(
        ".hero-element",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.15,
          ease: "power3.out",
        }
      );

      // Card Animations
      gsap.utils.toArray<HTMLElement>(".doc-card").forEach((el, index) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power2.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              once: true,
            }
          }
        );
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col bg-zinc-50 dark:bg-zinc-950 transition-colors selection:bg-[#C41230] selection:text-white">
      <Navbar />

      <main className="flex-1">
        {/*  HERO SECTION  */}
        <section className="relative pt-12 sm:pt-16 pb-10 sm:pb-12 px-4 sm:px-12 lg:px-24 bg-white dark:bg-zinc-950 overflow-hidden border-b border-zinc-200 dark:border-zinc-800">
          {/* Subtle Background Elements */}
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-bl from-[#C41230]/5 to-transparent rounded-full blur-[80px] pointer-events-none -z-0"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#003087]/5 to-transparent rounded-full blur-[80px] pointer-events-none -z-0"></div>

          <div className="relative z-10 max-w-5xl">
            <div className="hero-element inline-flex items-center gap-2.5 px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm mb-4 sm:mb-8">
              <div className="w-1.5 h-1.5 rounded-full bg-[#C41230]"></div>
              <span className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-zinc-600 dark:text-zinc-400 mt-0.5">
                Downloads & Policies
              </span>
            </div>

            <h1 className="hero-element text-3xl sm:text-6xl md:text-7xl font-serif font-bold text-zinc-900 dark:text-white leading-[1.1] tracking-tight mb-4 sm:mb-6 break-words">
              Resource <span className="bg-gradient-to-r from-[#003087] via-[#8c31a7] to-[#C41230] bg-clip-text text-transparent italic">Centre.</span>
            </h1>

            <p className="hero-element text-xs sm:text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed font-light max-w-3xl">
              Access official guidelines, incubation agreements, and foundational policies of the Bennett Hatchery Foundation. Essential resources for founders, mentors, and partners.
            </p>
          </div>
        </section>

        {/*  DOCUMENTS GRID  */}
        <section className="py-6 sm:py-8 px-6 sm:px-12 lg:px-24 max-w-[1400px] mx-auto">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {documents.map((doc, idx) => (
              <div 
                key={doc.id} 
                className="doc-card group relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden p-8 hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] hover:border-zinc-300 dark:hover:border-zinc-700 transition-all duration-300 flex flex-col h-full"
              >
                {/* Hover Accent Line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#003087] to-[#C41230] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-t-3xl"></div>

                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-100 dark:border-zinc-700/50 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-500">
                    {doc.icon}
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
                    {doc.category}
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-serif font-bold text-zinc-900 dark:text-white mb-3 leading-tight group-hover:text-[#C41230] transition-colors">
                  {doc.title}
                </h3>
                
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed mb-8 flex-1">
                  {doc.description}
                </p>

                <div className="flex items-center justify-between mt-auto pt-6 border-t border-zinc-100 dark:border-zinc-800">
                  <div className="flex flex-col">
                    <span className="text-[11px] font-medium text-zinc-400">{doc.date}</span>
                    <span className="text-[11px] font-semibold text-zinc-500">{doc.size}</span>
                  </div>

                  <a 
                    href={doc.link} 
                    className="w-10 h-10 rounded-full bg-zinc-50 dark:bg-zinc-800 hover:!bg-[#C41230] hover:!text-white dark:hover:!bg-[#C41230] dark:hover:!text-white text-zinc-600 dark:text-zinc-300 flex items-center justify-center transition-all duration-300 active:scale-95 shadow-sm"
                    title="Download PDF"
                  >
                    <Download size={18} />
                  </a>
                </div>
              </div>
            ))}
          </div>

        </section>
      </main>

      <Footer />
    </div>
  );
}
