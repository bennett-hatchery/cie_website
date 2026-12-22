import React, { useMemo, useRef, useState } from "react";
import { Link } from "@inertiajs/react";
import { ChevronDown, Search } from "lucide-react";
import "./BennovateAgenda.css";
import {
  EXPO_CATEGORY_META,
  EXPO_SESSIONS,
  ExpoCategory,
} from "@/data/bennovate/programme";
import { REGISTRATION_FORM_URL } from "@/data/bennovate/passes";

export type { ExpoCategory };

interface BennovateExpoPaneProps {
  externalSearchQuery?: string;
}

export function BennovateExpoPane({ externalSearchQuery = "" }: BennovateExpoPaneProps) {
  const [activeCategory, setActiveCategory] = useState<ExpoCategory>("all");
  const [localSearchQuery, setLocalSearchQuery] = useState("");
  const [expandedIds, setExpandedIds] = useState<string[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);

  const mobileScrollRef = useRef<HTMLDivElement>(null);
  const scrollBodyRef = useRef<HTMLDivElement>(null);
  const expandedSet = useMemo(() => new Set(expandedIds), [expandedIds]);

  const effectiveSearch = (localSearchQuery || externalSearchQuery).trim();

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCategoryChange = (next: ExpoCategory) => {
    setActiveCategory(next);
    if (scrollBodyRef.current) {
      scrollBodyRef.current.scrollTop = 0;
    }
    if (mobileScrollRef.current) {
      mobileScrollRef.current.scrollTop = 0;
    }
    setScrollProgress(0);
  };

  const handleBodyScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const max = el.scrollHeight - el.clientHeight;
    setScrollProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollTop / max)) : 0);
  };

  const visibleGroups = useMemo(() => {
    const words = effectiveSearch.toLowerCase().split(/\s+/).filter(Boolean);
    return EXPO_CATEGORY_META.filter(
      (cat) => activeCategory === "all" || activeCategory === cat.id
    )
      .map((cat) => {
        const items = EXPO_SESSIONS.filter((item) => item.track === cat.id).filter(
          (item) =>
            words.length === 0 ||
            words.every((w) =>
              `${item.title} ${item.timingLabel} ${item.summary}`
                .toLowerCase()
                .includes(w)
            )
        );
        return { ...cat, items };
      })
      .filter((g) => g.items.length > 0);
  }, [activeCategory, effectiveSearch]);

  const totalVisibleCount = useMemo(
    () => visibleGroups.reduce((acc, g) => acc + g.items.length, 0),
    [visibleGroups]
  );

  return (
    <div
      id="expo-programme"
      role="region"
      aria-label="Expo and Competition Track agenda"
      className="flex flex-col h-full min-h-0 bg-transparent text-[#101828] dark:text-white"
    >
      <div
        ref={mobileScrollRef}
        onScroll={handleBodyScroll}
        data-lenis-prevent
        className="flex-1 min-h-0 overflow-y-auto lg:overflow-hidden lg:flex lg:flex-col"
      >
        {/* Header */}
        <header className="lg:shrink-0 bg-transparent">
          <div className="px-5 sm:px-8 pt-6 sm:pt-7 pb-4 sm:pb-5">
            <h3 className="text-[22px] sm:text-[26px] font-extrabold text-[#101828] dark:text-white tracking-[-0.025em] leading-[1.15]">
              Expo &amp; Competition Track
            </h3>
            <p className="text-[14px] text-[#475467] dark:text-zinc-400 font-normal mt-1.5 leading-relaxed">
              Startup exhibitions, student competitions, and Pitch Cup finals across all three days.
            </p>
          </div>

          {/* Underline Track Switcher */}
          <div className="px-5 sm:px-8 flex items-end gap-5 sm:gap-7 border-b border-[#E2E6EE] dark:border-zinc-800 overflow-x-auto">
            {(
              [
                { id: "all", label: "All Tracks", sub: `${EXPO_SESSIONS.length} items` },
                { id: "expo", label: "Expo", sub: "All 3 days" },
                { id: "student", label: "Student", sub: "Programmes" },
                { id: "competitions", label: "Pitch Cup", sub: "Finals" },
              ] as { id: ExpoCategory; label: string; sub: string }[]
            ).map((tab) => {
              const active = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleCategoryChange(tab.id)}
                  aria-pressed={active}
                  className={`pb-3 pt-1 text-left transition-colors cursor-pointer relative shrink-0 -mb-[1px] ${
                    active
                      ? "text-[#101828] dark:text-white border-b-2 border-[#142A50] dark:border-[#6FC4E3]"
                      : "text-[#475467] dark:text-zinc-500 hover:text-[#101828] dark:hover:text-zinc-200 border-b-2 border-transparent"
                  }`}
                >
                  <span className="block text-[15px] font-bold leading-tight">
                    {tab.label}
                  </span>
                  <span className="block text-[12.5px] text-[#475467] dark:text-zinc-500 font-normal mt-0.5">
                    {tab.sub}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Count Row */}
          <div className="px-5 sm:px-8 py-3 border-b border-[#F0F2F6] dark:border-zinc-800/80 flex items-center justify-between gap-4">
            <label className="flex-1 min-w-0 flex items-center gap-2.5 text-[#475467] focus-within:text-[#101828] dark:focus-within:text-white">
              <Search size={15} className="shrink-0" aria-hidden="true" />
              <input
                type="search"
                value={localSearchQuery}
                onChange={(e) => setLocalSearchQuery(e.target.value)}
                placeholder="Filter stalls, student events, or pitch finals"
                aria-label="Filter Expo and Competition sessions"
                className="w-full border-0 p-0 shadow-none bg-transparent text-[15px] text-[#101828] dark:text-white placeholder:text-[#647084] focus:ring-0 focus:outline-none appearance-none"
              />
            </label>
            <span className="shrink-0 text-[13px] font-medium text-[#475467] dark:text-zinc-400 tabular-nums">
              {totalVisibleCount} {totalVisibleCount === 1 ? "session" : "sessions"}
            </span>
          </div>

          <div
            className="h-[2px] w-full bg-[#F5F6F8] dark:bg-zinc-800 overflow-hidden"
            aria-hidden="true"
          >
            <div
              className="h-full origin-left bg-[#142A50] dark:bg-[#6FC4E3] transition-transform duration-75"
              style={{ transform: `scaleX(${scrollProgress})` }}
            />
          </div>
        </header>

        {/* Scrollable Body */}
        <div
          ref={scrollBodyRef}
          onScroll={handleBodyScroll}
          data-lenis-prevent
          className="lg:flex-1 lg:min-h-0 lg:overflow-y-auto px-5 sm:px-8 pb-8"
        >
          {visibleGroups.length === 0 ? (
            <p className="py-14 text-[15px] text-[#475467] dark:text-zinc-400">
              No Expo or competition items match your search.
            </p>
          ) : (
            <div className="space-y-7">
              {visibleGroups.map((group) => (
                <section key={group.id}>
                  <div className="lg:sticky lg:top-0 z-10 -mx-5 sm:-mx-8 px-5 sm:px-8 py-3 bg-white/95 dark:bg-[#070B12]/95 lg:backdrop-blur-xs border-b border-[#E2E6EE] dark:border-zinc-800/80 flex flex-wrap items-baseline justify-between gap-2">
                    <h4 className="text-[15.5px] font-bold text-[#101828] dark:text-white tracking-tight">
                      {group.label}
                    </h4>
                    <span className="text-[13px] text-[#475467] dark:text-zinc-400 font-normal hidden sm:inline truncate max-w-[280px]">
                      {group.subtitle}
                    </span>
                  </div>

                  <div className="divide-y divide-[#E2E6EE] dark:divide-zinc-800/75">
                    {group.items.map((item) => {
                      const isExpanded = expandedSet.has(item.id);

                      return (
                        <article key={item.id} className="py-4">
                          <button
                            type="button"
                            onClick={() => toggleExpand(item.id)}
                            aria-expanded={isExpanded}
                            className="w-full flex items-start justify-between gap-4 text-left cursor-pointer group focus:outline-none focus-visible:underline"
                          >
                            <div className="min-w-0 flex-1 space-y-1">
                              <span className="bv-meta text-[#475467] dark:text-zinc-400 block">
                                {item.timingLabel}
                                {item.status === "tentative" ? " · Tentative" : ""}
                              </span>
                              <h5
                                className={`tracking-[-0.012em] leading-[1.35] transition-colors ${
                                  item.flagship
                                    ? "text-[17px] sm:text-[18.5px] font-extrabold text-[#A42135] dark:text-rose-400"
                                    : "text-[16.5px] sm:text-[17.5px] font-bold text-[#101828] dark:text-white group-hover:text-[#142A50] dark:group-hover:text-[#6FC4E3]"
                                }`}
                              >
                                {item.title}
                              </h5>
                            </div>

                            <ChevronDown
                              size={17}
                              aria-hidden="true"
                              className={`shrink-0 mt-5 text-[#475467] group-hover:text-[#101828] dark:group-hover:text-white transition-transform duration-300 ${
                                isExpanded ? "rotate-180" : ""
                              }`}
                            />
                          </button>

                          <div
                            className="agenda-dropdown"
                            data-open={isExpanded}
                            aria-hidden={!isExpanded}
                          >
                            <div className="agenda-dropdown-inner">
                              <div className="pt-3 space-y-2.5">
                                <p className="text-[15px] text-[#475467] dark:text-zinc-300 font-normal leading-relaxed">
                                  {item.summary}
                                </p>
                                <Link
                                  href={`/events/Bennovate/programme/session/${item.slug}`}
                                  className="inline-block text-[13.5px] font-semibold text-[#142A50] dark:text-[#6FC4E3] underline underline-offset-4 hover:text-[#A42135]"
                                >
                                  Open session details
                                </Link>
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Compact Footer */}
      <footer className="shrink-0 px-5 sm:px-8 py-4 border-t border-[#E2E6EE] dark:border-zinc-800 bg-transparent flex items-center justify-between gap-3">
        <div className="min-w-0 space-y-0.5">
          <p className="text-[14.5px] font-bold text-[#101828] dark:text-white truncate">
            Startup Registration Fee: ₹0
          </p>
          <p className="hidden sm:block text-[13px] text-[#475467] dark:text-zinc-400 font-normal">
            A participation fee of ₹1,499 is payable only upon selection. Meals included for two team members across all three days; optional stay ₹1,000 per person per day.
          </p>
        </div>

        <a
          href={REGISTRATION_FORM_URL}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center justify-center min-h-[44px] px-5 py-2 rounded-full bg-[#142A50] hover:bg-[#A42135] text-white text-[13.5px] font-semibold transition-colors duration-200 cursor-pointer shrink-0"
        >
          Apply for Startup Stall
        </a>
      </footer>
    </div>
  );
}

export default BennovateExpoPane;
