import React, { useRef, useState } from "react";
import { Link } from "@inertiajs/react";
import { Minus, Plus } from "lucide-react";
import BennovateLayout from "@/Components/Bennovate/layout/BennovateLayout";
import BennovateRegistrationSection from "@/Components/Bennovate/BennovateRegistrationSection";
import { useBennovateMotion } from "@/Components/Bennovate/useBennovateMotion";
import { EXPO_SESSIONS } from "@/data/bennovate/programme";
import { CULTURAL_EXTENSION, INTEREST_FORM_URL } from "@/data/bennovate/manifesto";
import {
  REGISTRATION_FORM_URL,
  STARTUP_EXPO_ENTITLEMENTS,
} from "@/data/bennovate/passes";
import { SECRETARIAT_CONTACT } from "@/data/bennovate/leadership";
import { SUMMIT_FAQS } from "@/data/bennovate/faqs";

export default function Attend() {
  const [openFaqId, setOpenFaqId] = useState<string>(SUMMIT_FAQS[0].id);
  const motionRef = useRef<HTMLDivElement>(null);
  useBennovateMotion(motionRef);

  const expoItems = EXPO_SESSIONS.filter((s) => s.track === "expo");
  const competitionAndStudentItems = EXPO_SESSIONS.filter(
    (s) => s.track === "competitions" || s.track === "student"
  );

  return (
    <BennovateLayout
      title="Attend, Passes, Expo & Competitions — Bennovate 5.0"
      description="Delegate, VIP, Student, and Startup Expo passes, competitions, Bennett University travel logistics, and FAQs for Bennovate 5.0."
      canonicalPath="/events/Bennovate/attend"
    >
      <div ref={motionRef}>
        {/* Opening Header */}
        <section className="pt-24 sm:pt-28 pb-8 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12] border-b border-[#E2E6EE] dark:border-zinc-800">
          <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div data-bv-hero="stagger" className="lg:col-span-7 space-y-3">
              <div data-bv-hero-item="" className="bv-meta text-[13px] font-bold uppercase tracking-wider text-[#A42135]">
                Bennett University, Greater Noida — 25–27 February 2027
              </div>
              <h1 data-bv-hero="title" className="bv-display text-[#101828] dark:text-white">
                Attend &amp; Participate
              </h1>
              <p data-bv-hero-item="" className="bv-lead text-[#475467] dark:text-zinc-300 max-w-2xl">
                Passes, Startup Expo stalls, Pitch Cup competitions, and travel details in one place.
              </p>
            </div>
            <div data-bv-hero="stagger" className="lg:col-span-5 flex flex-wrap gap-2 lg:justify-end">
              {[
                { label: "Passes", href: "#passes" },
                { label: "Startup Expo", href: "#expo" },
                { label: "Competitions", href: "#competitions" },
                { label: "Plan Your Visit", href: "#plan-your-visit" },
                { label: "FAQs", href: "#faqs" },
              ].map((pill) => (
                <a
                  key={pill.href}
                  data-bv-hero-item=""
                  href={pill.href}
                  className="min-h-[40px] px-4 py-2 rounded-full border border-[#D0D5DD] dark:border-zinc-700 hover:border-[#A42135] text-[13.5px] font-semibold text-[#101828] dark:text-white inline-flex items-center transition-colors"
                >
                  {pill.label}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Compact Delegate Passes + Comparison Table */}
        <BennovateRegistrationSection
          compactHeader={true}
          showComparisonTable={true}
        />

        {/* Startup Expo (Concise, Merged from Participate) */}
        <section
          id="expo"
          className="scroll-mt-24 py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-[#F5F6F8] dark:bg-[#0E1624] border-t border-b border-[#E2E6EE] dark:border-zinc-800"
        >
          <div className="max-w-[1520px] mx-auto space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <div className="bv-meta text-[13px] font-bold uppercase tracking-wider text-[#A42135]">
                  All 3 Days — 09:30 to 18:00 IST
                </div>
                <h2 data-bv-reveal="masked-title" className="bv-h2 text-[#101828] dark:text-white">
                  Startup Expo (100 Stalls)
                </h2>
                <p className="bv-body text-[#475467] dark:text-zinc-300">
                  International (20), State (50), and General (30) pavilions plus 10 daily rotating Open Stalls and Talent Bazaar hiring desks.
                </p>
                <p className="text-[14.5px] font-semibold text-[#A42135] dark:text-[#F48B9B]">
                  Startup Registration Fee: ₹0 (A participation fee of ₹1,499 is payable only upon selection.)
                </p>

                <ul className="space-y-1.5 text-[14.5px] text-[#101828] dark:text-zinc-200 pt-1">
                  {STARTUP_EXPO_ENTITLEMENTS.map((line) => (
                    <li key={line} className="flex items-start gap-2.5">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#A42135] shrink-0" aria-hidden="true" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2 flex flex-wrap gap-4 items-center">
                  <a
                    href={REGISTRATION_FORM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[#A42135] hover:bg-[#8B1528] text-white text-[14.5px] font-semibold transition-colors"
                  >
                    Apply to Exhibit — ₹0
                  </a>
                  <Link
                    href="/events/Bennovate/programme?agenda=expo"
                    className="bennovate-link text-[15px] text-[#142A50] dark:text-white py-2"
                  >
                    View Expo Schedule
                  </Link>
                </div>
              </div>

              <div data-bv-reveal="clip-image" className="lg:col-span-6 bv-photo-frame overflow-hidden bg-zinc-900">
                <div data-bv-reveal="scrub-parallax" className="overflow-hidden">
                  <img
                    src="/assets/Bennovate/summit-archives/bennovate-startup-exhibition-demo.jpeg"
                    alt="Founders demonstrating products at Bennovate Startup Exhibition"
                    className="w-full h-[280px] sm:h-[360px] object-cover"
                    loading="lazy"
                  />
                </div>
              </div>
            </div>

            <div data-bv-reveal="stagger-group" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {expoItems.map((item) => (
                <Link
                  key={item.id}
                  data-bv-stagger-item=""
                  href={`/events/Bennovate/programme/session/${item.slug}`}
                  className="bg-white dark:bg-[#070B12] border border-[#E2E6EE] dark:border-zinc-800 hover:border-[#A42135] p-4 flex flex-col justify-between gap-2 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="bv-meta text-[11.5px] font-bold text-[#A42135]">
                      {item.timingLabel}
                    </div>
                    <h3 className="text-[16px] font-bold text-[#101828] dark:text-white leading-snug">
                      {item.title}
                    </h3>
                  </div>
                  <span className="text-[13px] font-semibold text-[#142A50] dark:text-[#6FC4E3]">
                    Details
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Competitions & Pitch Cup (Concise, Merged from Participate) */}
        <section
          id="competitions"
          className="scroll-mt-24 py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12] border-b border-[#E2E6EE] dark:border-zinc-800"
        >
          <div className="max-w-[1520px] mx-auto space-y-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="space-y-1.5">
                <h2 data-bv-reveal="masked-title" className="bv-h2 text-[#101828] dark:text-white">
                  Competitions &amp; Pitch Cup
                </h2>
                <p className="bv-body text-[#475467] dark:text-zinc-300">
                  Pitch Made in Heaven Global Final alongside five student competition tracks.
                </p>
              </div>
              <Link
                href="/events/Bennovate/programme?agenda=expo"
                className="bennovate-link text-[15px] text-[#A42135] py-1"
              >
                Open Expo &amp; Competition Agenda
              </Link>
            </div>

            <div data-bv-reveal="stagger-group" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {competitionAndStudentItems.map((item) => (
                <Link
                  key={item.id}
                  data-bv-stagger-item=""
                  href={`/events/Bennovate/programme/session/${item.slug}`}
                  className="border border-[#E2E6EE] dark:border-zinc-800 hover:border-[#142A50] dark:hover:border-[#6FC4E3] bg-[#F5F6F8]/60 dark:bg-[#0E1624] p-5 flex flex-col justify-between gap-3 transition-colors"
                >
                  <div className="space-y-1.5">
                    <div className="bv-meta text-[12px] font-bold text-[#A42135]">
                      {item.timingLabel}
                    </div>
                    <h3 className="text-[17.5px] font-bold text-[#101828] dark:text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-[14px] text-[#475467] dark:text-zinc-300 line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                  <span className="text-[13.5px] font-semibold text-[#142A50] dark:text-[#6FC4E3]">
                    View Session
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Plan Your Visit & Taj Cultural Extension */}
        <section
          id="plan-your-visit"
          className="scroll-mt-24 py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-[#F5F6F8] dark:bg-[#0E1624] border-b border-[#E2E6EE] dark:border-zinc-800"
        >
          <div className="max-w-[1520px] mx-auto space-y-8">
            <h2 data-bv-reveal="masked-title" className="bv-h2 text-[#101828] dark:text-white">
              Plan Your Visit
            </h2>

            <div data-bv-reveal="stagger-group" className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#E2E6EE] dark:border-zinc-800 pt-6">
              <div data-bv-stagger-item="" className="space-y-1.5">
                <div className="bv-meta text-[12px] font-bold text-[#A42135]">
                  Campus Venue
                </div>
                <h3 className="text-[18px] font-bold text-[#101828] dark:text-white">
                  Bennett University, Greater Noida
                </h3>
                <p className="text-[14.5px] text-[#475467] dark:text-zinc-300 leading-relaxed">
                  Plot Nos 8-11, TechZone II, Greater Noida, UP 201310. Direct expressway link to New Delhi &amp; IGI Airport (DEL).
                </p>
              </div>

              <div data-bv-stagger-item="" className="space-y-1.5">
                <div className="bv-meta text-[12px] font-bold text-[#A42135]">
                  Accommodation
                </div>
                <h3 className="text-[18px] font-bold text-[#101828] dark:text-white">
                  Optional Stay
                </h3>
                <p className="text-[14.5px] text-[#475467] dark:text-zinc-300 leading-relaxed">
                  Standard passes exclude lodging. Verified Startup Expo exhibitors may opt for shared campus stay at ₹1,000 per person/day.
                </p>
              </div>

              <div data-bv-stagger-item="" className="space-y-1.5">
                <div className="bv-meta text-[12px] font-bold text-[#A42135]">
                  Secretariat
                </div>
                <h3 className="text-[18px] font-bold text-[#101828] dark:text-white">
                  International &amp; Group Desk
                </h3>
                <p className="text-[14.5px] text-[#475467] dark:text-zinc-300 leading-relaxed">
                  <a
                    href={`mailto:${SECRETARIAT_CONTACT.emails[1]}`}
                    className="text-[#142A50] dark:text-[#6FC4E3] underline underline-offset-4"
                  >
                    {SECRETARIAT_CONTACT.emails[1]}
                  </a>
                  {" · "}
                  <span className="bv-meta">{SECRETARIAT_CONTACT.phone}</span>
                </p>
              </div>
            </div>

            <div data-bv-reveal="card-lift" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center bg-white dark:bg-[#070B12] border border-[#E2E6EE] dark:border-zinc-800">
              <div data-bv-reveal="clip-image" className="lg:col-span-5 bv-photo-frame overflow-hidden">
                <img
                  src={CULTURAL_EXTENSION.image}
                  alt={CULTURAL_EXTENSION.imageAlt}
                  className="w-full h-[220px] sm:h-[260px] object-cover"
                  loading="lazy"
                />
              </div>
              <div className="lg:col-span-7 p-6 space-y-3">
                <div className="bv-meta text-[12.5px] font-bold text-[#A42135]">
                  {CULTURAL_EXTENSION.date} — {CULTURAL_EXTENSION.location}
                </div>
                <h3 className="bv-h3 text-[#101828] dark:text-white">
                  {CULTURAL_EXTENSION.title}
                </h3>
                <p className="text-[14.5px] text-[#475467] dark:text-zinc-300">
                  {CULTURAL_EXTENSION.description} Included with VIP + Taj Mahal pass ($450 USD / ₹10,000 INR).
                </p>
                <a
                  href={INTEREST_FORM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center min-h-[42px] px-6 py-2 rounded-full bg-[#A42135] hover:bg-[#8B1528] text-white text-[14.5px] font-semibold transition-colors"
                >
                  Submit Interest Form
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section
          id="faqs"
          className="scroll-mt-24 py-12 sm:py-16 px-5 sm:px-8 lg:px-12 bg-white dark:bg-[#070B12]"
        >
          <div className="max-w-[1520px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4 space-y-2">
              <h2 data-bv-reveal="masked-title" className="bv-h2 text-[#101828] dark:text-white">FAQs</h2>
              <p className="text-[15px] text-[#475467] dark:text-zinc-300">
                Key pass boundaries, exhibition terms, and Secretariat info.
              </p>
            </div>

            <div className="lg:col-span-8 border-t border-[#E2E6EE] dark:border-zinc-800">
              {SUMMIT_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="border-b border-[#E2E6EE] dark:border-zinc-800"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                      className="w-full min-h-[54px] py-4 flex items-center justify-between gap-4 text-left"
                    >
                      <span className="text-[17px] font-bold text-[#101828] dark:text-white">
                        {faq.question}
                      </span>
                      <span className="shrink-0 w-9 h-9 rounded-full border border-[#E2E6EE] dark:border-zinc-700 flex items-center justify-center text-[#101828] dark:text-white">
                        {isOpen ? (
                          <Minus className="w-4 h-4 text-[#A42135]" />
                        ) : (
                          <Plus className="w-4 h-4" />
                        )}
                      </span>
                    </button>
                    <div
                      data-open={isOpen}
                      aria-hidden={!isOpen}
                      className="bv-collapse"
                    >
                      <div className="bv-collapse-inner">
                        <div className="pb-5 pr-8 space-y-2.5">
                          <p className="bv-body text-[#475467] dark:text-zinc-300">
                            {faq.answer}
                          </p>
                          {faq.linkHref && faq.linkLabel && (
                            <Link
                              href={faq.linkHref}
                              tabIndex={isOpen ? 0 : -1}
                              className="bennovate-link text-[15px] text-[#A42135] py-1"
                            >
                              {faq.linkLabel}
                            </Link>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </BennovateLayout>
  );
}
