import React, { useRef, useState } from "react";
import { Link } from "@inertiajs/react";
import BennovateLayout from "@/Components/Bennovate/layout/BennovateLayout";
import { useBennovateMotion } from "@/Components/Bennovate/useBennovateMotion";
import {
  SECRETARIAT_CONTACT,
  SPEAKER_LINEUP_STATUS,
  UNIVERSITY_LEADERSHIP,
} from "@/data/bennovate/leadership";
import { INTEREST_FORM_URL } from "@/data/bennovate/manifesto";

export default function Leadership() {
  const [selectedLeaderIdx, setSelectedLeaderIdx] = useState(0);
  const motionRef = useRef<HTMLDivElement>(null);
  useBennovateMotion(motionRef);
  const activeLeader =
    UNIVERSITY_LEADERSHIP[selectedLeaderIdx] || UNIVERSITY_LEADERSHIP[0];

  return (
    <BennovateLayout
      title="Leadership, Governance & Speakers — Bennovate 5.0"
      description="Institutional governance of Bennett University, The Times Group, and CIE alongside confirmed status of Global Speakers and the Patrons' Circle for Bennovate 5.0."
      canonicalPath="/events/Bennovate/leadership"
    >
      <div ref={motionRef}>
      {/* Opening Header */}
      <section className="pt-24 sm:pt-28 pb-12 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12] border-b border-[#E2E6EE] dark:border-zinc-800">
        <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div data-bv-hero="stagger" className="lg:col-span-7 space-y-4">
            <div data-bv-hero-item="" className="bv-meta text-[13px] font-bold uppercase tracking-wider text-[#A42135]">
              People &amp; Institutional Governance
            </div>
            <h1 data-bv-hero="title" className="bv-display text-[#101828] dark:text-white">
              Institutional Leadership &amp; Global Speakers
            </h1>
            <p data-bv-hero-item="" className="bv-lead text-[#475467] dark:text-zinc-300 max-w-2xl">
              Bennovate 5.0 is convened by Bennett University, The Times Group, and India&apos;s First School of Inclusive Entrepreneurship through the Centre for Innovation &amp; Entrepreneurship.
            </p>
          </div>
          <div data-bv-hero="stagger" className="lg:col-span-5 lg:text-right">
            <Link
              data-bv-hero-item=""
              href="/bhf/governance"
              className="bennovate-link text-[15.5px] text-[#142A50] dark:text-white py-2"
            >
              View Parent CIE Governance Directory
            </Link>
          </div>
        </div>
      </section>

      {/* Convenor's Address */}
      <section className="py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-[#091426] text-white">
        <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-4">
            <div data-bv-hero="media" className="bv-photo-frame overflow-hidden bg-[#142A50]">
              <img
                src={SECRETARIAT_CONTACT.photo}
                alt={SECRETARIAT_CONTACT.name}
                className="w-full h-[360px] sm:h-[420px] object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-6">
            <div className="bv-meta text-[13px] font-bold uppercase tracking-wider text-slate-300">
              Summit Convenor &amp; Secretariat
            </div>
            <blockquote data-bv-reveal="masked-title" className="bennovate-hanging-quote bv-quote text-white">
              {SECRETARIAT_CONTACT.quote}
            </blockquote>

            <div className="pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-1">
                <div className="text-[20px] font-bold text-white">
                  {SECRETARIAT_CONTACT.name}
                </div>
                <div className="space-y-0.5 text-[15.5px] text-slate-300 leading-snug">
                  {SECRETARIAT_CONTACT.titles.map((line) => (
                    <div key={line}>{line}</div>
                  ))}
                </div>
                <div className="text-[14.5px] text-slate-400 pt-0.5">
                  School of Inclusive Entrepreneurship, Bennett University (The Times Group)
                </div>
              </div>

              <div className="space-y-1.5 text-[15px] text-slate-300">
                <div>
                  <a
                    href={`mailto:${SECRETARIAT_CONTACT.emails[0]}`}
                    className="underline underline-offset-4 hover:text-white"
                  >
                    {SECRETARIAT_CONTACT.emails[0]}
                  </a>
                </div>
                <div>
                  <a
                    href={`mailto:${SECRETARIAT_CONTACT.emails[1]}`}
                    className="underline underline-offset-4 hover:text-white"
                  >
                    {SECRETARIAT_CONTACT.emails[1]}
                  </a>
                </div>
                <div className="bv-meta pt-1">{SECRETARIAT_CONTACT.phone}</div>
                <div className="text-[14px] text-slate-400 pt-1">
                  Bennett University, Plot Nos 8-11, TechZone II, Greater Noida, UP 201310
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* University & CIE Institutional Leadership Directory */}
      <section className="py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12] border-b border-[#E2E6EE] dark:border-zinc-800">
        <div className="max-w-[1520px] mx-auto space-y-8">
          <div className="max-w-3xl space-y-3">
            <h2 data-bv-reveal="masked-title" className="bv-h2 text-[#101828] dark:text-white">
              University Patrons &amp; Executive Leadership
            </h2>
            <p className="bv-body text-[#475467] dark:text-zinc-300">
              Verified university leadership guiding Bennett University and the Centre for Innovation &amp; Entrepreneurship across the February 2027 convening.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 border-t border-[#E2E6EE] dark:border-zinc-800">
              {UNIVERSITY_LEADERSHIP.map((leader, idx) => {
                const isSelected = idx === selectedLeaderIdx;
                return (
                  <button
                    key={leader.name}
                    type="button"
                    onClick={() => setSelectedLeaderIdx(idx)}
                    className={`w-full text-left py-4 px-4 border-b border-[#E2E6EE] dark:border-zinc-800 transition-colors flex items-center gap-4 min-h-[72px] ${
                      isSelected
                        ? "bg-[#F5F6F8] dark:bg-[#0E1624]"
                        : "hover:bg-[#F5F6F8]/60 dark:hover:bg-zinc-900/40"
                    }`}
                  >
                    <img
                      src={leader.image}
                      alt={leader.name}
                      className="w-12 h-12 rounded-full object-cover object-top shrink-0 border border-[#E2E6EE] dark:border-zinc-700"
                    />
                    <div className="min-w-0">
                      <div
                        className={`text-[17px] font-bold truncate ${
                          isSelected
                            ? "text-[#A42135] dark:text-[#F48B9B]"
                            : "text-[#101828] dark:text-white"
                        }`}
                      >
                        {leader.name}
                      </div>
                      <div className="text-[14px] text-[#475467] dark:text-zinc-400 truncate">
                        {leader.role}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              key={activeLeader.name}
              className="lg:col-span-7 bv-panel-enter bg-[#F5F6F8] dark:bg-[#0E1624] border border-[#E2E6EE] dark:border-zinc-800 p-6 sm:p-10 grid grid-cols-1 sm:grid-cols-12 gap-8 items-start"
            >
              <div className="sm:col-span-5 overflow-hidden bg-[#142A50]">
                <img
                  src={activeLeader.image}
                  alt={activeLeader.name}
                  className="w-full h-[280px] sm:h-[320px] object-cover object-top"
                />
              </div>
              <div className="sm:col-span-7 space-y-4">
                <div className="text-[14px] font-bold text-[#A42135] dark:text-[#F48B9B]">
                  {activeLeader.tagline}
                </div>
                <h3 className="bv-h3 text-[#101828] dark:text-white">
                  {activeLeader.name}
                </h3>
                {activeLeader.roles ? (
                  <div className="space-y-0.5 text-[15.5px] font-semibold text-[#142A50] dark:text-slate-300 leading-snug">
                    {activeLeader.roles.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[15.5px] font-semibold text-[#142A50] dark:text-slate-300">
                    {activeLeader.role}
                  </p>
                )}
                <div className="space-y-3 pt-2 border-t border-[#E2E6EE] dark:border-zinc-800">
                  {activeLeader.bio.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="bv-body text-[#475467] dark:text-zinc-300"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
                <div className="pt-2">
                  <a
                    href={`mailto:${activeLeader.email}`}
                    className="bv-meta text-[13.5px] font-semibold text-[#142A50] dark:text-[#6FC4E3] underline underline-offset-4"
                  >
                    {activeLeader.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Global Speakers Confirmation Status */}
      <section id="speakers" className="scroll-mt-24 py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-[#F5F6F8] dark:bg-[#0E1624]">
        <div data-bv-reveal="card-lift" className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <h2 className="bv-h2 text-[#101828] dark:text-white">
              {SPEAKER_LINEUP_STATUS.headline}
            </h2>
            <p className="text-[17px] font-bold text-[#A42135]">
              {SPEAKER_LINEUP_STATUS.statusNote}
            </p>
            <p className="bv-body text-[#475467] dark:text-zinc-300">
              {SPEAKER_LINEUP_STATUS.description}
            </p>
            <p className="bv-body text-[#475467] dark:text-zinc-400">
              {SPEAKER_LINEUP_STATUS.previousHighlights}
            </p>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
            <a
              href={INTEREST_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-full bg-[#A42135] hover:bg-[#8B1528] text-white text-[15px] font-semibold transition-colors"
            >
              Nominate a Speaker
            </a>
            <Link
              href="/events/Bennovate/programme"
              className="inline-flex items-center justify-center min-h-[46px] px-6 py-2.5 rounded-full border border-[#D0D5DD] dark:border-zinc-700 bg-white dark:bg-zinc-900 text-[#101828] dark:text-white text-[15px] font-semibold transition-colors"
            >
              View Plenary Sessions
            </Link>
          </div>
        </div>
      </section>
      </div>
    </BennovateLayout>
  );
}
