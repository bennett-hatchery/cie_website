import React, { useState, useEffect, useRef, useMemo } from "react";
import { Head, Link } from "@inertiajs/react";
import { useGSAP } from "@gsap/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import gsap from "gsap";
import { ArrowRight, Briefcase, Coins, Globe2, Sparkles } from "lucide-react";
import {
  ExternalOpportunity,
  FundingOpportunity,
  JobOpening,
  defaultExternalOpps,
  defaultJobOpenings,
  getJobLogo,
  getJobPositions,
  isOpportunityActive,
  partitionByStatus,
} from "@/lib/opportunityUtils";
import OpportunityStatusBar, {
  OpportunityStatusTab,
} from "@/Components/Opportunities/OpportunityStatusBar";
import OpportunityCard from "@/Components/Opportunities/OpportunityCard";
import ExternalOpportunityModal, {
  BROCHURE_PDF_URL,
  getFlyerUrl,
  isBritIndiaOpp,
} from "@/Components/Opportunities/ExternalOpportunityModal";
import OpportunityDetailModal from "@/Components/Opportunities/OpportunityDetailModal";

interface OpportunitiesPageClientProps {
  fundingOpps?: FundingOpportunity[];
  extOpps?: ExternalOpportunity[];
  jobOpenings?: JobOpening[];
  siteContents?: Record<string, string>;
}

type SectionTab = "all" | "external" | "internships" | "internal";

export default function OpportunitiesPageClient({
  fundingOpps = [],
  extOpps = [],
  jobOpenings = [],
}: OpportunitiesPageClientProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [statusTab, setStatusTab] = useState<OpportunityStatusTab>("active");
  const [sectionTab, setSectionTab] = useState<SectionTab>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedExtOpp, setSelectedExtOpp] = useState<ExternalOpportunity | null>(null);
  const [selectedDetail, setSelectedDetail] = useState<
    | { kind: "job"; item: JobOpening }
    | { kind: "funding"; item: FundingOpportunity }
    | null
  >(null);

  const effectiveExt =
    extOpps && extOpps.length > 0 ? extOpps : defaultExternalOpps;
  const effectiveJobs =
    jobOpenings && jobOpenings.length > 0 ? jobOpenings : defaultJobOpenings;
  const effectiveFunding = fundingOpps || [];

  const extSplit = useMemo(() => partitionByStatus(effectiveExt), [effectiveExt]);
  const jobsSplit = useMemo(() => partitionByStatus(effectiveJobs), [effectiveJobs]);
  const fundingSplit = useMemo(() => partitionByStatus(effectiveFunding), [effectiveFunding]);

  const activeTotal =
    extSplit.active.length + jobsSplit.active.length + fundingSplit.active.length;
  const expiredTotal =
    extSplit.expired.length + jobsSplit.expired.length + fundingSplit.expired.length;

  const q = searchQuery.toLowerCase().trim();

  const visibleExt = useMemo(() => {
    const pool = statusTab === "active" ? extSplit.active : extSplit.expired;
    if (!q) return pool;
    return pool.filter(
      (o) =>
        o.name.toLowerCase().includes(q) ||
        o.category.toLowerCase().includes(q) ||
        (o.description && o.description.toLowerCase().includes(q)) ||
        (o.amount && o.amount.toLowerCase().includes(q))
    );
  }, [statusTab, extSplit, q]);

  const visibleJobs = useMemo(() => {
    const pool = statusTab === "active" ? jobsSplit.active : jobsSplit.expired;
    if (!q) return pool;
    return pool.filter(
      (j) =>
        j.title.toLowerCase().includes(q) ||
        (j.company && j.company.toLowerCase().includes(q)) ||
        (j.description && j.description.toLowerCase().includes(q)) ||
        (j.sector && j.sector.toLowerCase().includes(q)) ||
        getJobPositions(j).some((pos) => pos.toLowerCase().includes(q))
    );
  }, [statusTab, jobsSplit, q]);

  const visibleFunding = useMemo(() => {
    const pool = statusTab === "active" ? fundingSplit.active : fundingSplit.expired;
    if (!q) return pool;
    return pool.filter(
      (f) =>
        f.name.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.eligibility.toLowerCase().includes(q)
    );
  }, [statusTab, fundingSplit, q]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const hash = window.location.hash.toLowerCase();
    const params = new URLSearchParams(window.location.search);
    const type = params.get("type")?.toLowerCase();

    if (hash === "#internal" || type === "internal") setSectionTab("internal");
    else if (hash === "#external" || type === "external") setSectionTab("external");
    else if (hash === "#internships" || type === "internships") setSectionTab("internships");
  }, []);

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
        ".opp-item-card-wrapper",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, stagger: 0.04, ease: "power2.out" }
      );
    },
    { scope: containerRef, dependencies: [statusTab, sectionTab, searchQuery] }
  );

  const sectionChips = [
    {
      id: "all",
      label: `All (${visibleExt.length + visibleJobs.length + visibleFunding.length})`,
    },
    { id: "external", label: `External & Global (${visibleExt.length})` },
    { id: "internships", label: `Internships (${visibleJobs.length})` },
    { id: "internal", label: `Internal Grants (${visibleFunding.length})` },
  ];

  const hasAnyVisible =
    (sectionTab === "all" &&
      (visibleExt.length > 0 || visibleJobs.length > 0 || visibleFunding.length > 0)) ||
    (sectionTab === "external" && visibleExt.length > 0) ||
    (sectionTab === "internships" && visibleJobs.length > 0) ||
    (sectionTab === "internal" && visibleFunding.length > 0);

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors selection:bg-[#C41230] selection:text-white"
    >
      <Head title="Ecosystem Opportunities | Bennett Hatchery Foundation" />
      <Navbar />

      <main className="flex-1">
        {/* Compact Hero matching External / Internal / Internships */}
        <section className="relative min-h-[34vh] sm:min-h-[42vh] lg:min-h-[46vh] flex flex-col justify-end overflow-hidden bg-zinc-950 pb-6 sm:pb-12 border-b border-zinc-200 dark:border-zinc-800 w-full max-w-full">
          <div className="absolute top-0 right-0 w-full h-full z-0 overflow-hidden">
            <img
              src="/Banners/Opportunities/external.png"
              className="w-full h-full object-cover object-right opacity-85"
              alt="Ecosystem Opportunities Banner"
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
              Ecosystem
              <span className="block mt-1 sm:mt-1.5 text-[#C41230] dark:text-red-400">Opportunities Hub.</span>
            </h1>
            <p className="hero-reveal text-xs sm:text-sm lg:text-base text-white/90 font-light max-w-3xl leading-relaxed">
              Discover active grants, global founder immersions, paid startup internships, and venture competitions.
            </p>
          </div>
        </section>

        {/* Unified Symmetric Filter Bar */}
        <OpportunityStatusBar
          statusTab={statusTab}
          onStatusChange={setStatusTab}
          activeCount={activeTotal}
          expiredCount={expiredTotal}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchPlaceholder="Search external calls, internships, grants..."
          filterLabel="Section"
          chips={sectionChips}
          selectedChip={sectionTab}
          onChipSelect={(id) => setSectionTab(id as SectionTab)}
          hasActiveFilters={sectionTab !== "all" || Boolean(searchQuery)}
          onResetFilters={() => {
            setSearchQuery("");
            setSectionTab("all");
          }}
        />

        {/* Symmetric Section Grids */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-10 sm:space-y-12">
          {/* 1. External & Global Opportunities */}
          {(sectionTab === "all" || sectionTab === "external") && visibleExt.length > 0 && (
            <section id="external" className="scroll-mt-24">
              <div className="flex items-center justify-between pb-3 mb-5 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <Globe2 size={17} className="text-[#003087] dark:text-blue-400" />
                  <h2 className="text-lg sm:text-xl font-serif font-bold text-zinc-900 dark:text-white">
                    External &amp; Global Opportunities
                  </h2>
                </div>
                <Link
                  href="/opportunities/external"
                  className="text-xs font-bold text-[#003087] dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>Dedicated View</span>
                  <ArrowRight size={12} />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
                {visibleExt.map((opp) => {
                  const expired = !isOpportunityActive(opp.deadline);
                  const brit = isBritIndiaOpp(opp);
                  const flyerUrl = getFlyerUrl(opp);
                  return (
                    <div key={opp.id} className="opp-item-card-wrapper h-full">
                      <OpportunityCard
                        className="h-full"
                        badge={opp.category}
                        badgeVariant="blue"
                        deadline={opp.deadline}
                        isExpired={expired}
                        title={opp.name}
                        description={opp.description}
                        tags={
                          brit
                            ? ["Strictly 12 Founders", "BCU Certificate", "London & Birmingham"]
                            : undefined
                        }
                        attachment={
                          brit
                            ? {
                                label: "Brochure (PDF)",
                                kind: "pdf",
                                href: BROCHURE_PDF_URL,
                              }
                            : flyerUrl
                            ? {
                                label: "Official Flyer",
                                kind: "flyer",
                                onClick: () => setSelectedExtOpp(opp),
                              }
                            : null
                        }
                        metricLabel={brit ? "Programme Fee & Cohort" : "Prize Pool / Grant"}
                        metricValue={opp.amount || "Cash Prizes & Incubation"}
                        onDetails={() => setSelectedExtOpp(opp)}
                        applyHref={opp.link}
                        applyLabel="Apply"
                      />
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 2. Paid Internships & Venture Roles */}
          {(sectionTab === "all" || sectionTab === "internships") && visibleJobs.length > 0 && (
            <section id="internships" className="scroll-mt-24">
              <div className="flex items-center justify-between pb-3 mb-5 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <Briefcase size={17} className="text-[#C41230] dark:text-red-400" />
                  <h2 className="text-lg sm:text-xl font-serif font-bold text-zinc-900 dark:text-white">
                    Careers &amp; Paid Internships
                  </h2>
                </div>
                <Link
                  href="/opportunities/internships"
                  className="text-xs font-bold text-[#003087] dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>Dedicated View</span>
                  <ArrowRight size={12} />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
                {visibleJobs.map((job) => {
                  const expired = job.deadline_at
                    ? Date.parse(job.deadline_at) <= Date.now()
                    : !isOpportunityActive(job.deadline);
                  const positions = getJobPositions(job);
                  const logoSrc = getJobLogo(job);
                  const cleanTitle = job.title.includes("—")
                    ? job.title.split("—")[0].trim()
                    : job.title;
                  return (
                    <div key={job.id} className="opp-item-card-wrapper h-full">
                      <OpportunityCard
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
                        onDetails={() => setSelectedDetail({ kind: "job", item: job })}
                        applyHref={job.apply_link}
                        applyLabel="Apply"
                      />
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* 3. Internal Grants */}
          {(sectionTab === "all" || sectionTab === "internal") && visibleFunding.length > 0 && (
            <section id="internal" className="scroll-mt-24">
              <div className="flex items-center justify-between pb-3 mb-5 border-b border-zinc-200 dark:border-zinc-800">
                <div className="flex items-center gap-2">
                  <Coins size={17} className="text-emerald-600 dark:text-emerald-400" />
                  <h2 className="text-lg sm:text-xl font-serif font-bold text-zinc-900 dark:text-white">
                    Internal Grants &amp; Seed Capital
                  </h2>
                </div>
                <Link
                  href="/opportunities/internal"
                  className="text-xs font-bold text-[#003087] dark:text-blue-400 hover:underline inline-flex items-center gap-1"
                >
                  <span>Dedicated View</span>
                  <ArrowRight size={12} />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
                {visibleFunding.map((opp) => {
                  const expired = !isOpportunityActive(opp.deadline);
                  return (
                    <div key={opp.id} className="opp-item-card-wrapper h-full">
                      <OpportunityCard
                        className="h-full"
                        badge={opp.category}
                        badgeVariant="emerald"
                        deadline={opp.deadline}
                        isExpired={expired}
                        title={opp.name}
                        description={opp.eligibility}
                        metricLabel="Capital Grant Tranche"
                        metricValue={opp.amount}
                        onDetails={() => setSelectedDetail({ kind: "funding", item: opp })}
                        applyHref={opp.link}
                        applyLabel="Apply"
                      />
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {!hasAnyVisible && (
            <div className="bg-zinc-50 dark:bg-zinc-900/60 rounded-2xl p-8 sm:p-12 text-center border border-zinc-200 dark:border-zinc-800 max-w-xl mx-auto my-6">
              <Sparkles size={32} className="mx-auto text-zinc-400 mb-3 stroke-[1.5]" />
              <h3 className="font-serif font-bold text-lg text-zinc-900 dark:text-white">
                No {statusTab === "active" ? "active" : "past"} opportunities in this view
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
                Switch between Active and Past / Expired or clear your filter selection.
              </p>
            </div>
          )}
        </div>
      </main>

      <ExternalOpportunityModal
        opportunity={selectedExtOpp}
        onClose={() => setSelectedExtOpp(null)}
      />
      <OpportunityDetailModal
        detail={selectedDetail}
        onClose={() => setSelectedDetail(null)}
      />

      <Footer />
    </div>
  );
}
