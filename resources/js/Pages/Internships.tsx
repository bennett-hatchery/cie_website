import React, { useEffect, useMemo, useRef, useState } from "react";
import { Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Briefcase, Sparkles } from "lucide-react";
import {
  BhimsOpportunityPayload,
  JobOpening,
  defaultJobOpenings,
  getJobLogo,
  getJobPositions,
  isOpportunityActive,
  mapBhimsOpportunity,
  mergeBhimsAndLocalJobs,
  partitionByStatus,
} from "@/lib/opportunityUtils";
import OpportunityStatusBar, {
  OpportunityStatusTab,
} from "@/Components/Opportunities/OpportunityStatusBar";
import OpportunityCard from "@/Components/Opportunities/OpportunityCard";
import OpportunityDetailModal from "@/Components/Opportunities/OpportunityDetailModal";

export default function Internships({
  jobOpenings = [],
  bhimsBaseUrl = null,
  siteContents = {},
}: {
  jobOpenings?: JobOpening[];
  bhimsBaseUrl?: string | null;
  siteContents?: Record<string, string>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [statusTab, setStatusTab] = useState<OpportunityStatusTab>("active");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTrack, setActiveTrack] = useState<string>("all");
  const [selectedJob, setSelectedJob] = useState<JobOpening | null>(null);
  const [liveJobs, setLiveJobs] = useState<JobOpening[]>(jobOpenings);

  useEffect(() => {
    setLiveJobs(jobOpenings);
  }, [jobOpenings]);

  useEffect(() => {
    const baseUrl = (
      (import.meta as any).env?.VITE_BHIMS_API_URL ||
      bhimsBaseUrl ||
      ""
    ).replace(/\/+$/, "");

    if (!baseUrl) return;

    const controller = new AbortController();
    fetch(`${baseUrl}/api/public/internships`, {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { opportunities?: BhimsOpportunityPayload[] } | null) => {
        if (!data || !Array.isArray(data.opportunities)) return;
        const mapped = data.opportunities.map(mapBhimsOpportunity);
        setLiveJobs(mergeBhimsAndLocalJobs(mapped, jobOpenings));
      })
      .catch(() => {
        // Keep server-provided / fallback openings if BHIMS is unreachable
      });

    return () => controller.abort();
  }, [bhimsBaseUrl, jobOpenings]);

  const effectiveJobs =
    liveJobs && liveJobs.length > 0 ? liveJobs : defaultJobOpenings;

  const { active: activeJobs, expired: expiredJobs } = useMemo(
    () => partitionByStatus(effectiveJobs),
    [effectiveJobs]
  );

  const currentPool = statusTab === "active" ? activeJobs : expiredJobs;

  const heroSubtitle =
    siteContents?.["internships.banner.subtitle"] ||
    "Discover high-impact roles inside Bennett Hatchery venture startups or accelerate your career with paid partner internships.";
  const heroImage =
    siteContents?.["internships.banner.image"] ||
    "/Banners/Opportunities/internships.png";

  const trackChips = useMemo(() => {
    const internalCount = currentPool.filter((j) => j.type === "internal").length;
    const externalCount = currentPool.filter((j) => j.type !== "internal").length;
    return [
      { id: "all", label: `All Roles (${currentPool.length})` },
      { id: "internal", label: `Hatchery Startups (${internalCount})` },
      { id: "external", label: `Partner Roles (${externalCount})` },
    ];
  }, [currentPool]);

  const filteredJobs = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return currentPool.filter((job) => {
      const matchesTrack = activeTrack === "all" || job.type === activeTrack;
      const matchesSearch =
        !q ||
        job.title.toLowerCase().includes(q) ||
        (job.company && job.company.toLowerCase().includes(q)) ||
        (job.location && job.location.toLowerCase().includes(q)) ||
        (job.description && job.description.toLowerCase().includes(q)) ||
        (job.stipend && job.stipend.toLowerCase().includes(q)) ||
        (job.sector && job.sector.toLowerCase().includes(q)) ||
        getJobPositions(job).some((pos) => pos.toLowerCase().includes(q));

      return matchesTrack && matchesSearch;
    });
  }, [currentPool, activeTrack, searchQuery]);

  const handleStatusChange = (next: OpportunityStatusTab) => {
    setStatusTab(next);
    setActiveTrack("all");
  };

  const resetFilters = () => {
    setSearchQuery("");
    setActiveTrack("all");
  };

  useGSAP(
    () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          ".hero-reveal",
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, stagger: 0.1 }
        );
    },
    { scope: containerRef }
  );

  useGSAP(
    () => {
      gsap.fromTo(
        ".job-card-item",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, stagger: 0.04, ease: "power2.out" }
      );
    },
    { scope: containerRef, dependencies: [statusTab, searchQuery, activeTrack, liveJobs.length] }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors selection:bg-[#C41230] selection:text-white"
    >
      <Head title="Careers & Internships | Bennett Hatchery Foundation" />
      <Navbar />

      <main className="flex-1">
        {/* Compact Mobile-First Hero matching External & Internal pages */}
        <section className="relative min-h-[34vh] sm:min-h-[42vh] lg:min-h-[46vh] flex flex-col justify-end overflow-hidden bg-zinc-950 pb-6 sm:pb-12 border-b border-zinc-200 dark:border-zinc-800 w-full max-w-full">
          <div className="absolute top-0 right-0 w-full h-full z-0 overflow-hidden">
            <img
              src={heroImage}
              className="w-full h-full object-cover object-right"
              alt="Careers & Internships Banner"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  "linear-gradient(90deg, rgba(9, 9, 11, 0.98) 0%, rgba(9, 9, 11, 0.95) 25%, rgba(9, 9, 11, 0.85) 45%, rgba(9, 9, 11, 0.65) 65%, rgba(9, 9, 11, 0.45) 85%, rgba(9, 9, 11, 0.35) 100%)",
              }}
            />
            <div className="absolute inset-0 pointer-events-none md:hidden bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent" />
          </div>

          <div className="relative z-30 w-full max-w-full px-4 sm:px-12 lg:px-24 flex flex-col items-start text-left mt-14 sm:mt-24">
            <div className="w-10 sm:w-14 h-1 bg-[#C41230] mb-2.5 sm:mb-4 hero-reveal" />
            <h1 className="hero-reveal text-2xl sm:text-4xl lg:text-[3.75rem] font-serif font-black text-white leading-[1.24] sm:leading-[1.2] tracking-tight max-w-5xl mb-2.5 sm:mb-4 break-words [overflow-wrap:anywhere]">
              Careers &amp; Internships
              <span className="block mt-1 sm:mt-1.5 text-[#C41230] dark:text-red-400">&amp; Venture Roles.</span>
            </h1>
            <p className="hero-reveal text-xs sm:text-sm lg:text-base text-white/90 font-light max-w-3xl leading-relaxed">
              {heroSubtitle}
            </p>
          </div>
        </section>

        {/* Symmetric Filter, Search & Active/Past Toggle */}
        <OpportunityStatusBar
          statusTab={statusTab}
          onStatusChange={handleStatusChange}
          activeCount={activeJobs.length}
          expiredCount={expiredJobs.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchPlaceholder="Search roles, companies, skills..."
          filterLabel="Track"
          chips={trackChips}
          selectedChip={activeTrack}
          onChipSelect={setActiveTrack}
          hasActiveFilters={activeTrack !== "all" || Boolean(searchQuery)}
          onResetFilters={resetFilters}
          containerClassName="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8"
        />

        {/* Roomy Symmetric 3-Column Grid */}
        <section className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 mb-6 border-b border-zinc-200 dark:border-zinc-800 gap-2">
            <div>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-zinc-900 dark:text-white">
                {statusTab === "active"
                  ? "Active Venture Openings & Internships"
                  : "Past / Closed Internships"}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Showing{" "}
                <span className="font-semibold text-zinc-900 dark:text-zinc-200">
                  {filteredJobs.length}
                </span>{" "}
                {statusTab === "active" ? "active" : "past"} positions
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 dark:text-zinc-500">
              <Briefcase size={13} />
              <span>Direct hiring via partner &amp; incubation portals</span>
            </div>
          </div>

          {filteredJobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
              {filteredJobs.map((job) => {
                const expired = job.deadline_at
                  ? Date.parse(job.deadline_at) <= Date.now()
                  : !isOpportunityActive(job.deadline);
                const positions = getJobPositions(job);
                const logoSrc = getJobLogo(job);
                const cleanTitle = job.title.includes("—")
                  ? job.title.split("—")[0].trim()
                  : job.title;

                return (
                  <div key={job.id} className="job-card-item h-full">
                    <OpportunityCard
                      size="lg"
                      className="h-full"
                      badge={
                        job.badge ||
                        (job.type === "internal"
                          ? "Hatchery Startup"
                          : "Partner Internship")
                      }
                      badgeVariant={job.type === "internal" ? "blue" : "red"}
                      deadline={job.deadline || "Open / Rolling"}
                      isExpired={expired}
                      logoSrc={logoSrc}
                      companyName={job.company}
                      subMeta={
                        [job.location, job.duration].filter(Boolean).join(" • ") ||
                        null
                      }
                      title={cleanTitle}
                      description={job.description}
                      tags={positions}
                      metricLabel="Compensation"
                      metricValue={job.stipend || "Paid Internship"}
                      onDetails={() => setSelectedJob(job)}
                      applyHref={job.apply_link}
                      applyLabel="Apply"
                    />
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="bg-zinc-50 dark:bg-zinc-900/60 rounded-2xl p-8 sm:p-12 text-center border border-zinc-200 dark:border-zinc-800 max-w-xl mx-auto my-6">
              <Sparkles size={32} className="mx-auto text-zinc-400 mb-3 stroke-[1.5]" />
              <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white">
                No {statusTab === "active" ? "active" : "past"} internship openings
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
                {statusTab === "active"
                  ? "New roles with incubated startups and corporate partners will be published here soon."
                  : "Expired or closed internship calls will appear here automatically once their deadlines pass."}
              </p>
              {(activeTrack !== "all" || searchQuery) && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 px-5 py-2 rounded-xl text-xs font-bold bg-[#003087] text-white hover:bg-[#002266] transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
            </div>
          )}
        </section>
      </main>

      <OpportunityDetailModal
        detail={selectedJob ? { kind: "job", item: selectedJob } : null}
        onClose={() => setSelectedJob(null)}
      />

      <Footer />
    </div>
  );
}
