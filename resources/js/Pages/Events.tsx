"use client";

import React, { useRef } from "react";
import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import {
  CalendarDays,
  MapPin,
  Clock,
  Sparkles,
  ArrowRight,
  ExternalLink,
  Globe2,
  Building2,
  GraduationCap,
  Layers,
  Award,
  Users
} from "lucide-react";

interface EventsPageProps {
  siteContents?: Record<string, string>;
}

export default function EventsPage({ siteContents = {} }: EventsPageProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  const heroSubtitle =
    siteContents?.["events.banner.subtitle"] ||
    "Join venture masterclasses, investor demo days, and our premier global summit curated by Bennett University Centre for Innovation & Entrepreneurship.";

  const heroImage =
    siteContents?.["events.banner.image"] ||
    "/Banners/News/BU.png";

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

      tl.fromTo(
        ".bennovate-card",
        { y: 35, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: "power2.out" },
        "-=0.2"
      );
    },
    { scope: containerRef }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors selection:bg-[#C41230] selection:text-white"
    >
      <Head title="Events & Summits | Bennett University Hatchery" />
      <Navbar />

      <main className="flex-1">
        {/* ========================================================= */}
        {/* 1. HERO HEADER SECTION                                    */}
        {/* ========================================================= */}
        <section className="relative min-h-[42vh] sm:min-h-[48vh] lg:min-h-[52vh] flex flex-col justify-end overflow-hidden bg-zinc-950 pb-8 sm:pb-14 border-b border-zinc-200 dark:border-zinc-800 w-full max-w-full">
          <div className="absolute top-0 right-0 w-full h-full z-0 overflow-hidden">
            <img
              src={heroImage}
              className="w-full h-full object-cover object-right"
              alt="Bennett Events & Summits Banner"
            />
            {/* Dark Gradient Overlay */}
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

            {/* Title */}
            <h1 className="hero-reveal text-2xl sm:text-5xl lg:text-[4.2rem] font-serif font-black text-white leading-[1.08] sm:leading-[0.98] tracking-tight max-w-5xl mb-3 sm:mb-5 break-words [overflow-wrap:anywhere]">
              Events, Summits <br />
              <span className="text-[#C41230] dark:text-red-400">& Global Convenings.</span>
            </h1>

            {/* Subtitle */}
            <p className="hero-reveal text-xs sm:text-base lg:text-lg text-white/90 font-light max-w-3xl leading-relaxed mb-5">
              {heroSubtitle}
            </p>

            {/* Metric Badges */}
            <div className="hero-reveal flex flex-wrap items-center gap-3 sm:gap-5 text-white">
              <div className="stat-chip bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-[#D4AF37] block leading-none">
                  BENNOVATE 5.0
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Flagship Global Summit
                </span>
              </div>

              <div className="stat-chip bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                  25–27 Feb 2027
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Three-Day Summit
                </span>
              </div>

              <div className="stat-chip bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                  10 Domains
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Inclusive Innovation
                </span>
              </div>

              <div className="stat-chip hidden md:block bg-white/[0.08] backdrop-blur-md border border-white/15 px-4 py-2.5 sm:px-5 sm:py-3 rounded-xl min-w-[130px]">
                <span className="font-serif font-bold text-2xl sm:text-3xl text-white block leading-none">
                  Delhi NCR
                </span>
                <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-medium block mt-1.5">
                  Bennett University Campus
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ========================================================= */}
        {/* 2. SINGLE FLAGSHIP SUMMIT CARD: BENNOVATE 5.0             */}
        {/* ========================================================= */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20">
          {/* Section Heading Line */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 mb-10 border-b border-zinc-200 dark:border-zinc-800 gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#C41230] animate-pulse" />
                <span className="text-xs font-extrabold uppercase tracking-widest text-[#C41230] dark:text-red-400">
                  Featured Global Convening
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-zinc-900 dark:text-white">
                Flagship Campus Summit
              </h2>
            </div>

            <div className="flex items-center gap-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
              <span className="px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-200 dark:border-amber-800/40 font-semibold">
                Expression of Interest Live
              </span>
            </div>
          </div>

          {/* THE BENNOVATE 5.0 CARD */}
          <div className="bennovate-card group relative bg-white dark:bg-zinc-900 border-2 border-zinc-200 dark:border-zinc-800 hover:border-[#D4AF37] dark:hover:border-[#D4AF37] rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-amber-500/10 dark:hover:shadow-amber-500/5 transition-all duration-500">
            {/* Top Gold Accent Bar */}
            <div className="h-2 w-full bg-gradient-to-r from-[#C41230] via-[#D4AF37] to-[#003087]" />

            <div className="p-6 sm:p-10 lg:p-12">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                {/* Left Column: Image with badges */}
                <div className="lg:col-span-5">
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg border border-zinc-200/80 dark:border-zinc-700/60 bg-zinc-900">
                    <img
                      src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1200&q=80&auto=format&fit=crop"
                      alt="BENNOVATE 5.0 - Global Summit on Inclusive Entrepreneurship"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                    {/* Floating Pill on image */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="px-3 py-1 rounded-full text-[11px] font-black uppercase tracking-wider bg-black/75 backdrop-blur-md text-[#D4AF37] border border-[#D4AF37]/40 shadow-sm">
                        Bennett University
                      </span>
                      <span className="px-3 py-1 rounded-full text-[11px] font-bold text-white bg-red-600/90 backdrop-blur-md">
                        25–27 FEB 2027
                      </span>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="text-[11px] uppercase tracking-widest text-[#D4AF37] font-bold block mb-1">
                        Hosted by
                      </span>
                      <p className="text-sm font-medium leading-snug text-white/95 drop-shadow-md">
                        India's First School of Inclusive Entrepreneurship
                      </p>
                    </div>
                  </div>
                </div>

                {/* Right Column: Full content & CTAs */}
                <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                  <div>
                    {/* Top tags */}
                    <div className="flex flex-wrap items-center gap-2 mb-3">
                      <span className="px-3 py-1 rounded-full text-[11px] font-extrabold uppercase tracking-wider bg-red-50 text-[#C41230] dark:bg-red-950/50 dark:text-red-300 border border-red-200/60 dark:border-red-900/40">
                        Global Summit 5.0
                      </span>
                      <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 flex items-center gap-1.5">
                        <CalendarDays size={12} className="text-[#C41230]" />
                        25–27 February 2027
                      </span>
                      <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700 flex items-center gap-1.5">
                        <MapPin size={12} className="text-[#003087] dark:text-blue-400" />
                        Bennett University, Delhi NCR
                      </span>
                    </div>

                    {/* Headline */}
                    <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif font-black text-zinc-900 dark:text-white leading-tight mb-2 tracking-tight">
                      BENNOVATE 5.0
                    </h3>
                    <p className="text-sm sm:text-base font-serif italic text-[#C41230] dark:text-red-400 font-semibold mb-3">
                      The Global Summit on Inclusive Entrepreneurship & Innovation
                    </p>

                    {/* Tagline */}
                    <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 mb-4">
                      <p className="text-xs sm:text-sm font-serif font-bold text-amber-900 dark:text-amber-200">
                        "The Future of Entrepreneurship Belongs to Everyone."
                      </p>
                      <p className="text-[11px] sm:text-xs text-amber-800/80 dark:text-amber-300/80 mt-0.5 font-medium">
                        Every Human. Every Discipline. Every Possibility.
                      </p>
                    </div>

                    {/* Narrative preview */}
                    <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed font-normal mb-6">
                      For too long, entrepreneurship has been defined by founders, investors, pitches, and valuations.
                      Bennovate 5.0 broadens the definition beyond startups—uniting university leaders, corporate innovators,
                      grassroots changemakers, scientists, defense pioneers, and artists into a single global laboratory for the future of enterprise.
                    </p>

                    {/* Highlights pill grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6 text-center">
                      <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60">
                        <span className="block text-lg font-serif font-bold text-zinc-900 dark:text-white">3 Days</span>
                        <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Thematic Journey</span>
                      </div>
                      <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60">
                        <span className="block text-lg font-serif font-bold text-[#D4AF37]">10</span>
                        <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Domains</span>
                      </div>
                      <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60">
                        <span className="block text-lg font-serif font-bold text-[#C41230]">4</span>
                        <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Initiatives</span>
                      </div>
                      <div className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700/60">
                        <span className="block text-lg font-serif font-bold text-emerald-600 dark:text-emerald-400">Open</span>
                        <span className="text-[10px] text-zinc-500 uppercase tracking-wider font-semibold">Interest Form</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <Link
                      href="/events/Bennovate"
                      className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl text-sm font-bold bg-[#C41230] text-white hover:bg-[#990000] shadow-md hover:shadow-lg transition-all cursor-pointer group/cta"
                    >
                      <span>Explore Bennovate 5.0 Subpage</span>
                      <ArrowRight size={16} className="group-hover/cta:translate-x-1 transition-transform" />
                    </Link>

                    <a
                      href="https://forms.gle/ZwP39AtSmDmFJE319"
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl text-xs sm:text-sm font-bold border-2 border-[#003087] dark:border-blue-500 text-[#003087] dark:text-blue-400 hover:bg-[#003087] hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-all shadow-xs"
                    >
                      <span>Express Your Interest</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom info footer strip */}
            <div className="bg-zinc-50 dark:bg-zinc-850 px-6 sm:px-10 py-3.5 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 gap-2">
              <div className="flex items-center gap-2">
                <Building2 size={13} className="text-[#C41230]" />
                <span>Centre for Innovation & Entrepreneurship (CIE), Bennett University (The Times Group)</span>
              </div>
              <div>
                <span>Contact: Prof. Sidharth Tripathy (<a href="mailto:Sidharth.tripathy@bennett.edu" className="text-[#003087] dark:text-blue-400 font-semibold hover:underline">Sidharth.tripathy@bennett.edu</a>)</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
