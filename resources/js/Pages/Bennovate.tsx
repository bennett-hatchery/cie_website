import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@inertiajs/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ChevronDown, ChevronLeft, ChevronRight, Minus, Plus } from "lucide-react";

import BennovateLayout from "@/Components/Bennovate/layout/BennovateLayout";
import BennovateHero from "@/Components/Bennovate/BennovateHero";
import BennovateRegistrationSection from "@/Components/Bennovate/BennovateRegistrationSection";
import FlexCarousel from "@/Components/FlexCarousel";
import GlobalSummitMap from "@/Components/ui/GlobalSummitMap";
import { useBennovateMotion } from "@/Components/Bennovate/useBennovateMotion";

import { BENNOVATE_DOMAINS } from "@/data/bennovate/domains";
import {
  CULTURAL_EXTENSION,
  DELEGATION_PROFILES,
  INDIA_PILLARS,
  INTEREST_FORM_URL,
  PROPOSED_COMMITMENTS,
  SUMMIT_AT_A_GLANCE,
} from "@/data/bennovate/manifesto";
import {
  SECRETARIAT_CONTACT,
  SPEAKER_LINEUP_STATUS,
} from "@/data/bennovate/leadership";
import { BENNOVATE_PARTNER_GROUPS } from "@/data/bennovate/partners";
import { SUMMIT_FAQS } from "@/data/bennovate/faqs";

gsap.registerPlugin(ScrollTrigger);

const BENNOVATE_EVENT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Bennovate 5.0 — Global Summit on Inclusive Entrepreneurship & Innovation",
  startDate: "2027-02-25T09:00:00+05:30",
  endDate: "2027-02-27T19:00:00+05:30",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  location: {
    "@type": "Place",
    name: "Bennett University",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Plot Nos 8-11, TechZone II",
      addressLocality: "Greater Noida",
      addressRegion: "Uttar Pradesh",
      postalCode: "201310",
      addressCountry: "IN",
    },
  },
  organizer: {
    "@type": "Organization",
    name: "Centre for Innovation & Entrepreneurship (CIE), Bennett University",
    url: "https://cie.bennett.edu.in/events/Bennovate",
  },
  description:
    "The fifth edition of Bennovate, convened by Bennett University, The Times Group, and India's First School of Inclusive Entrepreneurship from 25–27 February 2027.",
};

interface SummitExperienceRow {
  id: string;
  title: string;
  description: string;
  actionLabel: string;
  actionHref: string;
  image: string;
  imageAlt: string;
}

const SUMMIT_EXPERIENCES: SummitExperienceRow[] = [
  {
    id: "delegates",
    title: "Delegates & Leaders",
    description: "Attend curated dialogues and connect with global leaders.",
    actionLabel: "Explore delegate and VIP passes",
    actionHref: "/events/Bennovate/attend#passes",
    image: "/assets/Bennovate/passes/early-bird-keynote.jpg",
    imageAlt: "Keynote speaker addressing delegates in the plenary auditorium",
  },
  {
    id: "startups",
    title: "Startups & Exhibitors",
    description: "Showcase your venture and meet investors.",
    actionLabel: "Apply to exhibit",
    actionHref: "/events/Bennovate/attend#expo",
    image: "/assets/Bennovate/summit-archives/bennovate-startup-exhibition-demo.jpeg",
    imageAlt: "Founders and visitors at Bennovate Startup Exhibition",
  },
  {
    id: "students",
    title: "Students & Innovators",
    description: "Build ideas, compete and explore startup careers.",
    actionLabel: "Discover competitions",
    actionHref: "/events/Bennovate/attend#competitions",
    image: "/assets/Bennovate/summit-archives/bennovate-ideathon-stage.jpeg",
    imageAlt: "Student teams participating in the Bennovate Ideathon",
  },
  {
    id: "partners",
    title: "Partners & Investors",
    description: "Explore collaboration and sponsorship.",
    actionLabel: "Explore partnership opportunities",
    actionHref: "/events/Bennovate/partners",
    image: "/assets/Bennovate/summit-archives/bennovate-times-group-inaugural.jpeg",
    imageAlt: "Bennovate leadership fireside discussion on the main stage",
  },
];

export default function Bennovate() {
  const lenisRef = useRef<Lenis | null>(null);
  const domainsTrackRef = useRef<HTMLDivElement>(null);
  const audienceSectionRef = useRef<HTMLElement>(null);
  const pageMotionRef = useRef<HTMLDivElement>(null);

  const [activeAudienceId, setActiveAudienceId] = useState<string>(
    DELEGATION_PROFILES[0].id
  );
  const [audienceVisible, setAudienceVisible] = useState<boolean>(false);
  const [activeDomainIdx, setActiveDomainIdx] = useState<number>(0);
  const [openFaqId, setOpenFaqId] = useState<string>(SUMMIT_FAQS[0].id);

  useEffect(() => {
    const isDesktop =
      typeof window !== "undefined" &&
      window.innerWidth >= 1024 &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let lenis: Lenis | null = null;
    let rafUpdate: ((time: number) => void) | null = null;

    if (isDesktop) {
      lenis = new Lenis({
        duration: 1.08,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: "vertical",
        smoothWheel: true,
      });
      lenisRef.current = lenis;
      (window as { __lenis?: Lenis | null }).__lenis = lenis;
      lenis.on("scroll", ScrollTrigger.update);
      rafUpdate = (time: number) => {
        lenis?.raf(time * 1000);
      };
      gsap.ticker.add(rafUpdate);
      gsap.ticker.lagSmoothing(0);
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("load", onLoad);
      if (lenis && rafUpdate) {
        gsap.ticker.remove(rafUpdate);
        lenis.destroy();
      }
      lenisRef.current = null;
      if ((window as { __lenis?: Lenis | null }).__lenis) {
        (window as { __lenis?: Lenis | null }).__lenis = null;
      }
    };
  }, []);

  useBennovateMotion(pageMotionRef);

  // Preload Who Attends cohort photos and track viewport visibility for 5.5s cycle
  useEffect(() => {
    const el = audienceSectionRef.current;
    if (!el || typeof window === "undefined") return;

    const io = new IntersectionObserver(
      ([entry]) => {
        setAudienceVisible(entry.isIntersecting);
        if (entry.isIntersecting) {
          DELEGATION_PROFILES.forEach((p) => {
            const preload = new Image();
            preload.src = p.image;
          });
        }
      },
      { rootMargin: "150px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-advance Who Attends showcase every 5.5s on desktop while visible
  useEffect(() => {
    if (typeof window === "undefined" || !audienceVisible) return;
    if (window.innerWidth < 1024) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const timer = window.setTimeout(() => {
      if (document.hidden) return;
      setActiveAudienceId((curr) => {
        const idx = DELEGATION_PROFILES.findIndex((p) => p.id === curr);
        const nextIdx = (idx + 1) % DELEGATION_PROFILES.length;
        return DELEGATION_PROFILES[nextIdx].id;
      });
    }, 5500);

    return () => window.clearTimeout(timer);
  }, [activeAudienceId, audienceVisible]);

  const carouselItems = useMemo(
    () =>
      BENNOVATE_DOMAINS.map((d) => ({
        src: d.image,
        title: d.title,
        subtitle: `${d.num} — ${d.tagline}`,
      })),
    []
  );

  const activeAudience = useMemo(
    () =>
      DELEGATION_PROFILES.find((p) => p.id === activeAudienceId) ||
      DELEGATION_PROFILES[0],
    [activeAudienceId]
  );

  const activeDomain =
    BENNOVATE_DOMAINS[activeDomainIdx] || BENNOVATE_DOMAINS[0];

  const handleDomainSelect = (idx: number) => {
    setActiveDomainIdx(idx);
    const flexEl = domainsTrackRef.current?.querySelector(".flex-carousel") as
      | (HTMLElement & { __goToIndex?: (n: number) => void })
      | null;
    if (flexEl && typeof flexEl.__goToIndex === "function") {
      flexEl.__goToIndex(idx);
    }
  };

  const handlePrevDomain = () => {
    const next =
      (activeDomainIdx - 1 + BENNOVATE_DOMAINS.length) %
      BENNOVATE_DOMAINS.length;
    handleDomainSelect(next);
  };

  const handleNextDomain = () => {
    const next = (activeDomainIdx + 1) % BENNOVATE_DOMAINS.length;
    handleDomainSelect(next);
  };

  return (
    <BennovateLayout
      title="Bennovate 5.0 — Global Summit on Inclusive Entrepreneurship & Innovation"
      description="Presented by Bennett University, The Times Group, and India's First School of Inclusive Entrepreneurship. 25–27 February 2027 in Delhi NCR, India."
      canonicalPath="/events/Bennovate"
      heroOverlay={true}
      structuredData={BENNOVATE_EVENT_SCHEMA}
    >
      <div ref={pageMotionRef} className="w-full overflow-x-clip">
        {/* 1. PRESERVED HERO */}
        <BennovateHero />

        {/* 2. CONVENOR'S INVITATION (Deliberate Deep Navy Storytelling Band + Hanging Quote) */}
        <section
          id="leadership"
          className="py-14 sm:py-18 lg:py-22 px-5 sm:px-8 lg:px-12 bg-[#091426] text-white border-t border-white/10"
        >
          <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-4">
              <div
                data-bv-reveal="clip-image"
                className="overflow-hidden bg-[#142A50]"
              >
                <img
                  src={SECRETARIAT_CONTACT.photo}
                  alt={SECRETARIAT_CONTACT.name}
                  className="w-full h-[380px] sm:h-[460px] object-cover object-top"
                  loading="eager"
                />
              </div>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-[14px] font-semibold uppercase tracking-wider text-slate-300">
                Convenor&apos;s Invitation
              </p>
              <blockquote
                data-bv-reveal="masked-title"
                className="bennovate-hanging-quote bv-quote text-white"
              >
                {SECRETARIAT_CONTACT.quote}
              </blockquote>

              <div className="pt-5 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
                <div className="space-y-1">
                  <div className="text-[19px] font-bold text-white">
                    {SECRETARIAT_CONTACT.name}
                  </div>
                  <div className="space-y-0.5 text-[15px] text-slate-300 leading-snug">
                    {SECRETARIAT_CONTACT.titles.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                  <div className="text-[14px] text-slate-400 pt-0.5">
                    Bennett University (The Times Group)
                  </div>
                </div>

                <div className="space-y-1.5 text-[15px] text-slate-300">
                  <div>
                    <a
                      href={`mailto:${SECRETARIAT_CONTACT.emails[0]}`}
                      className="hover:text-white underline underline-offset-4"
                    >
                      {SECRETARIAT_CONTACT.emails[0]}
                    </a>
                  </div>
                  <div>
                    <a
                      href={`mailto:${SECRETARIAT_CONTACT.emails[1]}`}
                      className="hover:text-white underline underline-offset-4"
                    >
                      {SECRETARIAT_CONTACT.emails[1]}
                    </a>
                  </div>
                  <div className="bv-meta text-slate-300 pt-1">
                    {SECRETARIAT_CONTACT.phone}
                  </div>
                </div>
              </div>

              <div>
                <Link
                  href="/events/Bennovate/leadership"
                  className="bennovate-link text-[16px] text-white py-1.5"
                >
                  View Complete Institutional Leadership
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SUMMIT AT A GLANCE */}
        <section
          aria-label="Summit at a glance"
          className="bg-white dark:bg-[#070B12] border-b border-[#E2E6EE] dark:border-zinc-800"
        >
          <div className="max-w-[1520px] mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-10">
            <div
              data-bv-reveal="stagger-group"
              className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-6"
            >
              {SUMMIT_AT_A_GLANCE.map((fact, idx) => (
                <div
                  key={fact.value}
                  data-bv-stagger-item=""
                  className={`space-y-1.5 ${idx > 0
                    ? "lg:border-l lg:border-[#E2E6EE] lg:dark:border-zinc-800 lg:pl-7"
                    : ""
                    }`}
                >
                  <div className="bv-h3 font-extrabold text-[#101828] dark:text-white tracking-tight">
                    {fact.value}
                  </div>
                  <div className="text-[15px] font-bold text-[#A42135] dark:text-[#F48B9B]">
                    {fact.label}
                  </div>
                  <p className="text-[14.5px] leading-snug text-[#475467] dark:text-zinc-400">
                    {fact.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. WHO SHOULD ATTEND (Interactive Audience Explorer) */}
        <section
          ref={audienceSectionRef}
          id="who-attends"
          className="py-12 sm:py-16 lg:py-20 px-5 sm:px-8 lg:px-12 bg-[#F5F6F8] dark:bg-[#0E1624] border-b border-[#E2E6EE] dark:border-zinc-800"
        >
          <div className="max-w-[1520px] mx-auto space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7">
                <h2
                  data-bv-reveal="masked-title"
                  className="bv-h2 text-[#101828] dark:text-white"
                >
                  Who Attends Bennovate 5.0
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="bv-body text-[#475467] dark:text-zinc-300">
                  Seven institutional and founder cohorts converge across the three-day Main Stage Summit, closed-door policy roundtables, and Expo arenas.
                </p>
              </div>
            </div>

            {/* Desktop 5/7 Equal-Height Explorer */}
            <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-stretch">
              <div
                className="lg:col-span-5 border-t border-[#E2E6EE] dark:border-zinc-800 flex flex-col justify-between"
                role="tablist"
                aria-label="Delegation profiles"
              >
                {DELEGATION_PROFILES.map((profile) => {
                  const isActive = profile.id === activeAudience.id;
                  return (
                    <button
                      key={profile.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveAudienceId(profile.id)}
                      className={`relative overflow-hidden w-full flex-1 text-left py-3.5 px-4 border-b border-[#E2E6EE] dark:border-zinc-800 transition-colors flex items-center justify-between gap-4 min-h-[60px] ${isActive
                        ? "bg-white dark:bg-[#070B12] text-[#101828] dark:text-white"
                        : "text-[#475467] dark:text-zinc-400 hover:bg-white/60 dark:hover:bg-zinc-900/50 hover:text-[#101828] dark:hover:text-white"
                        }`}
                    >
                      {isActive && (
                        <>
                          <span
                            key={`bar-${profile.id}`}
                            aria-hidden="true"
                            className="bv-audience-row-bar"
                          />
                          {audienceVisible ? (
                            <span
                              key={`fill-${profile.id}`}
                              aria-hidden="true"
                              className="bv-audience-row-fill"
                            />
                          ) : (
                            <span
                              aria-hidden="true"
                              className="absolute inset-0 bg-[#A42135]/10 dark:bg-[#A42135]/25 pointer-events-none z-0"
                            />
                          )}
                        </>
                      )}
                      <div className="relative z-10">
                        <div
                          className={`text-[16.5px] leading-snug ${isActive
                            ? "font-bold text-[#A42135] dark:text-[#F48B9B]"
                            : "font-semibold"
                            }`}
                        >
                          {profile.role}
                        </div>
                        <div className="text-[13px] text-[#475467] dark:text-zinc-400 mt-0.5">
                          {profile.sub}
                        </div>
                      </div>
                      <span className={`relative z-10 bv-meta shrink-0 text-[11.5px] font-semibold uppercase tracking-wider ${isActive ? "text-[#A42135] dark:text-[#F48B9B]" : "text-[#142A50] dark:text-slate-300"}`}>
                        {isActive ? "Selected" : "View"}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                key={activeAudience.id}
                className="lg:col-span-7 bv-panel-enter bg-white dark:bg-[#070B12] border border-[#E2E6EE] dark:border-zinc-800 flex flex-col justify-between"
              >
                <div className="bv-photo-frame relative overflow-hidden bg-zinc-900">
                  <img
                    src={activeAudience.image}
                    alt={activeAudience.imageAlt}
                    className="w-full h-[430px] object-cover object-center"
                  />
                  {audienceVisible && (
                    <div
                      key={`progress-${activeAudience.id}`}
                      aria-hidden="true"
                      className="bv-audience-progress absolute bottom-0 inset-x-0 h-[3px] bg-[#A42135]"
                    />
                  )}
                </div>
                <div className="p-7 space-y-4">
                  <div className="space-y-1">
                    <div className="text-[14px] font-bold text-[#A42135] dark:text-[#F48B9B]">
                      {activeAudience.sub}
                    </div>
                    <h3 className="bv-h3 text-[#101828] dark:text-white">
                      {activeAudience.role}
                    </h3>
                  </div>
                  <p className="bv-body text-[#475467] dark:text-zinc-300">
                    {activeAudience.description}
                  </p>
                  <div className="pt-1">
                    <Link
                      href={activeAudience.pathwayHref}
                      className="bennovate-link text-[16px] text-[#142A50] dark:text-white py-1.5"
                    >
                      {activeAudience.pathwayLabel}
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile Expandable Accordion */}
            <div className="lg:hidden border-t border-[#E2E6EE] dark:border-zinc-800">
              {DELEGATION_PROFILES.map((profile) => {
                const isOpen = profile.id === activeAudience.id;
                return (
                  <div
                    key={profile.id}
                    className="border-b border-[#E2E6EE] dark:border-zinc-800"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setActiveAudienceId(isOpen ? "" : profile.id)
                      }
                      className="w-full min-h-[54px] py-3.5 px-2 flex items-center justify-between gap-4 text-left"
                    >
                      <div>
                        <div className="text-[17px] font-bold text-[#101828] dark:text-white">
                          {profile.role}
                        </div>
                        <div className="text-[13.5px] text-[#475467] dark:text-zinc-400">
                          {profile.sub}
                        </div>
                      </div>
                      <ChevronDown
                        className={`w-5 h-5 shrink-0 text-[#475467] transition-transform duration-300 ${isOpen ? "rotate-180 text-[#A42135]" : ""
                          }`}
                      />
                    </button>
                    <div
                      data-open={isOpen}
                      aria-hidden={!isOpen}
                      className="bv-collapse"
                    >
                      <div className="bv-collapse-inner">
                        <div className="pb-5 px-2 space-y-3">
                          <img
                            src={profile.image}
                            alt={profile.imageAlt}
                            className="w-full h-[220px] object-cover"
                            loading="lazy"
                          />
                          <p className="bv-body text-[#475467] dark:text-zinc-300">
                            {profile.description}
                          </p>
                          <Link
                            href={profile.pathwayHref}
                            tabIndex={isOpen ? 0 : -1}
                            className="bennovate-link text-[15.5px] text-[#142A50] dark:text-white py-1"
                          >
                            {profile.pathwayLabel}
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. GLOBAL SPEAKERS & PATRONS' CIRCLE */}
        <section
          id="speakers"
          className="py-12 sm:py-16 lg:py-20 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12] border-b border-[#E2E6EE] dark:border-zinc-800"
        >
          <div className="max-w-[1520px] mx-auto space-y-8 lg:space-y-10">
            {/* Row 1: Editorial Header Split */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
              <div className="lg:col-span-7 space-y-3">
                <h2
                  data-bv-reveal="masked-title"
                  className="bv-h2 text-[#101828] dark:text-white"
                >
                  {SPEAKER_LINEUP_STATUS.headline}
                </h2>
                <p className="text-[16.5px] font-semibold text-[#A42135] dark:text-[#F48B9B] leading-snug max-w-2xl">
                  {SPEAKER_LINEUP_STATUS.statusNote}
                </p>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <p className="bv-body text-[#475467] dark:text-zinc-300">
                  {SPEAKER_LINEUP_STATUS.description}
                </p>
                <div className="pt-1 flex flex-wrap items-center gap-x-7 gap-y-2.5">
                  <Link
                    href="/events/Bennovate/leadership"
                    className="bennovate-link text-[15.5px] text-[#142A50] dark:text-white py-1"
                  >
                    View Leadership &amp; Governance
                  </Link>
                  <Link
                    href="/events/Bennovate/leadership#speakers"
                    className="bennovate-link text-[15.5px] text-[#475467] dark:text-zinc-300 py-1"
                  >
                    Explore Speakers &amp; People
                  </Link>
                </div>
              </div>
            </div>

            {/* Row 2: Uncropped 3:2 Documentary Diptych */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              <div
                data-bv-reveal="clip-image"
                className="bv-photo-frame aspect-[3/2] overflow-hidden bg-zinc-100 dark:bg-zinc-900"
              >
                <img
                  src="/assets/Bennovate/summit-archives/bennovate-cashify-founder-keynote.jpeg"
                  alt="Plenary keynote speaker addressing students and founders at Bennovate"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
              <div
                data-bv-reveal="clip-image"
                className="bv-photo-frame aspect-[3/2] overflow-hidden bg-zinc-100 dark:bg-zinc-900"
              >
                <img
                  src="/assets/Bennovate/summit-archives/bennovate-founders-meet-funders.jpeg"
                  alt="Founders Meet Funders panel discussion from Bennovate 4.0"
                  className="w-full h-full object-cover object-top"
                  loading="lazy"
                />
              </div>
            </div>

            {/* Row 3: Hairline Past-Editions Attribution & Photo Note */}
            <div className="pt-5 border-t border-[#E2E6EE] dark:border-zinc-800 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 items-baseline">
              <p className="lg:col-span-7 text-[15px] leading-relaxed text-[#475467] dark:text-zinc-300">
                {SPEAKER_LINEUP_STATUS.previousHighlights}
              </p>
              <p className="lg:col-span-5 lg:text-right bv-meta text-[#647084] dark:text-zinc-400">
                Documentary photography from Bennovate 4.0 plenary sessions. Confirmed 2027 speaker roster publishes ahead of summit opening.
              </p>
            </div>
          </div>
        </section>

        {/* 6. TEN DOMAINS OF INCLUSIVE ENTREPRENEURSHIP (Horizontal Convex Circular WebGL Carousel + Index) */}
        <section
          id="tracks"
          className="py-8 sm:py-10 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12] border-b border-[#E2E6EE] dark:border-zinc-800"
        >
          <div className="max-w-[1520px] mx-auto space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
              <div className="lg:col-span-7 space-y-1.5">
                <h2
                  data-bv-reveal="masked-title"
                  className="bv-h2 text-[#101828] dark:text-white"
                >
                  Ten Domains of Inclusive Entrepreneurship
                </h2>
                <p className="text-[15.5px] text-[#475467] dark:text-zinc-300 max-w-2xl">
                  Uniting frontier science laboratories, corporate venture studios, rural innovators, veterans, and assistive technologies.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-wrap lg:justify-end items-center gap-4">
                <div className="inline-flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrevDomain}
                    aria-label="Previous domain"
                    className="w-10 h-10 rounded-full border border-[#E2E6EE] dark:border-zinc-700 bg-[#F5F6F8] dark:bg-zinc-900 flex items-center justify-center text-[#101828] dark:text-white hover:border-[#A42135] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <span className="bv-meta px-3 font-semibold text-[#101828] dark:text-zinc-200">
                    {activeDomain.num} / {BENNOVATE_DOMAINS.length}
                  </span>
                  <button
                    type="button"
                    onClick={handleNextDomain}
                    aria-label="Next domain"
                    className="w-10 h-10 rounded-full border border-[#E2E6EE] dark:border-zinc-700 bg-[#F5F6F8] dark:bg-zinc-900 flex items-center justify-center text-[#101828] dark:text-white hover:border-[#A42135] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
                <Link
                  href="/events/Bennovate/programme"
                  className="bennovate-link text-[15px] text-[#142A50] dark:text-white py-1.5"
                >
                  View Related Agenda
                </Link>
              </div>
            </div>

            {/* Symmetrical Horizontal Convex Circular Carousel */}
            <div
              ref={domainsTrackRef}
              className="w-full relative h-[300px] sm:h-[360px] lg:h-[410px]"
            >
              <FlexCarousel
                className="bv-convex-carousel"
                items={carouselItems}
                preset="convex"
                intro="rise"
                cardHeight={0.76}
                gap={20}
                squeeze={0.12}
                focusOnClick={true}
                captions={true}
                captureWheel={false}
                autoplay={true}
                interval={5.5}
                onChange={(idx) => setActiveDomainIdx(idx)}
              />
            </div>

            {/* Compact Full-Width 10-Domain Title Index (lights up with active carousel slide) */}
            <div
              role="tablist"
              aria-label="Select domain"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-5 gap-y-0 border-t border-[#E2E6EE] dark:border-zinc-800"
            >
              {BENNOVATE_DOMAINS.map((domain, idx) => {
                const isSelected = idx === activeDomainIdx;
                return (
                  <button
                    key={domain.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleDomainSelect(idx)}
                    className={`text-left py-3 px-1.5 border-b-2 transition-colors flex items-baseline gap-2.5 min-h-[46px] cursor-pointer ${isSelected
                        ? "border-[#A42135] text-[#A42135] dark:text-[#F48B9B] font-bold"
                        : "border-[#E2E6EE] dark:border-zinc-800 text-[#475467] dark:text-zinc-400 hover:text-[#101828] dark:hover:text-white font-medium"
                      }`}
                  >
                    <span className="bv-meta text-[12px] shrink-0">
                      {domain.num}
                    </span>
                    <span className="text-[14px] sm:text-[14.5px] leading-snug">
                      {domain.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 7. SUMMIT ARENAS & PARTICIPATION (Compact 4-Card Architectural Row) */}
        <section
          id="experiences"
          className="py-10 sm:py-14 px-5 sm:px-8 lg:px-12 bg-[#F5F6F8] dark:bg-[#0E1624] border-b border-[#E2E6EE] dark:border-zinc-800"
        >
          <div className="max-w-[1520px] mx-auto space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-end">
              <div className="lg:col-span-7">
                <h2
                  data-bv-reveal="masked-title"
                  className="bv-h2 text-[#101828] dark:text-white"
                >
                  Summit Arenas &amp; Participation
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="bv-body text-[#475467] dark:text-zinc-300">
                  Beyond the main stage, explore 100 exhibition stalls, national student competitions, Pitch Cup finals, and diplomatic desks.
                </p>
              </div>
            </div>

            <div
              data-bv-reveal="stagger-group"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch"
            >
              {SUMMIT_EXPERIENCES.map((exp) => (
                <article
                  key={exp.id}
                  data-bv-stagger-item=""
                  className="bg-white dark:bg-[#070B12] border border-[#E2E6EE] dark:border-zinc-800 hover:border-[#A42135]/55 hover:shadow-[0_12px_30px_-14px_rgba(9,20,38,0.18)] rounded-xl transition-all duration-300 flex flex-col overflow-hidden"
                >
                  <div
                    data-bv-reveal="clip-image"
                    className="bv-photo-frame overflow-hidden bg-zinc-900 shrink-0"
                  >
                    <img
                      src={exp.image}
                      alt={exp.imageAlt}
                      className="w-full h-[190px] object-cover object-center"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex flex-col flex-1">
                    <h3 className="text-[20px] sm:text-[21px] font-bold text-[#091426] dark:text-white leading-snug tracking-[-0.015em]">
                      {exp.title}
                    </h3>
                    <p className="mt-2 text-[14.5px] text-[#475467] dark:text-zinc-300 leading-relaxed">
                      {exp.description}
                    </p>
                    <div className="mt-auto pt-6">
                      <Link
                        href={exp.actionHref}
                        className="inline-block text-[14.5px] font-semibold text-[#A42135] dark:text-rose-400 underline underline-offset-4 decoration-[#A42135]/40 hover:decoration-[#A42135] transition-colors"
                      >
                        {exp.actionLabel}
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 9. PROPOSED SUMMIT OUTCOMES (Sequential 4-Segment Wavy Ribbon on Desktop) */}
        <section
          id="outcomes"
          className="py-12 sm:py-16 lg:py-20 px-5 sm:px-8 lg:px-12 bg-[#F5F6F8] dark:bg-[#0E1624] border-b border-[#E2E6EE] dark:border-zinc-800"
        >
          <div className="max-w-[1520px] mx-auto space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-6 space-y-2">
                <p className="text-[14.5px] font-bold text-[#A42135] dark:text-[#F48B9B]">
                  Proposed Institutional Commitments for Ratification
                </p>
                <h2
                  data-bv-reveal="masked-title"
                  className="bv-h2 text-[#101828] dark:text-white"
                >
                  What Bennovate Aims to Establish Beyond Three Days
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="bv-body text-[#475467] dark:text-zinc-300">
                  Conceived as a working global assembly rather than a ceremonial gathering, Bennovate 5.0 tables four formal multilateral frameworks for university, industry, and government signatories at the Saturday closing plenary.
                </p>
              </div>
            </div>

            {/* Desktop 4-Segment Wavy Ribbon SVG */}
            <div className="hidden lg:block pt-4 pb-2" data-bv-reveal="ribbon-wave">
              <div className="bennovate-sequential-ribbon relative w-full mx-auto">
                <svg
                  viewBox="0 0 1200 180"
                  className="w-full h-auto overflow-visible"
                  aria-hidden="true"
                >
                  <defs>
                    <filter
                      id="bv-ribbon-shadow"
                      x="-5%"
                      y="-20%"
                      width="110%"
                      height="160%"
                    >
                      <feDropShadow
                        dx="0"
                        dy="8"
                        stdDeviation="7"
                        floodColor="#091426"
                        floodOpacity="0.18"
                      />
                    </filter>
                  </defs>
                  <path
                    d="M 20,90 C 90,22 210,22 280,90 C 210,158 90,158 20,90 Z"
                    fill="#A61C31"
                    filter="url(#bv-ribbon-shadow)"
                  />
                  <path
                    d="M 280,90 C 350,22 500,22 570,90 C 500,158 350,158 280,90 Z"
                    fill="#17386E"
                    filter="url(#bv-ribbon-shadow)"
                  />
                  <path
                    d="M 570,90 C 640,22 790,22 860,90 C 790,158 640,158 570,90 Z"
                    fill="#0B93C4"
                    filter="url(#bv-ribbon-shadow)"
                  />
                  <path
                    d="M 860,90 C 930,22 1080,22 1175,90 C 1080,158 930,158 860,90 Z"
                    fill="#2A3444"
                    filter="url(#bv-ribbon-shadow)"
                  />
                  <text
                    x="150"
                    y="99"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="26"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    01
                  </text>
                  <text
                    x="425"
                    y="99"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="26"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    02
                  </text>
                  <text
                    x="715"
                    y="99"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="26"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    03
                  </text>
                  <text
                    x="1018"
                    y="99"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="26"
                    fontWeight="800"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    04
                  </text>
                </svg>

                <div className="grid grid-cols-4 gap-8 mt-5 pt-2">
                  {PROPOSED_COMMITMENTS.map((item) => (
                    <div key={item.num} data-bv-ribbon-col="" className="space-y-2 pr-2">
                      <h3 className="text-[19px] font-bold text-[#101828] dark:text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-[15px] leading-relaxed text-[#475467] dark:text-zinc-300">
                        {item.desc}
                      </p>
                      <p className="text-[13.5px] font-medium text-[#142A50] dark:text-slate-300 pt-1">
                        {item.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Mobile / Tablet Clean Vertical Hairline List */}
            <div className="lg:hidden border-t border-[#E2E6EE] dark:border-zinc-800">
              {PROPOSED_COMMITMENTS.map((item) => (
                <div
                  key={item.num}
                  className="py-5 border-b border-[#E2E6EE] dark:border-zinc-800 flex items-start gap-4"
                >
                  <div
                    className="w-11 h-11 rounded-full shrink-0 flex items-center justify-center text-white bv-meta font-bold"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.num}
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-[19px] font-bold text-[#101828] dark:text-white">
                      {item.title}
                    </h3>
                    <p className="bv-body text-[#475467] dark:text-zinc-300">
                      {item.desc}
                    </p>
                    <p className="text-[14px] font-medium text-[#142A50] dark:text-slate-300">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <Link
                href="/events/Bennovate/about#outcomes"
                className="bennovate-link text-[16px] text-[#142A50] dark:text-white py-1.5"
              >
                Read Proposed Institutional Outcomes
              </Link>
            </div>
          </div>
        </section>

        {/* 12. PARTNERS & INSTITUTIONAL ECOSYSTEM */}
        <section
          id="partners"
          className="py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-[#F5F6F8] dark:bg-[#0E1624] border-b border-[#E2E6EE] dark:border-zinc-800"
        >
          <div className="max-w-[1520px] mx-auto space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7 space-y-2">
                <h2
                  data-bv-reveal="masked-title"
                  className="bv-h2 text-[#101828] dark:text-white"
                >
                  Institutional Hosts &amp; CIE Ecosystem Partners
                </h2>
                <p className="bv-body text-[#475467] dark:text-zinc-300 max-w-2xl">
                  Grounded in Bennett University and the Centre for Innovation &amp; Entrepreneurship&apos;s verified academic, government, and ecosystem network.
                </p>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <Link
                  href="/events/Bennovate/partners#partnership"
                  className="bennovate-link text-[16px] text-[#A42135] hover:text-[#8B1528] dark:text-[#F48B9B] dark:hover:text-[#F9B4BF] py-2"
                >
                  Partner With Bennovate 5.0
                </Link>
              </div>
            </div>

            <div
              data-bv-reveal="stagger-group"
              className="space-y-6 border-t border-[#E2E6EE] dark:border-zinc-800 pt-6"
            >
              {BENNOVATE_PARTNER_GROUPS.map((group) => (
                <div
                  key={group.category}
                  data-bv-stagger-item=""
                  className="grid grid-cols-1 lg:grid-cols-12 gap-6 pb-6 border-b last:border-b-0 border-[#E2E6EE] dark:border-zinc-800 items-center"
                >
                  <div className="lg:col-span-4 space-y-1">
                    <h3 className="text-[17.5px] font-bold text-[#101828] dark:text-white">
                      {group.category}
                    </h3>
                    <p className="text-[14px] text-[#475467] dark:text-zinc-400">
                      {group.note}
                    </p>
                  </div>
                  <div
                    className={`lg:col-span-8 grid ${group.items.length === 2
                        ? "grid-cols-1 sm:grid-cols-2"
                        : "grid-cols-2 sm:grid-cols-3"
                      } gap-4 items-start`}
                  >
                    {group.items.map((partner) => {
                      const isWidePair = group.items.length === 2;
                      return (
                        <div
                          key={partner.name}
                          className="flex flex-col items-center gap-2 w-full"
                        >
                          <div
                            className={`w-full bg-white border border-[#E2E6EE] rounded-lg flex items-center justify-center ${isWidePair
                                ? "h-[108px] px-5 sm:px-7 py-4"
                                : "h-[92px] px-6 py-4"
                              }`}
                          >
                            <img
                              src={partner.logo}
                              alt={partner.name}
                              className={
                                isWidePair
                                  ? "max-h-[68px] max-w-full w-auto h-auto object-contain"
                                  : "max-h-[54px] max-w-[160px] w-full h-full object-contain"
                              }
                              loading="lazy"
                            />
                          </div>
                          <div className="text-[13px] font-medium text-center text-[#475467] dark:text-zinc-300 leading-snug">
                            {partner.name}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 13. DELEGATE PASSES & REGISTRATION */}
        <BennovateRegistrationSection compactHeader={true} />

        {/* 14. EXPERIENCE INDIA & PLAN YOUR VISIT */}
        <section
          id="experience-india"
          className="pt-10 sm:pt-12 lg:pt-14 pb-12 sm:pb-16 lg:pb-20 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12] border-b border-[#E2E6EE] dark:border-zinc-800"
        >
          <div className="max-w-[1520px] mx-auto space-y-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7 space-y-2">
                <h2
                  data-bv-reveal="masked-title"
                  className="bv-h2 text-[#101828] dark:text-white"
                >
                  Why India, Why Greater Noida
                </h2>
                <p className="bv-body text-[#475467] dark:text-zinc-300 max-w-2xl">
                  India serves as a living laboratory for inclusive innovation—combining sovereign semiconductor design, commercial aerospace, and population-scale rural enterprise within 45 minutes of the national capital.
                </p>
              </div>
              <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-6">
                <Link
                  href="/events/Bennovate/about#why-india"
                  className="bennovate-link text-[15.5px] text-[#142A50] dark:text-white py-2"
                >
                  Read Why India Context
                </Link>
                <Link
                  href="/events/Bennovate/attend#plan-your-visit"
                  className="bennovate-link text-[15.5px] text-[#A42135] py-2"
                >
                  Plan Your Visit &amp; Travel
                </Link>
              </div>
            </div>

            <div
              data-bv-reveal="stagger-group"
              className="grid grid-cols-1 lg:grid-cols-3 gap-6 border-t border-[#E2E6EE] dark:border-zinc-800 pt-8"
            >
              {INDIA_PILLARS.map((pillar) => (
                <div
                  key={pillar.code}
                  data-bv-stagger-item=""
                  className="space-y-3"
                >
                  <div
                    data-bv-reveal="clip-image"
                    className="bv-photo-frame overflow-hidden bg-zinc-900"
                  >
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      className="w-full h-[260px] sm:h-[290px] object-cover"
                      loading="lazy"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="bv-meta text-[13px] font-bold text-[#A42135] dark:text-[#F48B9B]">
                      {pillar.code} — {pillar.metric}
                    </div>
                    <h3 className="text-[20px] font-bold text-[#101828] dark:text-white leading-snug">
                      {pillar.title}
                    </h3>
                    <p className="bv-body text-[#475467] dark:text-zinc-300">
                      {pillar.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Cultural Extension Feature */}
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch bg-[#F5F6F8] dark:bg-[#0E1624] border border-[#E2E6EE] dark:border-zinc-800">
              <div
                data-bv-reveal="clip-image"
                className="lg:col-span-6 bv-photo-frame overflow-hidden"
              >
                <div data-bv-reveal="scrub-parallax" className="h-full overflow-hidden">
                  <img
                    src={CULTURAL_EXTENSION.image}
                    alt={CULTURAL_EXTENSION.imageAlt}
                    className="w-full h-[300px] sm:h-[380px] object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-center space-y-4">
                <div className="bv-meta font-bold text-[#A42135] dark:text-[#F48B9B]">
                  {CULTURAL_EXTENSION.date} — {CULTURAL_EXTENSION.location}
                </div>
                <h3 className="bv-h3 text-[#101828] dark:text-white">
                  {CULTURAL_EXTENSION.title}
                </h3>
                <p className="bv-body text-[#475467] dark:text-zinc-300">
                  {CULTURAL_EXTENSION.description}
                </p>
                <p className="text-[14.5px] text-[#475467] dark:text-zinc-400">
                  Included for VIP Delegate &amp; Taj Cultural Experience pass holders; travel logistics and international delegate guidance available via the Secretariat.
                </p>
                <div className="pt-1">
                  <Link
                    href="/events/Bennovate/attend#plan-your-visit"
                    className="bennovate-link text-[15.5px] text-[#142A50] dark:text-white py-1.5"
                  >
                    View Campus, Transit &amp; Heritage Itinerary
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 15. FREQUENTLY ASKED QUESTIONS */}
        <section
          id="faq"
          className="py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12]"
        >
          <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-4 space-y-3">
              <h2
                data-bv-reveal="masked-title"
                className="bv-h2 text-[#101828] dark:text-white"
              >
                Essential Practical Information
              </h2>
              <p className="bv-body text-[#475467] dark:text-zinc-300">
                Verified pass boundaries, exhibition fees, and international Secretariat protocols for February 2027.
              </p>
            </div>

            <div className="lg:col-span-8 border-t border-[#E2E6EE] dark:border-zinc-800">
              {SUMMIT_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="border-b border-[#E2E6EE] dark:border-zinc-800"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                      className="w-full min-h-[54px] py-4 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="text-[17.5px] font-bold text-[#101828] dark:text-white">
                        {faq.question}
                      </span>
                      <span className="shrink-0 w-9 h-9 rounded-full border border-[#E2E6EE] dark:border-zinc-700 flex items-center justify-center text-[#101828] dark:text-white">
                        {isOpen ? (
                          <Minus className="w-4 h-4 text-[#A42135]" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>
                    <div
                      data-open={isOpen}
                      aria-hidden={!isOpen}
                      className="bv-collapse"
                    >
                      <div className="bv-collapse-inner">
                        <div className="pb-5 pr-8 space-y-2.5">
                          <p className="bv-body text-[#475467] dark:text-zinc-300">
                            {faq.answer}
                          </p>
                          {faq.linkHref && faq.linkLabel && (
                            <div>
                              <Link
                                href={faq.linkHref}
                                tabIndex={isOpen ? 0 : -1}
                                className="bennovate-link text-[15px] text-[#A42135] py-1"
                              >
                                {faq.linkLabel}
                              </Link>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 16. FINAL INVITATION (Vector Global Summit Map + Deep Navy Conversion Band) */}
        <section className="py-14 sm:py-18 lg:py-20 px-5 sm:px-8 lg:px-12 bg-[#091426] text-white border-t border-white/10">
          <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 space-y-5">
              <p className="bv-meta text-slate-300 font-semibold uppercase tracking-wider">
                Bennovate 5.0 — 25–27 February 2027 — Delhi NCR, India
              </p>
              <h2
                data-bv-reveal="masked-title"
                className="bv-display text-white"
              >
                Be Part of the Global Conversation.
              </h2>
              <p className="bv-lead text-slate-300">
                Join university leaders, corporate innovators, venture investors, policymakers, and startup founders at Bennett University for three days shaping the future of inclusive entrepreneurship.
              </p>
              <div className="pt-1 flex flex-wrap gap-4">
                <a
                  href={INTEREST_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[48px] px-8 py-3 rounded-full bg-[#A42135] hover:bg-[#8B1528] text-white text-[15.5px] font-semibold transition-colors"
                >
                  Join Bennovate 5.0
                </a>
                <Link
                  href="/events/Bennovate/programme"
                  className="inline-flex items-center justify-center min-h-[48px] px-7 py-3 rounded-full border border-white/25 hover:border-white text-white text-[15.5px] font-semibold transition-colors"
                >
                  Explore the Agenda
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bv-summit-map w-full">
                <GlobalSummitMap />
              </div>
            </div>
          </div>
        </section>
      </div>
    </BennovateLayout>
  );
}
