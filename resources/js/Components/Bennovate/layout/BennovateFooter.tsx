import React, { useEffect, useRef, useState } from "react";
import { Link } from "@inertiajs/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SECRETARIAT_CONTACT } from "@/data/bennovate/leadership";

gsap.registerPlugin(ScrollTrigger);

const FOOTER_WORDMARK = "BENNOVATE 5.0";
const MICROSITE_PALETTE = [
  "#FB7185", // Light crimson rose (tint of #A42135)
  "#7DD3FC", // Light cerulean sky (tint of #6FC4E3)
  "#5EEAD4", // Light expo teal (tint of #0D6466)
  "#FDE68A", // Heritage gold (bright #FCE09B)
  "#93C5FD", // Light institutional blue (tint of #142A50)
  "#FDA4AF", // Summit blush rose
  "#38BDF8", // Cerulean accent (#0B93C4 family)
  "#F8FAFC", // Ice white
];

export default function BennovateFooter() {
  const wordmarkRef = useRef<HTMLDivElement>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [colorIndices, setColorIndices] = useState<number[]>(() =>
    FOOTER_WORDMARK.split("").map((_, i) => i % MICROSITE_PALETTE.length)
  );

  useEffect(() => {
    const container = wordmarkRef.current;
    if (!container || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const glyphs = letterRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (!glyphs.length) return;

    const ctx = gsap.context(() => {
      gsap.from(glyphs, {
        y: 56,
        scale: 0.78,
        rotation: (i: number) => (i % 2 === 0 ? -8 : 8),
        duration: 0.72,
        stagger: 0.042,
        ease: "back.out(2.1)",
        clearProps: "transform",
        scrollTrigger: {
          trigger: container,
          start: "top bottom",
          once: true,
          fastScrollEnd: true,
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const triggerLetterFidget = (index: number) => {
    setColorIndices((prev) => {
      const next = [...prev];
      next[index] = (next[index] + 1) % MICROSITE_PALETTE.length;
      return next;
    });

    const el = letterRefs.current[index];
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tilt = (index % 2 === 0 ? 1 : -1) * (7 + (index % 4) * 2);
    gsap.killTweensOf(el);
    gsap
      .timeline()
      .to(el, {
        y: -20,
        rotation: tilt,
        scale: 1.13,
        duration: 0.16,
        ease: "power2.out",
      })
      .to(el, {
        y: 0,
        rotation: 0,
        scale: 1,
        duration: 0.52,
        ease: "elastic.out(1.25, 0.38)",
        clearProps: "transform",
      });
  };
  return (
    <footer className="bg-[#091426] text-white border-t border-white/10 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-16 sm:pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-white/15">
          {/* Summit Identity */}
          <div className="md:col-span-5 space-y-5">
            <div>
              <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#6FC4E3]">
                Global Summit on Inclusive Entrepreneurship &amp; Innovation
              </p>
              <h2 className="text-[28px] sm:text-[34px] font-extrabold tracking-[-0.025em] mt-2 leading-tight">
                Bennovate 5.0
              </h2>
            </div>

            <p className="text-[16px] text-slate-300 leading-relaxed max-w-md font-light">
              25–27 February 2027 (with Pre-Summit Gala on 24 February). Hosted at Bennett University, Delhi NCR by India's First School of Inclusive Entrepreneurship and The Times Group.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <Link
                href="/events/Bennovate/attend"
                className="inline-flex items-center justify-center min-h-[44px] px-6 py-2.5 rounded-full bg-[#A42135] hover:bg-[#8B1528] text-white text-[14px] font-semibold transition-colors"
              >
                Passes &amp; Registration
              </Link>
              <Link
                href="/"
                className="inline-flex items-center min-h-[44px] px-4 py-2 text-[14px] font-semibold text-slate-200 hover:text-white underline underline-offset-4"
              >
                Return to CIE Website
              </Link>
            </div>
          </div>

          {/* Practical Summit Navigation */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Summit
            </h3>
            <ul className="space-y-2.5 text-[15px] text-slate-200">
              <li>
                <Link href="/events/Bennovate/about" className="hover:text-[#6FC4E3] transition-colors">
                  Vision &amp; Thesis
                </Link>
              </li>
              <li>
                <Link href="/events/Bennovate/programme" className="hover:text-[#6FC4E3] transition-colors">
                  Agenda
                </Link>
              </li>
              <li>
                <Link href="/events/Bennovate/leadership" className="hover:text-[#6FC4E3] transition-colors">
                  People &amp; Leadership
                </Link>
              </li>
              <li>
                <Link href="/events/Bennovate/partners" className="hover:text-[#6FC4E3] transition-colors">
                  Partners &amp; Partnerships
                </Link>
              </li>
              <li>
                <Link href="/events/Bennovate/legacy" className="hover:text-[#6FC4E3] transition-colors">
                  Past Editions
                </Link>
              </li>
            </ul>
          </div>

          {/* Attendance & Participation */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Attend
            </h3>
            <ul className="space-y-2.5 text-[15px] text-slate-200">
              <li>
                <Link href="/events/Bennovate/attend#passes" className="hover:text-[#6FC4E3] transition-colors">
                  Passes &amp; Fees
                </Link>
              </li>
              <li>
                <Link href="/events/Bennovate/attend#expo" className="hover:text-[#6FC4E3] transition-colors">
                  Startup Expo
                </Link>
              </li>
              <li>
                <Link href="/events/Bennovate/attend#competitions" className="hover:text-[#6FC4E3] transition-colors">
                  Competitions
                </Link>
              </li>
              <li>
                <Link href="/events/Bennovate/attend#plan-your-visit" className="hover:text-[#6FC4E3] transition-colors">
                  Plan Your Visit
                </Link>
              </li>
              <li>
                <Link href="/events/Bennovate/attend#faqs" className="hover:text-[#6FC4E3] transition-colors">
                  FAQs
                </Link>
              </li>
            </ul>
          </div>

          {/* Official Secretariat Contact */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="text-[13px] font-semibold uppercase tracking-[0.14em] text-slate-400">
              Official Secretariat
            </h3>
            <div className="space-y-2 text-[15px] text-slate-200 leading-relaxed">
              <p className="font-bold text-white">{SECRETARIAT_CONTACT.name}</p>
              <div className="space-y-0.5 text-[13.5px] text-slate-300 leading-snug">
                {SECRETARIAT_CONTACT.titles.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
              <div className="pt-1 space-y-1 text-[14px]">
                {SECRETARIAT_CONTACT.emails.map((email) => (
                  <a
                    key={email}
                    href={`mailto:${email}`}
                    className="block text-[#6FC4E3] hover:underline"
                  >
                    {email}
                  </a>
                ))}
                <a
                  href={`tel:${SECRETARIAT_CONTACT.phone.replace(/\s+/g, "")}`}
                  className="block text-slate-200 hover:text-white pt-0.5"
                >
                  {SECRETARIAT_CONTACT.phone}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Institutional Metadata & Policies */}
        <div className="py-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-[13px] text-slate-400">
          <p>{SECRETARIAT_CONTACT.address}</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span>{SECRETARIAT_CONTACT.accreditation}</span>
            <Link href="/events/Bennovate/attend#faqs" className="hover:text-white transition-colors">
              Accessibility &amp; Visitor Info
            </Link>
            <a
              href="https://www.bennett.edu.in/privacy-policy/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="https://www.bennett.edu.in/terms-and-conditions/"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              Terms
            </a>
          </div>
        </div>

        {/* Interactive BENNOVATE 5.0 Signature Wordmark */}
        <div
          ref={wordmarkRef}
          className="pt-10 pb-2 select-none overflow-x-clip"
          aria-label="Bennovate 5.0 interactive signature wordmark"
        >
          <div className="text-[clamp(2.95rem,13.2vw,12.2rem)] font-black tracking-[-0.045em] leading-[0.88] whitespace-nowrap text-center">
            {FOOTER_WORDMARK.split("").map((char, index) => {
              if (char === " ") {
                return (
                  <span key={`space-${index}`} className="inline-block w-[0.26em]" aria-hidden="true">
                    {" "}
                  </span>
                );
              }
              const color = MICROSITE_PALETTE[colorIndices[index] ?? 0];
              return (
                <span
                  key={`glyph-${index}`}
                  ref={(node) => {
                    letterRefs.current[index] = node;
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Change colour of ${char}`}
                  onMouseEnter={() => triggerLetterFidget(index)}
                  onClick={() => triggerLetterFidget(index)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      triggerLetterFidget(index);
                    }
                  }}
                  style={{ color }}
                  className="inline-block cursor-pointer transition-colors duration-200 will-change-transform focus:outline-none focus-visible:underline"
                >
                  {char}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
