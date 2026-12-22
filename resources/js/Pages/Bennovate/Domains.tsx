import React, { useMemo, useRef, useState } from "react";
import { Link } from "@inertiajs/react";
import BennovateLayout from "@/Components/Bennovate/layout/BennovateLayout";
import FlexCarousel from "@/Components/FlexCarousel";
import { BENNOVATE_DOMAINS } from "@/data/bennovate/domains";
import { useBennovateMotion } from "@/Components/Bennovate/useBennovateMotion";

export default function Domains() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const motionRef = useRef<HTMLDivElement>(null);
  useBennovateMotion(motionRef);

  const carouselItems = useMemo(
    () =>
      BENNOVATE_DOMAINS.map((d) => ({
        src: d.image,
        title: d.title,
        subtitle: `${d.num} — ${d.tagline}`,
      })),
    []
  );

  return (
    <BennovateLayout
      title="Ten Domains of Inclusive Entrepreneurship — Bennovate 5.0"
      description="Explore all ten inclusive entrepreneurship domains convened at Bennovate 5.0, from Deep Tech & Space Tech to Rural Innovation, Veterans, and Climate Enterprise."
      canonicalPath="/events/Bennovate/domains"
    >
      <div ref={motionRef}>
      <section className="pt-24 sm:pt-28 pb-8 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12] border-b border-[#E2E6EE] dark:border-zinc-800">
        <div className="max-w-[1520px] mx-auto space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7 space-y-4">
              <div className="bv-meta text-[13px] font-bold uppercase tracking-wider text-[#A42135]">
                Summit Thematic Architecture
              </div>
              <h1 className="bv-display text-[#101828] dark:text-white">
                Ten Domains of Inclusive Entrepreneurship
              </h1>
              <p className="bv-lead text-[#475467] dark:text-zinc-300 max-w-2xl">
                Every plenary keynote, breakout forum, and exhibition stall maps back to these ten foundational domains of enterprise.
              </p>
            </div>
            <div className="lg:col-span-5 lg:text-right">
              <Link
                href="/events/Bennovate/programme"
                className="bennovate-link text-[15.5px] text-[#142A50] dark:text-white py-2"
              >
                Browse Programme by Theme
              </Link>
            </div>
          </div>

          <div className="w-full relative h-[360px] sm:h-[420px] lg:h-[460px]">
            <FlexCarousel
              className="bv-convex-carousel"
              items={carouselItems}
              preset="convex"
              intro="rise"
              cardHeight={0.78}
              gap={20}
              squeeze={0.12}
              focusOnClick={true}
              captions={true}
              captureWheel={false}
              autoplay={false}
              onChange={(i) => setSelectedIdx(i)}
            />
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-[#F5F6F8] dark:bg-[#0E1624]">
        <div data-bv-reveal="stagger-group" className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
          {BENNOVATE_DOMAINS.map((domain, idx) => {
            const isHighlighted = idx === selectedIdx;
            const programmeUrl = domain.programmeThemes[0]
              ? `/events/Bennovate/programme?theme=${encodeURIComponent(
                  domain.programmeThemes[0]
                )}`
              : "/events/Bennovate/programme";

            return (
              <article
                id={domain.id}
                key={domain.id}
                data-bv-stagger-item=""
                className={`scroll-mt-24 flex flex-col justify-between bg-white dark:bg-[#070B12] border transition-colors ${
                  isHighlighted
                    ? "border-[#A42135]"
                    : "border-[#E2E6EE] dark:border-zinc-800"
                }`}
              >
                <div data-bv-reveal="clip-image" className="bv-photo-frame overflow-hidden bg-zinc-900">
                  <img
                    src={domain.image}
                    alt={domain.imageAlt}
                    className="w-full h-[260px] sm:h-[300px] object-cover"
                    loading="lazy"
                  />
                </div>

                <div className="p-6 sm:p-8 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="bv-meta text-[13px] font-bold text-[#A42135]">
                      Domain {domain.num} — {domain.tagline}
                    </div>
                    <h2 className="bv-h3 text-[#101828] dark:text-white">
                      {domain.title}
                    </h2>
                    <p className="bv-body text-[#475467] dark:text-zinc-300">
                      {domain.desc}
                    </p>
                    {domain.imageCredit && (
                      <p className="text-[13px] text-[#475467] dark:text-zinc-400">
                        Photography: {domain.imageCredit}
                      </p>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[#E2E6EE] dark:border-zinc-800 flex flex-wrap gap-6 items-center">
                    <Link
                      href={programmeUrl}
                      className="bennovate-link text-[15.5px] text-[#142A50] dark:text-white py-1"
                    >
                      View Connected Programme Sessions
                    </Link>
                    <Link
                      href={domain.participationRoute}
                      className="bennovate-link text-[15.5px] text-[#A42135] py-1"
                    >
                      Participation &amp; Exhibition Pathway
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
      </div>
    </BennovateLayout>
  );
}
