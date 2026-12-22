import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "@inertiajs/react";
import { Calendar, Check, Clock, Download, Globe2, Plus } from "lucide-react";
import BennovateLayout from "@/Components/Bennovate/layout/BennovateLayout";
import { useBennovateMotion } from "@/Components/Bennovate/useBennovateMotion";
import {
  PICKS_STORAGE_KEY,
  buildIcsEvent,
  getRelatedSessions,
  getSessionById,
  getSessionBySlug,
} from "@/data/bennovate/programme";
import { BENNOVATE_DOMAINS } from "@/data/bennovate/domains";

interface SessionDetailProps {
  slug: string;
}

export default function SessionDetail({ slug }: SessionDetailProps) {
  const session = useMemo(() => getSessionBySlug(slug), [slug]);
  const motionRef = useRef<HTMLDivElement>(null);
  useBennovateMotion(motionRef);

  const [picks, setPicks] = useState<string[]>([]);
  const [statusMessage, setStatusMessage] = useState<string>("");

  useEffect(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem(PICKS_STORAGE_KEY) || "[]"
      );
      if (Array.isArray(saved)) {
        setPicks(saved);
      }
    } catch {
      setPicks([]);
    }
  }, []);

  if (!session) {
    return (
      <BennovateLayout
        title="Session Not Found — Bennovate 5.0"
        canonicalPath="/events/Bennovate/programme"
      >
        <section className="pt-32 pb-24 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12]">
          <div className="max-w-3xl mx-auto space-y-6">
            <h1 className="bv-h2 text-[#101828] dark:text-white">
              Programme Session Not Found
            </h1>
            <p className="bv-body text-[#475467] dark:text-zinc-300">
              The requested session link could not be matched to a current session in the Bennovate 5.0 programme. Please return to the full explorer to browse all confirmed and tentative sessions.
            </p>
            <div className="pt-2">
              <Link
                href="/events/Bennovate/programme"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[#A42135] hover:bg-[#8B1528] text-white text-[15px] font-semibold transition-colors"
              >
                Open Agenda
              </Link>
            </div>
          </div>
        </section>
      </BennovateLayout>
    );
  }

  const isPicked = picks.includes(session.id);
  const related = getRelatedSessions(session, 4);
  const linkedDomains = BENNOVATE_DOMAINS.filter((d) =>
    session.domainIds.includes(d.id)
  );

  const toggleMySchedule = () => {
    if (session.accessKind !== "open" || session.day === 0) return;
    let next: string[];
    if (isPicked) {
      next = picks.filter((id) => id !== session.id);
      setStatusMessage("Removed from My Bennovate Schedule.");
    } else {
      const slotConflict = picks.find((id) => {
        const existing = getSessionById(id);
        return (
          existing &&
          session.agenda === "delegate" &&
          existing.agenda === "delegate" &&
          existing.day === session.day &&
          existing.startTime === session.startTime
        );
      });
      if (slotConflict) {
        next = picks
          .filter((id) => id !== slotConflict)
          .concat(session.id);
        const replaced = getSessionById(slotConflict);
        setStatusMessage(
          `Added to My Schedule (replaced "${replaced?.title || "overlapping session"}" in this time slot).`
        );
      } else {
        next = [...picks, session.id];
        setStatusMessage("Added to My Bennovate Schedule.");
      }
    }
    setPicks(next);
    try {
      localStorage.setItem(PICKS_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors in private mode
    }
  };

  const handleDownloadIcs = () => {
    const icsContent = buildIcsEvent(session);
    const blob = new Blob([icsContent], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${session.slug}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const trackDisplay =
    session.agenda === "expo"
      ? session.format
      : session.track === "main"
        ? "Main Stage Delegate Summit"
        : "Breakout & Dialogue Track";

  return (
    <BennovateLayout
      title={`${session.title} — Bennovate 5.0 Programme`}
      description={session.summary}
      canonicalPath={`/events/Bennovate/programme/session/${session.slug}`}
    >
      <div ref={motionRef}>
      <section className="pt-24 sm:pt-32 pb-16 sm:pb-24 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12] border-b border-[#E2E6EE] dark:border-zinc-800">
        <div className="max-w-[1440px] mx-auto space-y-12">
          <div>
            <Link
              href={
                session.day === "all"
                  ? "/events/Bennovate/programme?agenda=expo"
                  : `/events/Bennovate/programme?day=${session.day}`
              }
              className="bennovate-link text-[15px] text-[#475467] dark:text-zinc-300"
            >
              Return to Programme Explorer
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Main Session Dossier */}
            <div className="lg:col-span-8 space-y-8">
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3 bv-meta text-[13px] font-bold">
                  <span className="text-[#A42135] dark:text-[#F48B9B]">
                    {trackDisplay}
                  </span>
                  <span className="text-[#475467] dark:text-zinc-400">
                    {session.status === "tentative"
                      ? "Timing Tentative / To Be Announced"
                      : "Confirmed Programme Slot"}
                  </span>
                  {session.flagship && (
                    <span className="px-2.5 py-0.5 bg-[#A42135] text-white text-[11.5px] uppercase tracking-wider">
                      Flagship Session
                    </span>
                  )}
                </div>

                <h1 data-bv-hero="title" className="bv-h2 text-[#101828] dark:text-white">
                  {session.title}
                </h1>
              </div>

              <div data-bv-reveal="card-lift" className="py-6 border-t border-b border-[#E2E6EE] dark:border-zinc-800">
                <h2 className="text-[14px] font-bold uppercase tracking-wider text-[#475467] dark:text-zinc-400 mb-3">
                  Session Overview
                </h2>
                <p className="bv-lead text-[#101828] dark:text-slate-200">
                  {session.summary}
                </p>
                {session.inviteNote && (
                  <p className="mt-4 text-[15.5px] font-semibold text-[#A42135] dark:text-[#F48B9B]">
                    {session.inviteNote}
                  </p>
                )}
              </div>

              {linkedDomains.length > 0 && (
                <div className="space-y-4">
                  <h2 className="text-[14px] font-bold uppercase tracking-wider text-[#475467] dark:text-zinc-400">
                    Connected Domains of Inclusive Entrepreneurship
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {linkedDomains.map((dom) => (
                      <Link
                        key={dom.id}
                        href="/events/Bennovate#tracks"
                        className="p-5 bg-[#F5F6F8] dark:bg-[#0E1624] border border-[#E2E6EE] dark:border-zinc-800 hover:border-[#A42135] transition-colors space-y-1.5"
                      >
                        <div className="bv-meta text-[12px] font-bold text-[#A42135]">
                          Domain {dom.num}
                        </div>
                        <div className="text-[17px] font-bold text-[#101828] dark:text-white">
                          {dom.title}
                        </div>
                        <div className="text-[14px] text-[#475467] dark:text-zinc-400">
                          {dom.tagline}
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                {session.accessKind === "open" && session.day !== 0 && (
                  <button
                    type="button"
                    onClick={toggleMySchedule}
                    className={`inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full text-[15px] font-semibold transition-colors ${
                      isPicked
                        ? "bg-[#0D6466] text-white hover:bg-[#094D4F]"
                        : "bg-[#A42135] text-white hover:bg-[#8B1528]"
                    }`}
                  >
                    {isPicked ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>In My Personal Schedule</span>
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4" />
                        <span>Add to My Personal Schedule</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleDownloadIcs}
                  className="inline-flex items-center gap-2 min-h-[46px] px-6 py-2.5 rounded-full border border-[#D0D5DD] dark:border-zinc-700 hover:border-[#142A50] text-[#101828] dark:text-white text-[15px] font-semibold transition-colors"
                >
                  <Download className="w-4 h-4" />
                  <span>Add to Calendar (.ics)</span>
                </button>
              </div>

              {statusMessage && (
                <p className="text-[14.5px] font-semibold text-[#0D6466] dark:text-[#6FC4E3]">
                  {statusMessage}
                </p>
              )}
            </div>

            {/* Metadata Rail */}
            <aside className="lg:col-span-4 bg-[#F5F6F8] dark:bg-[#0E1624] border border-[#E2E6EE] dark:border-zinc-800 p-6 sm:p-8 space-y-6">
              <h2 className="text-[18px] font-bold text-[#101828] dark:text-white border-b border-[#E2E6EE] dark:border-zinc-800 pb-3">
                Session Logistics
              </h2>

              <dl className="space-y-4 text-[15px]">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-[#A42135] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-[13px] font-semibold text-[#475467] dark:text-zinc-400">
                      Date
                    </dt>
                    <dd className="font-bold text-[#101828] dark:text-white">
                      {session.dateLabel}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#A42135] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-[13px] font-semibold text-[#475467] dark:text-zinc-400">
                      Time ({session.timezone})
                    </dt>
                    <dd className="font-bold text-[#101828] dark:text-white bv-meta">
                      {session.timingLabel}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe2 className="w-5 h-5 text-[#A42135] shrink-0 mt-0.5" />
                  <div>
                    <dt className="text-[13px] font-semibold text-[#475467] dark:text-zinc-400">
                      Format &amp; Theme
                    </dt>
                    <dd className="font-semibold text-[#101828] dark:text-white">
                      {session.format}
                    </dd>
                    <dd className="text-[14px] text-[#475467] dark:text-zinc-400">
                      Theme: {session.theme}
                    </dd>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#E2E6EE] dark:border-zinc-800">
                  <dt className="text-[13px] font-semibold text-[#475467] dark:text-zinc-400">
                    Access Eligibility
                  </dt>
                  <dd className="font-bold text-[#142A50] dark:text-[#6FC4E3] mt-0.5">
                    {session.accessLabel}
                  </dd>
                </div>

                <div className="pt-3 border-t border-[#E2E6EE] dark:border-zinc-800 text-[13.5px] text-[#475467] dark:text-zinc-400">
                  Bennett University, Plot Nos 8-11, TechZone II, Greater Noida, Delhi NCR
                </div>
              </dl>

              <div className="pt-2 border-t border-[#E2E6EE] dark:border-zinc-800">
                <Link
                  href="/events/Bennovate/attend"
                  className="bennovate-link text-[15px] text-[#A42135]"
                >
                  Check Delegate &amp; Pass Categories
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related Sessions */}
      {related.length > 0 && (
        <section className="py-16 sm:py-20 px-5 sm:px-8 lg:px-12 bg-[#F5F6F8] dark:bg-[#0E1624]">
          <div className="max-w-[1440px] mx-auto space-y-8">
            <h2 className="bv-h3 text-[#101828] dark:text-white">
              Related Programme Sessions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 border-t border-[#E2E6EE] dark:border-zinc-800 pt-8">
              {related.map((other) => (
                <Link
                  key={other.id}
                  href={`/events/Bennovate/programme/session/${other.slug}`}
                  className="bg-white dark:bg-[#070B12] border border-[#E2E6EE] dark:border-zinc-800 hover:border-[#A42135] p-6 flex flex-col justify-between gap-4 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="bv-meta text-[12.5px] font-bold text-[#A42135]">
                      {other.day === "all"
                        ? "All 3 Days"
                        : other.day === 0
                          ? "24 Feb"
                          : `Day ${other.day}`}{" "}
                      ({other.timingLabel})
                    </div>
                    <h3 className="text-[17.5px] font-bold text-[#101828] dark:text-white leading-snug">
                      {other.title}
                    </h3>
                    <p className="text-[14px] text-[#475467] dark:text-zinc-400 line-clamp-3">
                      {other.summary}
                    </p>
                  </div>
                  <span className="text-[14px] font-semibold text-[#142A50] dark:text-slate-300">
                    Read session dossier
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
      </div>
    </BennovateLayout>
  );
}
