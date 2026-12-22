"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { Link, usePage } from "@inertiajs/react";
import {
  Menu,
  X,
  ArrowRight,
  Shield,
  ChevronDown,
  Search,
  Sun,
  Moon
} from "lucide-react";
import ExternalOpportunitiesPopup from "@/Components/ExternalOpportunitiesPopup";
import {
  getTopBarNotices,
  getActiveAndSortedOpportunities,
  getActiveAndSortedJobs,
  ExternalOpportunity,
  JobOpening,
  NoticeItem
} from "@/lib/opportunityUtils";

type DropdownKey = "cie" | "about" | "ecosystem" | "news-events" | "programs" | "opportunity" | null;

export default function Navbar() {
  const { url, props } = usePage();
  const pathname = url;
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [currentNotice, setCurrentNotice] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey>(null);
  const [mobileExpandedTab, setMobileExpandedTab] = useState<string | null>(null);
  const [isDark, setIsDark] = useState(false);

  // Sync dark mode with html class + localStorage (Default: Light Mode)
  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const dark = stored ? stored === "dark" : false; // default light mode
    setIsDark(dark);
    document.documentElement.classList.toggle("dark", dark);
  }, []);

  const toggleDark = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    localStorage.setItem("theme", next ? "dark" : "light");
  };

  // Extract external opportunities and job openings for dynamic notices
  const extOppsProp = (props as any)?.extOpps as ExternalOpportunity[] | undefined;
  const jobOpeningsProp = (props as any)?.jobOpenings as JobOpening[] | undefined;
  const notices: NoticeItem[] = useMemo(() => {
    return getTopBarNotices(
      getActiveAndSortedOpportunities(extOppsProp),
      getActiveAndSortedJobs(jobOpeningsProp)
    );
  }, [extOppsProp, jobOpeningsProp]);

  // Rotate notices automatically
  useEffect(() => {
    if (notices.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentNotice((prev) => (prev + 1) % notices.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [notices.length]);

  const nextNotice = () => {
    if (notices.length === 0) return;
    setCurrentNotice((prev) => (prev + 1) % notices.length);
  };

  const prevNotice = () => {
    if (notices.length === 0) return;
    setCurrentNotice((prev) => (prev - 1 + notices.length) % notices.length);
  };

  // Detect scroll to style the navbar dynamically
  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const diff = currentScrollY - lastScrollY;

      if (currentScrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Hide on scroll down, show on scroll up (with a 12px threshold to prevent jitter)
      if (Math.abs(diff) > 12) {
        if (diff > 0 && currentScrollY > 120) {
          setIsVisible(false);
        } else if (diff < 0) {
          setIsVisible(true);
        }
        lastScrollY = currentScrollY;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown on outside click or ESC key
  const navRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveDropdown(null);
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isHomepage =
    pathname === "/" ||
    pathname === "/bhf/about" ||
    pathname.toLowerCase().startsWith("/events/bennovate") ||
    pathname.toLowerCase().startsWith("/events/benovate");
  const paddingClass = "py-1 sm:py-1.5";

  const navBgClass = `bg-white dark:bg-slate-950 shadow-xl border-b border-slate-200/80 dark:border-slate-800/80 ${paddingClass}`;

  const getLinkStyle = (isActive: boolean) => {
    const baseStyle = "relative overflow-hidden px-3.5 xl:px-4 py-2 rounded-full text-[13px] xl:text-[14px] font-bold tracking-tight transition-all duration-200 flex items-center space-x-1.5 cursor-pointer select-none whitespace-nowrap";

    return isActive
      ? `${baseStyle} bg-blue-900 text-white shadow-md`
      : `${baseStyle} text-slate-800 dark:text-slate-200 hover:bg-blue-900 hover:text-white dark:hover:bg-blue-900`;
  };

  const toggleMobileTab = (tab: string) => {
    setMobileExpandedTab((prev) => (prev === tab ? null : tab));
  };

  return (
    <>
      <div
        ref={navRef}
        style={{
          transition: "transform 750ms cubic-bezier(0.25, 1, 0.5, 1)"
        }}
        className={`${isHomepage ? "fixed left-0 right-0" : "sticky"} top-0 z-50 flex flex-col w-full ${isVisible ? "translate-y-0" : "-translate-y-full"}`}
      >
      {/* 1. TOP ANNOUNCEMENT BANNER */}
      {notices.length > 0 && (
        <div className="bg-blue-950 text-white text-xs py-2 px-4 flex items-center justify-between border-b border-blue-900/50 relative z-50">
          <button
            onClick={prevNotice}
            className="p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            aria-label="Previous Notice"
          >
            <span className="block border-t border-l border-white w-1.5 h-1.5 transform -rotate-45 translate-x-0.5"></span>
          </button>

          <div className="text-center font-medium overflow-hidden max-w-[85vw] sm:max-w-[80vw] truncate text-[11px] sm:text-xs">
            {(() => {
              const activeNotice = notices[currentNotice % notices.length] || notices[0];
              if (!activeNotice) return null;
              return (
                <Link
                  href={activeNotice.link}
                  className="inline-flex items-center gap-1.5 hover:text-blue-200 transition-colors group cursor-pointer"
                >
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider bg-[#C41230] text-white shrink-0">
                    {activeNotice.badge}
                  </span>
                  <span className="truncate group-hover:underline">
                    {activeNotice.text}
                  </span>
                  <ArrowRight size={11} className="inline opacity-70 group-hover:translate-x-0.5 transition-transform shrink-0" />
                </Link>
              );
            })()}
          </div>

          <button
            onClick={nextNotice}
            className="p-1 rounded-full hover:bg-white/10 transition-colors cursor-pointer shrink-0"
            aria-label="Next Notice"
          >
            <span className="block border-t border-r border-white w-1.5 h-1.5 transform rotate-45 -translate-x-0.5"></span>
          </button>
        </div>
      )}

      {/* 2. MAIN NAVBAR */}
      <nav className={`transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] relative z-50 ${navBgClass}`}>
        <div className="w-full px-3 sm:px-6 lg:px-8 xl:px-12">
          <div className="flex items-center justify-between py-1.5">

            {/* Logo Group */}
            <div className="flex-shrink-0 flex items-center space-x-2 sm:space-x-3">
              <Link href="/" className="flex items-center group bg-transparent p-1 sm:p-1.5 rounded-xl transition-shadow">
                <img
                  src="/assets/Official Logos/New BU logo png.png"
                  alt="Bennett University Logo"
                  className="h-8 sm:h-10 lg:h-11 xl:h-12 w-auto object-contain transition-all"
                />
              </Link>
              <span className="text-lg lg:text-xl xl:text-2xl font-light opacity-40 text-slate-400 dark:text-slate-600">|</span>
              <Link href="/" className="flex items-center group bg-transparent p-1 sm:p-1.5 rounded-xl transition-shadow">
                <img
                  src="/assets/Official Logos/Bennett_Hatchery logo.png"
                  alt="Bennett Hatchery Logo"
                  className="h-8 sm:h-10 lg:h-11 xl:h-12 w-auto object-contain transition-all"
                />
              </Link>
            </div>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1.5 xl:space-x-2">

              {/* 0. Home Tab */}
              <Link
                href="/"
                className={getLinkStyle(pathname === "/")}
              >
                <span>Home</span>
              </Link>

              {/* 1. CIE Dropdown Toggle */}
              <button
                onClick={() => setActiveDropdown(activeDropdown === "cie" ? null : "cie")}
                className={getLinkStyle(
                  activeDropdown === "cie" ||
                  pathname.startsWith("/bhf/governance") ||
                  pathname.startsWith("/sie") ||
                  pathname.startsWith("/bse") ||
                  pathname.startsWith("/cci") ||
                  pathname.startsWith("/cse")
                )}
                aria-expanded={activeDropdown === "cie"}
              >
                <span>CIE</span>
                <ChevronDown size={14} className={`transform transition-transform duration-200 ${activeDropdown === "cie" ? "rotate-180" : ""}`} />
              </button>

              {/* 2. About Us Dropdown Toggle */}
              <button
                onClick={() => setActiveDropdown(activeDropdown === "about" ? null : "about")}
                className={getLinkStyle(
                  activeDropdown === "about" ||
                  pathname.startsWith("/bhf/about") ||
                  pathname.startsWith("/bhf/directors-message") ||
                  pathname.startsWith("/bhf/director-message") ||
                  pathname.startsWith("/bhf/chancellor-message") ||
                  pathname.startsWith("/bhf/director-inspiration") ||
                  pathname.startsWith("/bhf/mentors") ||
                  pathname.startsWith("/bhf/resource-centre")
                )}
                aria-expanded={activeDropdown === "about"}
              >
                <span>BHF</span>
                <ChevronDown size={14} className={`transform transition-transform duration-200 ${activeDropdown === "about" ? "rotate-180" : ""}`} />
              </button>

              {/* 3. Community Dropdown Toggle */}
              <button
                onClick={() => setActiveDropdown(activeDropdown === "ecosystem" ? null : "ecosystem")}
                className={getLinkStyle(
                  activeDropdown === "ecosystem" ||
                  pathname.startsWith("/portfolio") ||
                  pathname.startsWith("/bhf/hum-club") ||
                  pathname.startsWith("/bhf/ecell") ||
                  pathname.startsWith("/bhf/service-providers") ||
                  pathname.startsWith("/bhf/partners")
                )}
                aria-expanded={activeDropdown === "ecosystem"}
              >
                <span>Community</span>
                <ChevronDown size={14} className={`transform transition-transform duration-200 ${activeDropdown === "ecosystem" ? "rotate-180" : ""}`} />
              </button>

              {/* 4. Programs Dropdown Toggle */}
              <button
                onClick={() => setActiveDropdown(activeDropdown === "programs" ? null : "programs")}
                className={getLinkStyle(
                  activeDropdown === "programs" ||
                  pathname.startsWith("/programs") ||
                  pathname.startsWith("/sie")
                )}
                aria-expanded={activeDropdown === "programs"}
              >
                <span>Programs</span>
                <ChevronDown size={14} className={`transform transition-transform duration-200 ${activeDropdown === "programs" ? "rotate-180" : ""}`} />
              </button>

              {/* 5. Opportunity Dropdown Toggle */}
              <button
                onClick={() => setActiveDropdown(activeDropdown === "opportunity" ? null : "opportunity")}
                className={getLinkStyle(
                  activeDropdown === "opportunity" ||
                  pathname.startsWith("/opportunities")
                )}
                aria-expanded={activeDropdown === "opportunity"}
              >
                <span>Opportunity</span>
                <ChevronDown size={14} className={`transform transition-transform duration-200 ${activeDropdown === "opportunity" ? "rotate-180" : ""}`} />
              </button>

              {/* 6. News & Events Dropdown Toggle */}
              <button
                onClick={() => setActiveDropdown(activeDropdown === "news-events" ? null : "news-events")}
                className={getLinkStyle(
                  activeDropdown === "news-events" ||
                  pathname.startsWith("/events") ||
                  pathname.startsWith("/news")
                )}
                aria-expanded={activeDropdown === "news-events"}
              >
                <span>News & Events</span>
                <ChevronDown size={14} className={`transform transition-transform duration-200 ${activeDropdown === "news-events" ? "rotate-180" : ""}`} />
              </button>

              {/* Search Toggle */}
              <Link href="/portfolio"
                className="p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Search Startups"
              >
                <Search size={16} />
              </Link>

              {/* Dark mode toggle — desktop */}
              <button
                onClick={toggleDark}
                className="p-2.5 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={16} /> : <Moon size={16} />}
              </button>
            </div>

            {/* Mobile menu button */}
            <div className="lg:hidden flex items-center space-x-1.5 sm:space-x-2">
              <button
                onClick={toggleDark}
                className="p-2 rounded-full border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-850 transition-colors"
                aria-label="Toggle theme"
              >
                {isDark ? <Sun size={16} /> : <Moon size={16} />}
              </button>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="inline-flex items-center justify-center p-2 rounded-full transition-colors border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-850"
                aria-label="Open navigation menu"
              >
                {isOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>

          </div>
        </div>

        {/* 3. WIDE DESKTOP DROPDOWN PANELS */}
        <div
          className={`hidden lg:grid absolute top-full left-0 right-0 z-50 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeDropdown
            ? "grid-rows-[1fr] opacity-100 pointer-events-auto translate-y-0"
            : "grid-rows-[0fr] opacity-0 pointer-events-none -translate-y-2"
            }`}
        >
          <div className="overflow-hidden min-h-0">
            <div className={`w-full px-4 sm:px-6 lg:px-8 xl:px-12 py-7 sm:py-8 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeDropdown ? "translate-y-0" : "-translate-y-3"
              }`}>
              <div className="relative">

                {/* PANEL 0: CIE */}
                <div className={`flex flex-col w-full transition-all duration-200 ${activeDropdown === "cie"
                  ? "opacity-100 pointer-events-auto relative z-10"
                  : "opacity-0 pointer-events-none absolute inset-0 z-0"
                  }`}>
                  <div className="flex items-center justify-between mb-5 pb-2 border-b border-slate-100 dark:border-slate-850">
                    <div>
                      <h3 className="text-lg font-serif font-extrabold text-slate-900 dark:text-white">
                        Centre for Innovation & Entrepreneurship
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        The core innovation ecosystem at Bennett University
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest bg-slate-50 dark:bg-slate-900/30 px-2.5 py-1 rounded-full border border-slate-200/50 dark:border-slate-800/30">
                      5 Initiatives
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-4 lg:gap-5 w-full">
                    {/* Governance */}
                    <Link href="/bhf/governance"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-5 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/bhf/governance")
                        ? "bg-blue-50 dark:bg-blue-900/40 border-blue-500 dark:border-blue-500/80 shadow-sm"
                        : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-blue-500 dark:hover:border-blue-500/80"
                        }`}
                    >
                      <div className="space-y-2">
                        <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest block">
                          Leadership
                        </span>
                        <h4 className="text-lg font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          Governance
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3">
                          Executive council, advisory board, and institutional framework steering Bennett University.
                        </p>
                      </div>
                      <div className="w-7 h-7 rounded-full bg-blue-900 text-white flex items-center justify-center mt-5 transition-transform group-hover:translate-x-1">
                        <ArrowRight size={13} />
                      </div>
                    </Link>

                    {/* SOIE */}
                    <Link href="/sie"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-5 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/sie")
                        ? "bg-red-50 dark:bg-red-900/40 border-red-500 dark:border-red-500/80 shadow-sm"
                        : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-red-500 dark:hover:border-red-500/80"
                        }`}
                    >
                      <div className="space-y-2">
                        <span className="text-[10px] font-extrabold text-red-650 uppercase tracking-widest block">
                          SOIE
                        </span>
                        <h4 className="text-lg font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          School of Inclusive Entrepreneurship
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3">
                          Empowering aspiring entrepreneurs through inclusive education and skill development.
                        </p>
                      </div>
                      <div className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center mt-5 transition-transform group-hover:translate-x-1">
                        <ArrowRight size={13} />
                      </div>
                    </Link>

                    {/* BHSE */}
                    <Link href="/bse"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-5 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/bse")
                        ? "bg-amber-50 dark:bg-amber-900/40 border-amber-500 dark:border-amber-500/80 shadow-sm"
                        : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-amber-500 dark:hover:border-amber-500/80"
                        }`}
                    >
                      <div className="space-y-2">
                        <span className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-widest block">
                          BHSEC
                        </span>
                        <h4 className="text-lg font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          Bennett High School Entrepreneurship Collaborative
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3">
                          Fostering entrepreneurial mindset at the high school level.
                        </p>
                      </div>
                      <div className="w-7 h-7 rounded-full bg-amber-500 text-white flex items-center justify-center mt-5 transition-transform group-hover:translate-x-1">
                        <ArrowRight size={13} />
                      </div>
                    </Link>

                    {/* CCI */}
                    <Link href="/cci"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-5 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/cci")
                        ? "bg-emerald-50 dark:bg-emerald-900/40 border-emerald-500 dark:border-emerald-500/80 shadow-sm"
                        : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-emerald-500 dark:hover:border-emerald-500/80"
                        }`}
                    >
                      <div className="space-y-2">
                        <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block">
                          CCI
                        </span>
                        <h4 className="text-lg font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          Centre for Corporate Innovation
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3">
                          Connecting corporate challenges with entrepreneurial solutions.
                        </p>
                      </div>
                      <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center mt-5 transition-transform group-hover:translate-x-1">
                        <ArrowRight size={13} />
                      </div>
                    </Link>

                    {/* CSE */}
                    <Link href="/cse"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-5 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/cse")
                        ? "bg-purple-50 dark:bg-purple-900/40 border-purple-500 dark:border-purple-500/80 shadow-sm"
                        : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-purple-500 dark:hover:border-purple-500/80"
                        }`}
                    >
                      <div className="space-y-2">
                        <span className="text-[10px] font-extrabold text-purple-600 dark:text-purple-400 uppercase tracking-widest block">
                          CSE & CSR
                        </span>
                        <h4 className="text-lg font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          Centre for Social Entrepreneurship & CSR
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3">
                          Driving impactful change through social enterprises and innovation.
                        </p>
                      </div>
                      <div className="w-7 h-7 rounded-full bg-purple-600 text-white flex items-center justify-center mt-5 transition-transform group-hover:translate-x-1">
                        <ArrowRight size={13} />
                      </div>
                    </Link>
                  </div>
                </div>

                {/* PANEL 1: ABOUT US */}
                <div className={`flex flex-col w-full transition-all duration-200 ${activeDropdown === "about"
                  ? "opacity-100 pointer-events-auto relative z-10"
                  : "opacity-0 pointer-events-none absolute inset-0 z-0"
                  }`}>
                  <div className="flex items-center justify-between mb-5 pb-2 border-b border-slate-100 dark:border-slate-850">
                    <div>
                      <h3 className="text-lg font-serif font-extrabold text-slate-900 dark:text-white">
                        Bennett Hatchery Foundation
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Bennett Hatchery Foundation governance, institutional leadership, team & official resources
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-red-650 uppercase tracking-widest bg-red-50 dark:bg-red-950/30 px-2.5 py-1 rounded-full border border-red-200/50 dark:border-red-900/30">
                      4 Pages
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 lg:gap-5 w-full">
                    {/* BHF */}
                    <Link href="/bhf/about"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-5 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/bhf/about") ? "bg-red-50 dark:bg-red-900/40 border-red-500 dark:border-red-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-red-500 dark:hover:border-red-500/80"}`}
                    >
                      <div className="space-y-2">
                        <span className="text-[10px] font-extrabold text-red-650 uppercase tracking-widest block">
                          Incubation Core
                        </span>
                        <h4 className="text-lg font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          About BHF
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3">
                          DPIIT-recognised incubation foundation, mission, impact metrics, and startup facilities.
                        </p>
                      </div>
                      <div className="w-7 h-7 rounded-full bg-red-600 text-white flex items-center justify-center mt-5 transition-transform group-hover:translate-x-1">
                        <ArrowRight size={13} />
                      </div>
                    </Link>

                    {/* Director's Message */}
                    <Link href="/bhf/directors-message"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-5 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/bhf/directors-message") || pathname.startsWith("/bhf/director-message") || pathname.startsWith("/bhf/chancellor-message") || pathname.startsWith("/bhf/director-inspiration") ? "bg-purple-50 dark:bg-purple-900/40 border-purple-500 dark:border-purple-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-purple-500 dark:hover:border-purple-500/80"}`}
                    >
                      <div className="space-y-2">
                        <span className="text-[10px] font-extrabold text-purple-600 dark:text-purple-400 uppercase tracking-widest block">
                          Perspective
                        </span>
                        <h4 className="text-lg font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          Director's Message
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3">
                          Strategic address and incubation vision from Prof. Sidharth Shankar Tripathy (Director, CIE).
                        </p>
                      </div>
                      <div className="w-7 h-7 rounded-full bg-purple-700 text-white flex items-center justify-center mt-5 transition-transform group-hover:translate-x-1">
                        <ArrowRight size={13} />
                      </div>
                    </Link>

                    {/* Team */}
                    <Link href="/bhf/mentors"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-5 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/bhf/mentors") ? "bg-emerald-50 dark:bg-emerald-900/40 border-emerald-500 dark:border-emerald-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-emerald-500 dark:hover:border-emerald-500/80"}`}
                    >
                      <div className="space-y-2">
                        <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block">
                          Mentors & Faculty
                        </span>
                        <h4 className="text-lg font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          Team
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3">
                          Ecosystem directors, seasoned founders, professors of practice, and venture advisors.
                        </p>
                      </div>
                      <div className="w-7 h-7 rounded-full bg-emerald-600 text-white flex items-center justify-center mt-5 transition-transform group-hover:translate-x-1">
                        <ArrowRight size={13} />
                      </div>
                    </Link>

                    {/* Resources Centre */}
                    <Link href="/bhf/resource-centre"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-5 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/bhf/resource-centre") ? "bg-amber-50 dark:bg-amber-900/40 border-amber-500 dark:border-amber-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-amber-500 dark:hover:border-amber-500/80"}`}
                    >
                      <div className="space-y-2">
                        <span className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-widest block">
                          Repository
                        </span>
                        <h4 className="text-lg font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          Resources Centre
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3">
                          Incubation policy docs, IP filing guidelines, agreements, and official founder downloads.
                        </p>
                      </div>
                      <div className="w-7 h-7 rounded-full bg-amber-600 text-white flex items-center justify-center mt-5 transition-transform group-hover:translate-x-1">
                        <ArrowRight size={13} />
                      </div>
                    </Link>
                  </div>
                </div>

                {/* PANEL 2: HATCHERY ECOSYSTEM */}
                <div className={`flex flex-col w-full transition-all duration-200 ${activeDropdown === "ecosystem"
                  ? "opacity-100 pointer-events-auto relative z-10"
                  : "opacity-0 pointer-events-none absolute inset-0 z-0"
                  }`}>
                  <div className="flex items-center justify-between mb-5 pb-2 border-b border-slate-100 dark:border-slate-850">
                    <div>
                      <h3 className="text-lg font-serif font-extrabold text-slate-900 dark:text-white">
                        Community
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Active venture cohorts, student entrepreneurship clubs, corporate sponsors & service partners
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 dark:bg-blue-950/30 px-2.5 py-1 rounded-full border border-blue-200/50 dark:border-blue-900/30">
                      5 Dedicated Pages
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-5 w-full">
                    {/* Startup Portfolio */}
                    <Link href="/portfolio"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-6 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/portfolio") ? "bg-red-50 dark:bg-red-900/40 border-red-500 dark:border-red-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-red-500 dark:hover:border-red-500/80"}`}
                    >
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-extrabold text-red-650 uppercase tracking-widest block">
                          Funded & Incubated
                        </span>
                        <h4 className="text-xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          Startup Portfolio
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3">
                          Discover 80+ startups across AI, DeepTech, FinTech, and D2C nurtured at Bennett Hatchery.
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center mt-6 transition-transform group-hover:translate-x-1">
                        <ArrowRight size={14} />
                      </div>
                    </Link>

                    {/* HUM Club */}
                    <Link href="/bhf/hum-club"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-6 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/bhf/hum-club") || pathname.startsWith("/bhf/ecell") ? "bg-blue-50 dark:bg-blue-900/40 border-blue-500 dark:border-blue-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-blue-500 dark:hover:border-blue-500/80"}`}
                    >
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest block">
                          Faculty Network
                        </span>
                        <h4 className="text-xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          HUM Club
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3">
                          40+ Bennett University faculty mentors guiding student startups, patent generation, and deeptech research.
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center mt-6 transition-transform group-hover:translate-x-1">
                        <ArrowRight size={14} />
                      </div>
                    </Link>

                    {/* External Mentors (Right to HUM Club) */}
                    <Link href="/bhf/external-mentors"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-6 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/bhf/external-mentors") || pathname.startsWith("/bhf/mentors") ? "bg-amber-50 dark:bg-amber-950/40 border-amber-500 dark:border-amber-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-amber-500 dark:hover:border-amber-500/80"}`}
                    >
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-widest block">
                          Industry & VC Network
                        </span>
                        <h4 className="text-xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          External Mentors
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3">
                          Tier-1 venture capital partners, angel syndicates, corporate executives, and IP attorneys.
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-amber-600 text-white flex items-center justify-center mt-6 transition-transform group-hover:translate-x-1">
                        <ArrowRight size={14} />
                      </div>
                    </Link>

                    {/* Service Provider */}
                    <Link href="/bhf/service-providers"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-6 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/bhf/service-providers") ? "bg-indigo-50 dark:bg-indigo-900/40 border-indigo-500 dark:border-indigo-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-indigo-500 dark:hover:border-indigo-500/80"}`}
                    >
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-extrabold text-indigo-600 dark:text-indigo-400 uppercase tracking-widest block">
                          Perks & Tooling
                        </span>
                        <h4 className="text-xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          Service Provider
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3">
                          Cloud credits (AWS $100k, MathWorks, Notion), banking partners, and IP patent drafting services.
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center mt-6 transition-transform group-hover:translate-x-1">
                        <ArrowRight size={14} />
                      </div>
                    </Link>

                    {/* Partners */}
                    <Link href="/bhf/partners"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-6 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/bhf/partners") ? "bg-emerald-50 dark:bg-emerald-900/40 border-emerald-500 dark:border-emerald-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-emerald-500 dark:hover:border-emerald-500/80"}`}
                    >
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block">
                          Government & VC
                        </span>
                        <h4 className="text-xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          Partners
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-3">
                          Government alliances (StartinUP, DPIIT, ISBA, WASME) and venture investor syndicates.
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center mt-6 transition-transform group-hover:translate-x-1">
                        <ArrowRight size={14} />
                      </div>
                    </Link>
                  </div>
                </div>

                {/* PANEL 3: NEWS & EVENTS */}
                <div className={`flex flex-col w-full transition-all duration-200 ${activeDropdown === "news-events"
                  ? "opacity-100 pointer-events-auto relative z-10"
                  : "opacity-0 pointer-events-none absolute inset-0 z-0"
                  }`}>
                  <div className="flex items-center justify-between mb-5 pb-2 border-b border-slate-100 dark:border-slate-850">
                    <div>
                      <h3 className="text-lg font-serif font-extrabold text-slate-900 dark:text-white">
                        News & Events
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Explore internal campus bootcamps, workshops, external summits, and ecosystem announcements
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-red-650 uppercase tracking-widest bg-red-50 dark:bg-red-950/30 px-2.5 py-1 rounded-full border border-red-200/50 dark:border-red-900/30">
                      2 Dedicated Pages
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-4xl mx-auto">
                    {/* BU Events */}
                    <Link href="/events"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-6 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/events") ? "bg-red-50 dark:bg-red-900/40 border-red-500 dark:border-red-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-red-500 dark:hover:border-red-500/80"}`}
                    >
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-extrabold text-red-650 uppercase tracking-widest block">
                          Campus Activities
                        </span>
                        <h4 className="text-2xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          BU
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                          Flagship: Bennovate 5.0 Global Summit on Inclusive Entrepreneurship, on-campus venture workshops, and Demo Days.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-red-600 mt-6 group-hover:underline">
                        <span>View BU Events & Bennovate 5.0</span>
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>

                    {/* External News */}
                    <Link href="/news"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-6 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/news") ? "bg-blue-50 dark:bg-blue-900/40 border-blue-500 dark:border-blue-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-blue-500 dark:hover:border-blue-500/80"}`}
                    >
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest block">
                          National & Global
                        </span>
                        <h4 className="text-2xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          External
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                          Read national startup news, state incubator milestones, press coverage, and global summit participation.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 mt-6 group-hover:underline">
                        <span>Browse External News</span>
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </div>
                </div>

                {/* PANEL 4: PROGRAMS */}
                <div className={`flex flex-col w-full transition-all duration-200 ${activeDropdown === "programs"
                  ? "opacity-100 pointer-events-auto relative z-10"
                  : "opacity-0 pointer-events-none absolute inset-0 z-0"
                  }`}>
                  <div className="flex items-center justify-between mb-5 pb-2 border-b border-slate-100 dark:border-slate-850">
                    <div>
                      <h3 className="text-lg font-serif font-extrabold text-slate-900 dark:text-white">
                        Programs
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Structured venture development pipelines from initial concept validation to full-scale incubation
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-purple-600 uppercase tracking-widest bg-purple-50 dark:bg-purple-950/30 px-2.5 py-1 rounded-full border border-purple-200/50 dark:border-purple-900/30">
                      3 Dedicated Tracks
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full max-w-7xl mx-auto">
                    {/* Pre Incubation (EBC) */}
                    <Link href="/programs/pre-incubation"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-6 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/programs/pre-incubation") ? "bg-red-50 dark:bg-red-900/40 border-red-500 dark:border-red-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-red-500 dark:hover:border-red-500/80"}`}
                    >
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-extrabold text-red-650 uppercase tracking-widest block">
                          Pre Incubation
                        </span>
                        <h4 className="text-2xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          EBC
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                          Entrepreneurship Boot Camp (EBC) — 8-week intensive venture-building, idea validation, prototype building & Founders Dating.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-red-600 mt-6 group-hover:underline">
                        <span>Explore Pre-Incubation Track</span>
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>

                    {/* Incubation (CatalytiX) */}
                    <Link href="/programs/incubation"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-6 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/programs/incubation") ? "bg-purple-50 dark:bg-purple-900/40 border-purple-500 dark:border-purple-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-purple-500 dark:hover:border-purple-500/80"}`}
                    >
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-extrabold text-purple-600 dark:text-purple-400 uppercase tracking-widest block">
                          Incubation
                        </span>
                        <h4 className="text-2xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          CatalytiX
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                          Full-stack incubation program offering dedicated workspaces, corporate advisory, intellectual property filing, and seed capital.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-purple-600 dark:text-purple-400 mt-6 group-hover:underline">
                        <span>Explore Incubation Track</span>
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>

                    {/* Accelerator (BHF Accelerator) */}
                    <Link href="/programs/accelerator"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-6 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/programs/accelerator") ? "bg-blue-50 dark:bg-blue-900/40 border-blue-500 dark:border-blue-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-blue-500 dark:hover:border-blue-500/80"}`}
                    >
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest block">
                          Accelerator
                        </span>
                        <h4 className="text-2xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          BHF Accelerator
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                          Intensive mentorship, market access, industry connections, and strategic support for promising startups ready to scale.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 mt-6 group-hover:underline">
                        <span>Explore Accelerator Track</span>
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>

                    {/* SpaceTech */}
                    <Link href="/programs/spacetech"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-6 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/programs/spacetech") ? "bg-amber-50 dark:bg-amber-900/40 border-amber-500 dark:border-amber-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-amber-500 dark:hover:border-amber-500/80"}`}
                    >
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 uppercase tracking-widest block">
                          Space Economy
                        </span>
                        <h4 className="text-2xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          SpaceTech
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                          Venture-building platform for innovators shaping the future of India's space economy.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400 mt-6 group-hover:underline">
                        <span>Explore SpaceTech</span>
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </div>
                </div>

                {/* PANEL 5: OPPORTUNITY */}
                <div className={`flex flex-col w-full transition-all duration-200 ${activeDropdown === "opportunity"
                  ? "opacity-100 pointer-events-auto relative z-10"
                  : "opacity-0 pointer-events-none absolute inset-0 z-0"
                  }`}>
                  <div className="flex items-center justify-between mb-5 pb-2 border-b border-slate-100 dark:border-slate-850">
                    <div>
                      <h3 className="text-lg font-serif font-extrabold text-slate-900 dark:text-white">
                        Opportunity
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                        Funding capital, state incubation grants, accelerator fellowships, and hackathon challenges
                      </p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 dark:bg-emerald-950/30 px-2.5 py-1 rounded-full border border-emerald-200/50 dark:border-emerald-900/30">
                      3 Dedicated Portals
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-6xl mx-auto">
                    {/* Internal */}
                    <Link href="/opportunities/internal"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-6 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/opportunities/internal") ? "bg-emerald-50 dark:bg-emerald-900/40 border-emerald-500 dark:border-emerald-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-emerald-500 dark:hover:border-emerald-500/80"}`}
                    >
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block">
                          Institutional Funding
                        </span>
                        <h4 className="text-2xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          Internal
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                          Bennett Hatchery Foundation seed capital grants, student venture awards, prototyping funds, and faculty research grants.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 mt-6 group-hover:underline">
                        <span>Apply for Internal Grants</span>
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>

                    {/* External */}
                    <Link href="/opportunities/external"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-6 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/opportunities/external") ? "bg-blue-50 dark:bg-blue-900/40 border-blue-500 dark:border-blue-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-blue-500 dark:hover:border-blue-500/80"}`}
                    >
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest block">
                          Govt & External Grants
                        </span>
                        <h4 className="text-2xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          External
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                          StartinUP UP state incentives, Startup India DPIIT seed schemes, DST-NIDHI, BIRAC BIG, and international pitch challenges.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-blue-600 dark:text-blue-400 mt-6 group-hover:underline">
                        <span>View External Opportunities</span>
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>

                    {/* Internships */}
                    <Link href="/opportunities/internships"
                      onClick={() => setActiveDropdown(null)}
                      className={`group p-6 rounded-2xl border flex flex-col justify-between transition-all hover:scale-[1.01] ${pathname.startsWith("/opportunities/internships") ? "bg-purple-50 dark:bg-purple-900/40 border-purple-500 dark:border-purple-500/80 shadow-sm" : "bg-slate-50 dark:bg-slate-900/60 border-slate-200/60 dark:border-slate-800/80 hover:border-purple-500 dark:hover:border-purple-500/80"}`}
                    >
                      <div className="space-y-2.5">
                        <span className="text-[10px] font-extrabold text-purple-600 dark:text-purple-400 uppercase tracking-widest block">
                          Careers & Roles
                        </span>
                        <h4 className="text-2xl font-serif font-extrabold text-slate-900 dark:text-white leading-tight">
                          Internships
                        </h4>
                        <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
                          Explore startup internships, campus ambassador roles, and full-time career opportunities within the BHF ecosystem.
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-xs font-bold text-purple-600 dark:text-purple-400 mt-6 group-hover:underline">
                        <span>View Internships</span>
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>

        {/* 4. MOBILE DRAWER PANEL */}
        <div
          className={`lg:hidden transition-all duration-300 ease-in-out border-b border-slate-200/50 dark:border-slate-800 bg-white dark:bg-slate-900 ${isOpen ? "max-h-[90vh] opacity-100 py-4 overflow-y-auto" : "max-h-0 opacity-0 overflow-hidden"
            }`}
        >
          <div className="px-3 pt-1 pb-4 space-y-2">

            {/* Home Mobile Link */}
            <Link
              href="/"
              onClick={() => setIsOpen(false)}
              className={`flex items-center justify-between px-4 py-2.5 text-sm font-bold rounded-xl border transition-colors ${pathname === "/"
                ? "bg-blue-900 text-white border-blue-900"
                : "text-slate-800 dark:text-slate-200 border-slate-200/60 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-850/50"
                }`}
            >
              <span>Home</span>
            </Link>

            {/* CIE Mobile Accordion */}
            <div className="border border-slate-200/60 dark:border-slate-800 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleMobileTab("cie")}
                className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-bold text-slate-800 dark:text-slate-200 bg-slate-50/70 dark:bg-slate-850/50"
              >
                <span>CIE</span>
                <ChevronDown size={15} className={`transform transition-transform ${mobileExpandedTab === "cie" ? "rotate-180" : ""}`} />
              </button>
              {mobileExpandedTab === "cie" && (
                <div className="p-2 space-y-1 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                  <Link href="/bhf/governance" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/bhf/governance") ? "text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    Governance
                  </Link>
                  <Link href="/sie" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/sie") ? "text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    School of Inclusive Entrepreneurship
                  </Link>
                  <Link href="/bse" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/bse") ? "text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    Bennett High School Entrepreneurship Collaborative
                  </Link>
                  <Link href="/cci" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/cci") ? "text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    Centre for Corporate Innovation
                  </Link>
                  <Link href="/cse" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/cse") ? "text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    Centre for Social Entrepreneurship & CSR
                  </Link>
                </div>
              )}
            </div>

            {/* About Us Mobile Accordion */}
            <div className="border border-slate-200/60 dark:border-slate-800 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleMobileTab("about")}
                className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-bold text-slate-800 dark:text-slate-200 bg-slate-50/70 dark:bg-slate-850/50"
              >
                <span>BHF</span>
                <ChevronDown size={15} className={`transform transition-transform ${mobileExpandedTab === "about" ? "rotate-180" : ""}`} />
              </button>
              {mobileExpandedTab === "about" && (
                <div className="p-2 space-y-1 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                  <Link href="/bhf/about" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/bhf/about") ? "text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    About BHF (Bennett Hatchery Foundation)
                  </Link>
                  <Link href="/bhf/directors-message" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/bhf/directors-message") || pathname.startsWith("/bhf/director-message") || pathname.startsWith("/bhf/chancellor-message") || pathname.startsWith("/bhf/director-inspiration") ? "text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    Director's Message
                  </Link>
                  <Link href="/bhf/mentors" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/bhf/mentors") ? "text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    Team & Mentors
                  </Link>
                  <Link href="/bhf/resource-centre" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/bhf/resource-centre") ? "text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    Resources Centre
                  </Link>
                </div>
              )}
            </div>

            {/* Community Mobile Accordion */}
            <div className="border border-slate-200/60 dark:border-slate-800 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleMobileTab("ecosystem")}
                className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-bold text-slate-800 dark:text-slate-200 bg-slate-50/70 dark:bg-slate-850/50"
              >
                <span>Community</span>
                <ChevronDown size={15} className={`transform transition-transform ${mobileExpandedTab === "ecosystem" ? "rotate-180" : ""}`} />
              </button>
              {mobileExpandedTab === "ecosystem" && (
                <div className="p-2 space-y-1 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                  <Link href="/portfolio" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/portfolio") ? "text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    Startup Portfolio
                  </Link>
                  <Link href="/bhf/hum-club" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/bhf/hum-club") || pathname.startsWith("/bhf/ecell") ? "text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    HUM Club
                  </Link>
                  <Link href="/bhf/external-mentors" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/bhf/external-mentors") || pathname.startsWith("/bhf/mentors") ? "text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    External Mentors
                  </Link>
                  <Link href="/bhf/service-providers" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/bhf/service-providers") ? "text-indigo-700 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    Service Provider
                  </Link>
                  <Link href="/bhf/partners" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/bhf/partners") ? "text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    Partners
                  </Link>
                </div>
              )}
            </div>

            {/* Programs Mobile Accordion */}
            <div className="border border-slate-200/60 dark:border-slate-800 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleMobileTab("programs")}
                className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-bold text-slate-800 dark:text-slate-200 bg-slate-50/70 dark:bg-slate-850/50"
              >
                <span>Programs</span>
                <ChevronDown size={15} className={`transform transition-transform ${mobileExpandedTab === "programs" ? "rotate-180" : ""}`} />
              </button>
              {mobileExpandedTab === "programs" && (
                <div className="p-2 space-y-1 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                  <Link href="/programs/pre-incubation" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/programs/pre-incubation") ? "text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    EBC (Pre-Incubation)
                  </Link>
                  <Link href="/programs/incubation" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/programs/incubation") ? "text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    CatalytiX (Incubation)
                  </Link>
                  <Link href="/programs/accelerator" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/programs/accelerator") ? "text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    BHF Accelerator
                  </Link>
                  <Link href="/programs/spacetech" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/programs/spacetech") ? "text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    SpaceTech Venture Cohort
                  </Link>
                </div>
              )}
            </div>

            {/* Opportunity Mobile Accordion */}
            <div className="border border-slate-200/60 dark:border-slate-800 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleMobileTab("opportunity")}
                className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-bold text-slate-800 dark:text-slate-200 bg-slate-50/70 dark:bg-slate-850/50"
              >
                <span>Opportunity</span>
                <ChevronDown size={15} className={`transform transition-transform ${mobileExpandedTab === "opportunity" ? "rotate-180" : ""}`} />
              </button>
              {mobileExpandedTab === "opportunity" && (
                <div className="p-2 space-y-1 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                  <Link href="/opportunities/internal" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/opportunities/internal") ? "text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    Internal Funding & Grants
                  </Link>
                  <Link href="/opportunities/external" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/opportunities/external") ? "text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    External Opportunities & Hackathons
                  </Link>
                  <Link href="/opportunities/internships" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/opportunities/internships") ? "text-purple-700 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    Internship Opportunities
                  </Link>
                </div>
              )}
            </div>

            {/* News & Events Mobile Accordion */}
            <div className="border border-slate-200/60 dark:border-slate-800 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleMobileTab("news-events")}
                className="w-full flex items-center justify-between px-4 py-2.5 text-sm font-bold text-slate-800 dark:text-slate-200 bg-slate-50/70 dark:bg-slate-850/50"
              >
                <span>News & Events</span>
                <ChevronDown size={15} className={`transform transition-transform ${mobileExpandedTab === "news-events" ? "rotate-180" : ""}`} />
              </button>
              {mobileExpandedTab === "news-events" && (
                <div className="p-2 space-y-1 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
                  <Link href="/events" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/events") ? "text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    BU Events & Bennovate 5.0
                  </Link>
                  <Link href="/news" onClick={() => setIsOpen(false)} className={`block px-3 py-2 rounded-lg text-xs font-semibold ${pathname.startsWith("/news") ? "text-blue-700 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30" : "text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"}`}>
                    External News & Summits
                  </Link>
                </div>
              )}
            </div>

            {/* Admin Login */}
            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
              <Link href="/dashboard"
                onClick={() => setIsOpen(false)}
                className="flex items-center justify-center space-x-2 w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800"
              >
                <Shield size={16} />
                <span>Admin Login</span>
              </Link>
            </div>

          </div>
        </div>
      </nav>
    </div>
    <ExternalOpportunitiesPopup />
  </>
  );
}
