import React, { useRef } from "react";
import { Link } from "@inertiajs/react";
import { ExternalLink } from "lucide-react";
import BennovateLayout from "@/Components/Bennovate/layout/BennovateLayout";
import Masonry from "@/Components/Masonry";
import { useBennovateMotion } from "@/Components/Bennovate/useBennovateMotion";
import {
  MASONRY_ARCHIVE_ITEMS,
  VERIFIED_LEGACY_EDITIONS,
} from "@/data/bennovate/legacy";
import { INTEREST_FORM_URL } from "@/data/bennovate/manifesto";

export default function Legacy() {
  const motionRef = useRef<HTMLDivElement>(null);
  useBennovateMotion(motionRef);

  const pastEditions = VERIFIED_LEGACY_EDITIONS.filter((ed) => !ed.isCurrent);
  const currentEdition = VERIFIED_LEGACY_EDITIONS.find((ed) => ed.isCurrent);

  return (
    <BennovateLayout
      title="Past Editions & Bennovate Legacy (1.0–5.0) — Bennett University"
      description="Bennovate Legacy: From Campus Spark to Global Convening. Explore Bennovate 1.0, 2.0, 3.0, and 4.0 official Bennett University archives alongside Bennovate 5.0."
      canonicalPath="/events/Bennovate/legacy"
    >
      <div ref={motionRef}>
        {/* Header */}
        <section className="pt-24 sm:pt-28 pb-10 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12] border-b border-[#E2E6EE] dark:border-zinc-800">
          <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div data-bv-hero="stagger" className="lg:col-span-8 space-y-3">
              <div data-bv-hero-item="" className="bv-meta text-[13px] font-bold uppercase tracking-wider text-[#A42135]">
                Past Editions — 2022 to 2027
              </div>
              <h1 data-bv-hero="title" className="bv-display text-[#101828] dark:text-white">
                Bennovate Legacy: From Campus Spark to Global Convening
              </h1>
              <p data-bv-hero-item="" className="bv-lead text-[#475467] dark:text-zinc-300 max-w-2xl">
                Four prior editions built the foundation for Bennovate 5.0—bringing together national founders, venture partners, university teams, and ecosystem institutions on the Bennett University campus.
              </p>
            </div>
            <div data-bv-hero="stagger" className="lg:col-span-4 lg:text-right">
              <a
                data-bv-hero-item=""
                href={INTEREST_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[#A42135] hover:bg-[#8B1528] text-white text-[15px] font-semibold transition-colors"
              >
                Join Bennovate 5.0
              </a>
            </div>
          </div>
        </section>

        {/* Bennovate 5.0 Flagship Showcase */}
        {currentEdition && (
          <section className="py-10 sm:py-12 px-5 sm:px-8 lg:px-12 bg-[#091426] text-white border-b border-white/10">
            <div data-bv-reveal="card-lift" className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div data-bv-hero="media" className="lg:col-span-6 bv-photo-frame overflow-hidden bg-[#142A50]">
                <img
                  src={currentEdition.featuredImage}
                  alt={currentEdition.imageAlt}
                  className="w-full h-[260px] sm:h-[340px] object-cover"
                />
              </div>
              <div className="lg:col-span-6 space-y-4">
                <div className="bv-meta text-[13px] font-bold uppercase tracking-wider text-[#6FC4E3]">
                  Upcoming Edition — {currentEdition.year}
                </div>
                <h2 className="bv-h2 text-white">
                  {currentEdition.edition}: {currentEdition.title}
                </h2>
                <p className="bv-body text-slate-300">
                  {currentEdition.summary}
                </p>
                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    href="/events/Bennovate/programme"
                    className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[#A42135] hover:bg-[#8B1528] text-white text-[14.5px] font-semibold transition-colors"
                  >
                    Explore the Agenda
                  </Link>
                  <Link
                    href="/events/Bennovate/attend"
                    className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full border border-white/25 hover:border-white text-white text-[14.5px] font-semibold transition-colors"
                  >
                    Passes &amp; Participation
                  </Link>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Editions 1.0 – 4.0 with Official Bennett University Links */}
        <section className="py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-[#F5F6F8] dark:bg-[#0E1624] border-b border-[#E2E6EE] dark:border-zinc-800">
          <div
            data-bv-reveal="stagger-group"
            className="max-w-[1520px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {pastEditions.map((ed) => (
              <article
                key={ed.edition}
                data-bv-stagger-item=""
                className="flex flex-col justify-between bg-white dark:bg-[#070B12] border border-[#E2E6EE] dark:border-zinc-800 overflow-hidden"
              >
                <div
                  data-bv-reveal="clip-image"
                  className="bv-photo-frame overflow-hidden bg-zinc-900"
                >
                  <img
                    src={ed.featuredImage}
                    alt={ed.imageAlt}
                    className="w-full h-[240px] sm:h-[280px] object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="bv-meta text-[13px] font-bold text-[#A42135]">
                        {ed.edition}
                      </span>
                      <span className="text-[13px] text-[#475467] dark:text-zinc-400">
                        {ed.year}
                      </span>
                    </div>
                    <h2 className="bv-h3 text-[#101828] dark:text-white">
                      {ed.title}
                    </h2>
                    <p className="text-[14.5px] leading-relaxed text-[#475467] dark:text-zinc-300">
                      {ed.summary}
                    </p>
                  </div>

                  {ed.officialUrl && (
                    <div className="pt-3 border-t border-[#E2E6EE] dark:border-zinc-800">
                      <a
                        href={ed.officialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-[14.5px] font-semibold text-[#142A50] dark:text-[#6FC4E3] hover:text-[#A42135] transition-colors"
                      >
                        <span>{ed.officialLabel || `Visit ${ed.edition} on Bennett.edu.in`}</span>
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Authentic Photographic Lightbox Archive */}
        <section className="py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12]">
          <div className="max-w-[1520px] mx-auto space-y-6">
            <div className="max-w-2xl space-y-2">
              <h2 data-bv-reveal="masked-title" className="bv-h2 text-[#101828] dark:text-white">
                Campus Photographic Archive
              </h2>
              <p className="bv-body text-[#475467] dark:text-zinc-300">
                Select any photograph to inspect full-resolution documentary frames from prior campus editions, or drag to rearrange the gallery grid.
              </p>
            </div>

            <Masonry
              items={MASONRY_ARCHIVE_ITEMS}
              columnWidth={260}
              gap={14}
              radius={10}
              animateFrom="bottom"
              hoverEffect="zoom"
              captions="hover"
              lightbox={true}
              draggable={true}
            />
          </div>
        </section>
      </div>
    </BennovateLayout>
  );
}
