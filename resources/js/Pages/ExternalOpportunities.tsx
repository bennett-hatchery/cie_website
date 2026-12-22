import React, { useRef, useState, useMemo } from "react";
import { Head } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Globe2, Sparkles } from "lucide-react";
import {
  ExternalOpportunity,
  defaultExternalOpps,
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

export default function ExternalOpportunitiesPage({
  extOpps,
  siteContents,
}: {
  extOpps?: ExternalOpportunity[];
  siteContents?: Record<string, string>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [statusTab, setStatusTab] = useState<OpportunityStatusTab>("active");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedOpp, setSelectedOpp] = useState<ExternalOpportunity | null>(null);

  const effectiveOpps =
    extOpps && extOpps.length > 0 ? extOpps : defaultExternalOpps;

  const { active: activeOpps, expired: expiredOpps } = useMemo(
    () => partitionByStatus(effectiveOpps),
    [effectiveOpps]
  );

  const currentPool = statusTab === "active" ? activeOpps : expiredOpps;

  const heroSubtitle =
    siteContents?.["external_opportunities.banner.subtitle"] ||
    "Curated national startup pitching programs, DPIIT awards, global immersions, and institutional investor summits for ambitious founders.";
  const heroImage =
    siteContents?.["external_opportunities.banner.image"] ||
    "/Banners/Opportunities/external.png";
  const heroImageWebp = heroImage.replace(/\.(png|jpe?g)$/i, ".webp");

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(currentPool.map((f) => f.category).filter(Boolean))
    );
    return ["All", ...unique].map((cat) => ({ id: cat, label: cat }));
  }, [currentPool]);

  const filteredOpps = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return currentPool.filter((opp) => {
      const matchesSearch =
        !q ||
        opp.name.toLowerCase().includes(q) ||
        opp.category.toLowerCase().includes(q) ||
        opp.eligibility.toLowerCase().includes(q) ||
        (opp.amount && opp.amount.toLowerCase().includes(q)) ||
        (opp.description && opp.description.toLowerCase().includes(q));
      const matchesCat =
        selectedCategory === "All" || opp.category === selectedCategory;
      return matchesSearch && matchesCat;
    });
  }, [currentPool, searchQuery, selectedCategory]);

  const handleStatusChange = (next: OpportunityStatusTab) => {
    setStatusTab(next);
    setSelectedCategory("All");
  };

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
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
        ".opp-card-item",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.35, stagger: 0.04, ease: "power2.out" }
      );
    },
    { scope: containerRef, dependencies: [statusTab, searchQuery, selectedCategory] }
  );

  return (
    <div
      ref={containerRef}
      className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 transition-colors selection:bg-[#C41230] selection:text-white"
    >
      <Head>
        <title>External Opportunities &amp; Hackathons | Bennett Hatchery Foundation</title>
        <link rel="preload" as="image" href={heroImageWebp} type="image/webp" fetchPriority="high" />
      </Head>
      <Navbar />

      <main className="flex-1">
        {/* Compact Mobile-First Hero */}
        <section className="relative min-h-[34vh] sm:min-h-[42vh] lg:min-h-[46vh] flex flex-col justify-end overflow-hidden bg-zinc-950 pb-6 sm:pb-12 border-b border-zinc-200 dark:border-zinc-800 w-full max-w-full">
          <div className="absolute top-0 right-0 w-full h-full z-0 overflow-hidden">
            <picture>
              <source srcSet={heroImageWebp} type="image/webp" />
              <img
                src={heroImage}
                fetchPriority="high"
                loading="eager"
                decoding="async"
                width={1920}
                height={683}
                className="w-full h-full object-cover object-right"
                alt="External Opportunities Banner"
              />
            </picture>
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
              External Opportunities
              <span className="block mt-1 sm:mt-1.5 text-[#C41230] dark:text-red-400">&amp; Hackathons.</span>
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
          activeCount={activeOpps.length}
          expiredCount={expiredOpps.length}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchPlaceholder="Search hackathons, immersions, grants..."
          filterLabel="Category"
          chips={categories}
          selectedChip={selectedCategory}
          onChipSelect={setSelectedCategory}
          hasActiveFilters={selectedCategory !== "All" || Boolean(searchQuery)}
          onResetFilters={resetFilters}
        />

        {/* Compact Symmetric 3-Column Grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3.5 mb-6 border-b border-zinc-200 dark:border-zinc-800 gap-2">
            <div>
              <h2 className="text-lg sm:text-xl font-serif font-bold text-zinc-900 dark:text-white">
                {statusTab === "active"
                  ? "Active External & Global Programmes"
                  : "Past / Expired External Programmes"}
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Showing{" "}
                <span className="font-semibold text-zinc-900 dark:text-zinc-200">
                  {filteredOpps.length}
                </span>{" "}
                {statusTab === "active" ? "active" : "closed"} opportunities
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 dark:text-zinc-500">
              <Globe2 size={13} />
              <span>National &amp; international calls</span>
            </div>
          </div>

          {filteredOpps.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
              {filteredOpps.map((opp) => {
                const expired = !isOpportunityActive(opp.deadline);
                const brit = isBritIndiaOpp(opp);
                const flyerUrl = getFlyerUrl(opp);

                return (
                  <div key={opp.id} className="opp-card-item h-full">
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
                              onClick: () => setSelectedOpp(opp),
                            }
                          : null
                      }
                      metricLabel={brit ? "Programme Fee & Cohort" : "Prize Pool / Grant"}
                      metricValue={opp.amount || "Cash Prizes & Incubation"}
                      onDetails={() => setSelectedOpp(opp)}
                      applyHref={opp.link}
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
                No {statusTab === "active" ? "active" : "past"} external opportunities match
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
                Try switching between Active and Past / Expired or resetting filters.
              </p>
              {(selectedCategory !== "All" || searchQuery) && (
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

      <ExternalOpportunityModal
        opportunity={selectedOpp}
        onClose={() => setSelectedOpp(null)}
      />

      <Footer />
    </div>
  );
}
