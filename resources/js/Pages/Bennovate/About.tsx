import React, { useRef } from "react";
import { Link } from "@inertiajs/react";
import {
  Accessibility,
  Building2,
  FlaskConical,
  Palette,
  Shield,
  Sprout,
} from "lucide-react";
import BennovateLayout from "@/Components/Bennovate/layout/BennovateLayout";
import { useBennovateMotion } from "@/Components/Bennovate/useBennovateMotion";
import {
  CULTURAL_EXTENSION,
  INDIA_PILLARS,
  MANIFESTO_CONTENT,
  PROPOSED_COMMITMENTS,
  SCHOOL_FRONTIERS,
  SCHOOL_MANDATE,
  UNSUNG_PIONEERS,
  UnsungPioneer,
} from "@/data/bennovate/manifesto";

function PioneerIcon({ iconKey }: { iconKey: UnsungPioneer["iconKey"] }) {
  const cls = "w-6 h-6";
  switch (iconKey) {
    case "flask":
      return <FlaskConical className={cls} />;
    case "palette":
      return <Palette className={cls} />;
    case "shield":
      return <Shield className={cls} />;
    case "building":
      return <Building2 className={cls} />;
    case "sprout":
      return <Sprout className={cls} />;
    case "accessibility":
      return <Accessibility className={cls} />;
  }
}

export default function About() {
  const motionRef = useRef<HTMLDivElement>(null);
  useBennovateMotion(motionRef);

  return (
    <BennovateLayout
      title="Vision, Philosophy & Outcomes — Bennovate 5.0"
      description="The philosophical manifesto of Bennovate 5.0, the Six Unsung Pioneers, India's First School of Inclusive Entrepreneurship, Why India, and Proposed Summit Outcomes."
      canonicalPath="/events/Bennovate/about"
    >
      <div ref={motionRef}>
      {/* Opening Vision Header */}
      <section className="pt-24 sm:pt-28 pb-12 sm:pb-16 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12] border-b border-[#E2E6EE] dark:border-zinc-800">
        <div className="max-w-[1520px] mx-auto space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div data-bv-hero="stagger" className="lg:col-span-7 space-y-6">
              <div data-bv-hero-item="" className="bv-meta text-[13px] font-bold uppercase tracking-wider text-[#A42135] dark:text-[#F48B9B]">
                Summit Philosophy &amp; Convening Thesis
              </div>
              <h1 data-bv-hero="title" className="bv-display text-[#101828] dark:text-white">
                {MANIFESTO_CONTENT.headline}
              </h1>
              <p data-bv-hero-item="" className="bv-lead text-[#142A50] dark:text-slate-200 font-medium">
                {MANIFESTO_CONTENT.openingParagraph}
              </p>
              <p data-bv-hero-item="" className="bv-body text-[#475467] dark:text-zinc-300">
                {MANIFESTO_CONTENT.italicStatement} {MANIFESTO_CONTENT.thesisBody}
              </p>
              <p data-bv-hero-item="" className="bv-body text-[#475467] dark:text-zinc-300">
                {MANIFESTO_CONTENT.laboratoryStatement}
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              <div data-bv-hero="media" className="bv-photo-frame overflow-hidden bg-[#F5F6F8] dark:bg-zinc-900">
                <img
                  src="/assets/Bennovate/summit-archives/bennovate-main-stage-auditorium.jpeg"
                  alt="Bennett University leadership and dignitaries launching Bennovate from the auditorium stage"
                  className="w-full h-[360px] sm:h-[460px] object-cover"
                />
              </div>
              <div data-bv-reveal="card-lift" className="p-6 bg-[#F5F6F8] dark:bg-[#0E1624] border border-[#E2E6EE] dark:border-zinc-800 space-y-2">
                <div className="text-[19px] font-extrabold text-[#101828] dark:text-white">
                  {MANIFESTO_CONTENT.mantra}
                </div>
                <p className="text-[15px] text-[#475467] dark:text-zinc-400">
                  {MANIFESTO_CONTENT.creedParts.join(" — ")}
                </p>
              </div>
            </div>
          </div>

          {/* Central Summit Thesis Strip (Moved from Home into The Summit) */}
          <div className="pt-10 border-t border-[#E2E6EE] dark:border-zinc-800 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
            <div className="lg:col-span-7 space-y-3">
              <p className="text-[14px] font-bold uppercase tracking-wider text-[#A42135] dark:text-[#F48B9B]">
                Central Summit Thesis
              </p>
              <h2
                data-bv-reveal="masked-title"
                className="bv-h2 text-[#101828] dark:text-white"
              >
                {MANIFESTO_CONTENT.centralThesisHeadline}
              </h2>
              <p className="bv-body text-[#475467] dark:text-zinc-300 max-w-2xl">
                {MANIFESTO_CONTENT.centralThesisBody}
              </p>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-[#E2E6EE] lg:dark:border-zinc-800 lg:pl-8 space-y-3">
              <p className="text-[20px] sm:text-[22px] font-bold text-[#142A50] dark:text-white tracking-tight">
                {MANIFESTO_CONTENT.mantra}
              </p>
              <div className="grid grid-cols-3 gap-4 pt-2 border-t border-[#E2E6EE] dark:border-zinc-800">
                {MANIFESTO_CONTENT.creedParts.map((part) => (
                  <div
                    key={part}
                    className="text-[14.5px] font-semibold text-[#101828] dark:text-zinc-200 leading-snug"
                  >
                    {part}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Six Unsung Pioneers */}
      <section
        id="pioneers"
        className="py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-[#F5F6F8] dark:bg-[#0E1624] border-b border-[#E2E6EE] dark:border-zinc-800"
      >
        <div className="max-w-[1520px] mx-auto space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-7 space-y-2.5">
              <h2
                data-bv-reveal="masked-title"
                className="bv-h2 text-[#101828] dark:text-white"
              >
                The Unsung Entrepreneurial Pioneers
              </h2>
              <p className="bv-body text-[#475467] dark:text-zinc-300 max-w-2xl">
                True enterprise emerges wherever individuals convert deep domain insight into enduring societal value—often completely outside the Silicon Valley venture script.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                href="/events/Bennovate#tracks"
                className="bennovate-link text-[15.5px] text-[#142A50] dark:text-white"
              >
                View Ten Domains on Home
              </Link>
            </div>
          </div>

          <div data-bv-reveal="stagger-group" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {UNSUNG_PIONEERS.map((pioneer) => (
              <div
                key={pioneer.num}
                data-bv-stagger-item=""
                className="relative overflow-hidden p-8 text-white flex flex-col justify-between min-h-[280px]"
                style={{
                  background: `linear-gradient(135deg, ${pioneer.colorStart} 0%, ${pioneer.colorEnd} 100%)`,
                }}
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="bv-meta text-[13px] font-bold text-white/80">
                    {pioneer.num}
                  </span>
                  <div className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center">
                    <PioneerIcon iconKey={pioneer.iconKey} />
                  </div>
                </div>

                <div className="space-y-3 pt-8">
                  <div className="text-[13.5px] font-semibold text-white/85 uppercase tracking-wide">
                    {pioneer.category}
                  </div>
                  <h3 className="text-[24px] font-extrabold text-white leading-tight">
                    {pioneer.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-white/90">
                    {pioneer.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* India's First School of Inclusive Entrepreneurship */}
      <section
        id="school"
        className="py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12] border-b border-[#E2E6EE] dark:border-zinc-800"
      >
        <div className="max-w-[1520px] mx-auto space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="bv-meta text-[13px] font-bold uppercase tracking-wider text-[#A42135]">
                Founding Institutional Anchor
              </div>
              <h2 data-bv-reveal="masked-title" className="bv-h2 text-[#101828] dark:text-white">
                India&apos;s First School of Inclusive Entrepreneurship
              </h2>
              <p className="bv-lead text-[#475467] dark:text-zinc-300">
                {SCHOOL_MANDATE}
              </p>
              <div className="pt-2 flex flex-wrap gap-6">
                <Link
                  href="/sie"
                  className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[#142A50] hover:bg-[#091426] text-white text-[15px] font-semibold transition-colors"
                >
                  Visit School of Inclusive Entrepreneurship
                </Link>
              </div>
            </div>

            <div data-bv-reveal="clip-image" className="lg:col-span-6 bv-photo-frame overflow-hidden bg-zinc-900">
              <div data-bv-reveal="scrub-parallax" className="overflow-hidden">
                <img
                  src="/assets/School/SoIE/Academic Programmes/IMG_9937.JPG"
                  alt="Bennett University students and faculty at School of Inclusive Entrepreneurship event"
                  className="w-full h-[320px] sm:h-[380px] object-cover"
                />
              </div>
            </div>
          </div>

          <div data-bv-reveal="stagger-group" className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-10 border-t border-[#E2E6EE] dark:border-zinc-800">
            {SCHOOL_FRONTIERS.map((frontier) => (
              <div key={frontier.code} data-bv-stagger-item="" className="space-y-2.5">
                <div className="bv-meta text-[13px] font-bold text-[#A42135]">
                  {frontier.code}
                </div>
                <h3 className="text-[20px] font-bold text-[#101828] dark:text-white">
                  {frontier.title}
                </h3>
                <p className="bv-body text-[#475467] dark:text-zinc-300">
                  {frontier.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proposed Summit Outcomes */}
      <section
        id="outcomes"
        className="py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-[#F5F6F8] dark:bg-[#0E1624] border-b border-[#E2E6EE] dark:border-zinc-800"
      >
        <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="bv-meta text-[13px] font-bold uppercase tracking-wider text-[#A42135]">
              Proposed For Closing Ratification
            </div>
            <h2 data-bv-reveal="masked-title" className="bv-h2 text-[#101828] dark:text-white">
              Four Institutional Summit Outcomes
            </h2>
            <p className="bv-body text-[#475467] dark:text-zinc-300">
              These four institutional commitments are tabled for working consultation across the summit and proposed for signature at the Saturday closing assembly.
            </p>
          </div>

          <div data-bv-reveal="stagger-group" className="lg:col-span-7 border-t border-[#E2E6EE] dark:border-zinc-800">
            {PROPOSED_COMMITMENTS.map((item) => (
              <div
                key={item.num}
                data-bv-stagger-item=""
                className="py-7 border-b border-[#E2E6EE] dark:border-zinc-800 grid grid-cols-1 sm:grid-cols-12 gap-4 items-start"
              >
                <div className="sm:col-span-2">
                  <span
                    className="inline-flex w-10 h-10 rounded-full items-center justify-center text-white bv-meta font-bold"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.num}
                  </span>
                </div>
                <div className="sm:col-span-10 space-y-2">
                  <h3 className="text-[20px] font-bold text-[#101828] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="bv-body text-[#475467] dark:text-zinc-300">
                    {item.desc}
                  </p>
                  <p className="text-[14.5px] font-semibold text-[#142A50] dark:text-slate-300">
                    {item.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why India */}
      <section
        id="why-india"
        className="py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12]"
      >
        <div className="max-w-[1520px] mx-auto space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-3">
              <div className="bv-meta text-[13px] font-bold uppercase tracking-wider text-[#A42135]">
                Host Nation Context
              </div>
              <h2 data-bv-reveal="masked-title" className="bv-h2 text-[#101828] dark:text-white">
                Why India Hosts the Global Conversation
              </h2>
              <p className="bv-body text-[#475467] dark:text-zinc-300 max-w-2xl">
                From Tier-II semiconductor design classrooms to commercial space launchers and rural circular enterprises, India demonstrates what enterprise looks like when innovation serves every demographic.
              </p>
            </div>
            <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-4">
              <Link
                href="/events/Bennovate/attend#plan-your-visit"
                className="bennovate-link text-[15.5px] text-[#142A50] dark:text-white py-2"
              >
                Plan Your Visit to Greater Noida
              </Link>
              <Link
                href="/events/Bennovate/attend"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[#A42135] hover:bg-[#8B1528] text-white text-[14.5px] font-semibold transition-colors"
              >
                View Delegate Passes
              </Link>
            </div>
          </div>

          <div className="space-y-12">
            {INDIA_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.code}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-10 border-t border-[#E2E6EE] dark:border-zinc-800"
              >
                <div
                  data-bv-reveal="clip-image"
                  className={`lg:col-span-6 bv-photo-frame overflow-hidden bg-zinc-900 ${
                    idx % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div data-bv-reveal="scrub-parallax" className="overflow-hidden">
                    <img
                      src={pillar.image}
                      alt={pillar.imageAlt}
                      className="w-full h-[280px] sm:h-[340px] object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>
                <div className="lg:col-span-6 space-y-3">
                  <div className="bv-meta text-[13px] font-bold text-[#A42135]">
                    {pillar.code} — {pillar.tag}
                  </div>
                  <div className="bv-h3 text-[#142A50] dark:text-[#6FC4E3]">
                    {pillar.metric} ({pillar.metricLabel})
                  </div>
                  <h3 className="bv-h3 text-[#101828] dark:text-white">
                    {pillar.title}
                  </h3>
                  <p className="bv-body text-[#475467] dark:text-zinc-300">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div data-bv-reveal="card-lift" className="p-6 sm:p-10 bg-[#091426] text-white grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-3">
              <div className="bv-meta text-[13px] text-slate-300">
                {CULTURAL_EXTENSION.date} — {CULTURAL_EXTENSION.location}
              </div>
              <h3 className="bv-h3 text-white">{CULTURAL_EXTENSION.title}</h3>
              <p className="bv-body text-slate-300">
                {CULTURAL_EXTENSION.description}
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                href="/events/Bennovate/attend"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-3 rounded-full bg-[#A42135] hover:bg-[#8B1528] text-white text-[15px] font-semibold transition-colors"
              >
                Explore Delegate &amp; Heritage Passes
              </Link>
            </div>
          </div>
        </div>
      </section>
      </div>
    </BennovateLayout>
  );
}
