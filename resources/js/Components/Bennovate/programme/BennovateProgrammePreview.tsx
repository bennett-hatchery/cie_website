import React, { useMemo, useState } from "react";
import { Link } from "@inertiajs/react";
import {
  ALL_SUMMIT_SESSIONS,
  DELEGATE_SESSIONS,
  EXPO_SESSIONS,
  SUMMIT_DAYS,
} from "@/data/bennovate/programme";

type PreviewTab = 0 | 1 | 2 | 3 | "expo";

const PREVIEW_TABS: {
  id: PreviewTab;
  dateLabel: string;
  themeLabel: string;
}[] = [
  { id: 0, dateLabel: "24 February", themeLabel: "Pre-Summit Gala" },
  { id: 1, dateLabel: "25 February", themeLabel: "For Everyone" },
  { id: 2, dateLabel: "26 February", themeLabel: "Everywhere" },
  { id: 3, dateLabel: "27 February", themeLabel: "Without Borders" },
  { id: "expo", dateLabel: "25–27 February", themeLabel: "Expo & Competitions" },
];

export default function BennovateProgrammePreview() {
  const [activeTab, setActiveTab] = useState<PreviewTab>(1);

  const previewData = useMemo(() => {
    if (activeTab === "expo") {
      const featured = EXPO_SESSIONS.filter(
        (s) =>
          s.flagship ||
          s.id === "e1" ||
          s.id === "e5" ||
          s.id === "st5" ||
          s.id === "c2"
      ).slice(0, 5);
      return {
        heading: "Expo & Competition Track",
        question:
          "Three concurrent days featuring 100 startup stalls, student pitch sprints, and the Global Pitch Cup final.",
        countsLabel: `${EXPO_SESSIONS.length} track sessions across 3 arenas`,
        sessions: featured,
        programmeHref: "/events/Bennovate/programme?agenda=expo",
      };
    }

    const dayMeta = SUMMIT_DAYS.find((d) => d.day === activeTab) || SUMMIT_DAYS[1];
    const daySessions = DELEGATE_SESSIONS.filter((s) => s.day === activeTab);
    const mainCount = daySessions.filter((s) => s.track === "main").length;
    const breakoutCount = daySessions.filter((s) => s.track === "breakout").length;

    const highlighted =
      activeTab === 0
        ? daySessions.slice(0, 5)
        : daySessions
            .filter(
              (s) =>
                s.flagship ||
                s.id === "s7" ||
                s.id === "s9" ||
                s.id === "s50" ||
                s.id === "s58" ||
                s.id === "s99" ||
                s.id === "s116"
            )
            .slice(0, 5);

    return {
      heading: dayMeta.theme,
      question: dayMeta.question || dayMeta.date,
      countsLabel:
        breakoutCount > 0
          ? `${mainCount} main stage sessions and ${breakoutCount} parallel breakouts`
          : `${mainCount} evening programme segments`,
      sessions: highlighted,
      programmeHref: `/events/Bennovate/programme?day=${activeTab}`,
    };
  }, [activeTab]);

  return (
    <section
      id="programme"
      className="py-12 sm:py-16 lg:py-20 px-5 sm:px-8 lg:px-12 bg-[#F5F6F8] dark:bg-[#0E1624] border-t border-[#E2E6EE] dark:border-zinc-800"
    >
      <div className="max-w-[1520px] mx-auto space-y-8 sm:space-y-10">
        {/* Top Editorial Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
          <div className="lg:col-span-7 space-y-3">
            <h2
              data-bv-reveal="masked-title"
              className="bv-h2 text-[#101828] dark:text-white"
            >
              Three-Day Agenda Overview
            </h2>
            <p className="bv-body text-[#475467] dark:text-zinc-300 max-w-2xl">
              Scheduled from 24 to 27 February 2027 at Bennett University, Delhi NCR (all timings in IST). Browse daily themes and highlighted sessions across all {ALL_SUMMIT_SESSIONS.length} sessions.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <Link
              href={previewData.programmeHref}
              className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 rounded-full bg-[#A42135] hover:bg-[#8B1528] text-white text-[14.5px] font-semibold transition-colors"
            >
              Open Programme Explorer
            </Link>
            <Link
              href="/events/Bennovate/programme?view=matrix"
              className="inline-flex items-center justify-center min-h-[46px] px-6 py-3 rounded-full border border-[#142A50] dark:border-zinc-600 text-[#142A50] dark:text-white hover:bg-[#142A50] hover:text-white dark:hover:bg-white dark:hover:text-[#091426] text-[14.5px] font-semibold transition-colors"
            >
              View Timetable Matrix
            </Link>
          </div>
        </div>

        {/* Day & Track Selector Tabs */}
        <div
          role="tablist"
          aria-label="Programme days and tracks"
          className="flex items-stretch gap-2 sm:gap-4 overflow-x-auto border-b border-[#D0D5DD] dark:border-zinc-800 pb-0"
        >
          {PREVIEW_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={String(tab.id)}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 text-left px-3 sm:px-4 pb-4 pt-2 border-b-[3px] transition-colors cursor-pointer min-h-[56px] ${
                  active
                    ? "border-[#A42135] text-[#101828] dark:text-white"
                    : "border-transparent text-[#475467] dark:text-zinc-400 hover:text-[#101828] dark:hover:text-white"
                }`}
              >
                <span className="block bv-meta text-[12.5px] font-medium">
                  {tab.dateLabel}
                </span>
                <span className="block text-[17px] sm:text-[19px] font-bold tracking-tight mt-0.5">
                  {tab.themeLabel}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Day Preview Panel (Asymmetric 4/8 Split) */}
        <div
          key={String(activeTab)}
          role="tabpanel"
          className="bv-panel-enter grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start pt-2"
        >
          {/* Left 4 cols: Day Theme Intro */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="bv-h3 text-[#101828] dark:text-white">
              {previewData.heading}
            </h3>
            <p className="bv-body text-[#475467] dark:text-zinc-300">
              {previewData.question}
            </p>
            <p className="text-[14px] font-semibold text-[#142A50] dark:text-[#6FC4E3] pt-1">
              {previewData.countsLabel}
            </p>
            <div className="pt-2">
              <Link
                href={previewData.programmeHref}
                className="bennovate-link text-[15px] text-[#A42135] dark:text-rose-400"
              >
                See full schedule for this programme
              </Link>
            </div>
          </div>

          {/* Right 8 cols: Hairline-Ruled Featured Session List */}
          <div data-bv-reveal="stagger-group" className="lg:col-span-8 divide-y divide-[#D0D5DD] dark:divide-zinc-800 border-t border-b border-[#D0D5DD] dark:border-zinc-800">
            {previewData.sessions.map((session) => (
              <div
                key={session.id}
                data-bv-stagger-item=""
                className="py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <div className="sm:col-span-3">
                  <time className="bv-meta text-[#142A50] dark:text-[#6FC4E3] font-semibold block">
                    {session.timingLabel}
                  </time>
                  <span className="text-[13px] text-[#475467] dark:text-zinc-400 block mt-0.5">
                    {session.format}
                  </span>
                </div>

                <div className="sm:col-span-6 space-y-1">
                  <Link
                    href={`/events/Bennovate/programme/session/${session.slug}`}
                    className="block text-[17.5px] sm:text-[18.5px] font-bold text-[#101828] dark:text-white hover:text-[#A42135] dark:hover:text-rose-400 transition-colors leading-snug"
                  >
                    {session.title}
                  </Link>
                  <p className="text-[14.5px] text-[#475467] dark:text-zinc-300 leading-relaxed line-clamp-2">
                    {session.summary}
                  </p>
                </div>

                <div className="sm:col-span-3 sm:text-right flex sm:flex-col sm:items-end justify-between gap-2">
                  <span className="text-[13px] font-medium text-[#475467] dark:text-zinc-400">
                    {session.accessLabel}
                  </span>
                  <Link
                    href={`/events/Bennovate/programme/session/${session.slug}`}
                    className="text-[13.5px] font-semibold text-[#142A50] dark:text-[#6FC4E3] underline underline-offset-4 hover:text-[#A42135]"
                  >
                    Session details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
