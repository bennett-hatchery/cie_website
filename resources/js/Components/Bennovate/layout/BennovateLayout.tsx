import React, { useEffect, useLayoutEffect, useRef } from "react";
import { Head } from "@inertiajs/react";
import BennovateNavbar from "./BennovateNavbar";
import BennovateFooter from "./BennovateFooter";
import BennovateStickyRegisterPill from "../BennovateStickyRegisterPill";
import "../bennovate.css";

interface BennovateLayoutProps {
  title: string;
  description?: string;
  canonicalPath?: string;
  heroOverlay?: boolean;
  showStickyPill?: boolean;
  structuredData?: Record<string, unknown>;
  children: React.ReactNode;
}

export default function BennovateLayout({
  title,
  description = "Bennovate 5.0 — The Global Summit on Inclusive Entrepreneurship & Innovation. 25–27 February 2027 at Bennett University, Delhi NCR, India.",
  canonicalPath = "/events/Bennovate",
  heroOverlay = false,
  showStickyPill = true,
  structuredData,
  children,
}: BennovateLayoutProps) {
  const progressBarRef = useRef<HTMLDivElement>(null);

  // Reset scroll synchronously BEFORE child useEffect ScrollTriggers measure viewport offsets
  useLayoutEffect(() => {
    if (typeof window === "undefined") return;
    if (window.location.hash) return;
    const html = document.documentElement;
    const prev = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    html.style.scrollBehavior = prev;
  }, [canonicalPath]);

  // Subtle Awwwards 2px reading-progress hairline directly beneath fixed navbar
  useEffect(() => {
    const bar = progressBarRef.current;
    if (!bar || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [canonicalPath]);

  return (
    <div className="bennovate-shell min-h-screen flex flex-col bg-white dark:bg-[#070B12] text-[#101828] dark:text-slate-100 selection:bg-[#A42135] selection:text-white antialiased">
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        {structuredData && (
          <script type="application/ld+json">
            {JSON.stringify(structuredData)}
          </script>
        )}
      </Head>

      <a
        href="#bennovate-main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#091426] focus:text-white focus:text-[14px] focus:font-semibold"
      >
        Skip to main content
      </a>

      <BennovateNavbar heroOverlay={heroOverlay} />

      {/* Ultra-fine reading progress indicator pinned beneath navbar */}
      <div
        aria-hidden="true"
        className="fixed top-16 sm:top-[72px] left-0 right-0 h-[2px] z-[49] pointer-events-none bg-transparent"
      >
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left will-change-transform"
          style={{
            transform: "scaleX(0)",
            background: "linear-gradient(90deg, #A42135 0%, #D92641 45%, #6FC4E3 100%)",
          }}
        />
      </div>

      <main id="bennovate-main-content" className="flex-1 w-full">
        {children}
      </main>

      <BennovateFooter />

      {showStickyPill && <BennovateStickyRegisterPill waitForHero={heroOverlay} />}
    </div>
  );
}
