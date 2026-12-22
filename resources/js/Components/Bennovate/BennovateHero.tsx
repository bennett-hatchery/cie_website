import React, {
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowRight, ExternalLink } from "lucide-react";
import "./BennovateHero.css";
import BennovateChromeWordmark from "./BennovateChromeWordmark";
import BennovateWavyRibbon from "./BennovateWavyRibbon";
import RotatingEarth from "@/Components/ui/wireframe-dotted-globe";
import {
  computeGlobePixelRadius,
  useHeroDeviceProfile,
} from "./useHeroDeviceProfile";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const INTEREST_FORM_URL = "https://forms.gle/ZwP39AtSmDmFJE319";

interface StagePositions {
  globeRadiusPx: number;
  globeCenterInStagePx: number;
  wordmarkCenterInStagePx: number;
  summitArcTopInStagePx: number;
  summitTopInStagePx: number;
  stageMinHeightPx: number;
  backlightTopInHeroPx: number;
}

export default function BennovateHero() {
  const heroRef = useRef<HTMLElement>(null);
  const middleStageRef = useRef<HTMLDivElement>(null);
  const atmosphereRef = useRef<HTMLDivElement>(null);
  const wordmarkWrapRef = useRef<HTMLDivElement>(null);
  const globeWrapRef = useRef<HTMLDivElement>(null);
  const summitArcRef = useRef<HTMLDivElement>(null);
  const summitTextRef = useRef<SVGTextElement>(null);
  const summitTitleWrapRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLDivElement>(null);
  const creedRef = useRef<HTMLDivElement>(null);
  const ribbonWrapRef = useRef<HTMLDivElement>(null);
  const brandRightRef = useRef<HTMLDivElement>(null);
  const actionsRef = useRef<HTMLDivElement>(null);

  const [oGlobePos, setOGlobePos] = useState({
    x: 472,
    y: 44,
    r: 19,
    rot: -4,
  });

  const uid = useId().replace(/:/g, "");
  const summitCurveId = `bv-summit-arc-${uid}`;
  const summitSilverId = `bv-summit-silver-${uid}`;
  const deviceProfile = useHeroDeviceProfile();
  const [navbarHeight, setNavbarHeight] = useState<number>(96);
  const [isInViewport, setIsInViewport] = useState<boolean>(true);
  const [isTabActive, setIsTabActive] = useState<boolean>(true);
  const [stagePos, setStagePos] = useState<StagePositions>({
    globeRadiusPx: 205,
    globeCenterInStagePx: 285,
    wordmarkCenterInStagePx: 145,
    summitArcTopInStagePx: 36,
    summitTopInStagePx: 314,
    stageMinHeightPx: 340,
    backlightTopInHeroPx: 480,
  });

  const scrollStateRef = useRef({
    progress: 0,
    introScale: deviceProfile.prefersReducedMotion ? 1 : 0.8,
    introOpacity: deviceProfile.prefersReducedMotion ? 1 : 0,
  });
  const stageLayoutRef = useRef({
    centerYOffsetRatio: -0.05,
    stageMaxHeightRatio: 0.48,
  });

  // 1. Dynamically measure fixed Navbar height so top-corner logos clear it cleanly
  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    const findNavbarElement = () => {
      const nav = document.querySelector("nav");
      return (nav?.closest(".fixed") as HTMLElement | null) ?? null;
    };

    const measureNavbar = () => {
      const fixedWrapper = findNavbarElement();
      if (!fixedWrapper) {
        setNavbarHeight(0);
        return;
      }
      const rect = fixedWrapper.getBoundingClientRect();
      if (rect.height > 0) {
        setNavbarHeight(Math.round(rect.height));
      }
    };

    measureNavbar();

    const fixedWrapper = findNavbarElement();
    const ro =
      typeof ResizeObserver !== "undefined" && fixedWrapper
        ? new ResizeObserver(measureNavbar)
        : null;
    if (fixedWrapper && ro) ro.observe(fixedWrapper);
    window.addEventListener("resize", measureNavbar, { passive: true });

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measureNavbar);
    };
  }, []);

  // 2. Keep THE GLOBAL SUMMIT + BENNOVATE 5.0 cleanly above the expanded solid globe crown
  useLayoutEffect(() => {
    if (typeof window === "undefined") return;

    const syncStageGeometry = () => {
      const heroEl = heroRef.current;
      const stageEl = middleStageRef.current;
      if (!heroEl || !stageEl) return;

      const heroRect = heroEl.getBoundingClientRect();
      const stageRect = stageEl.getBoundingClientRect();
      if (heroRect.height <= 0 || heroRect.width <= 0) return;

      const isDesktopPC = heroRect.width >= 1024;
      const stageHeightRatio = stageRect.height / Math.max(1, heroRect.height);
      const rPx = Math.min(
        720,
        Math.round(
          computeGlobePixelRadius(heroRect.width, heroRect.height, stageHeightRatio)
        )
      );

      const wordmarkRectH =
        wordmarkWrapRef.current?.getBoundingClientRect().height || 0;
      const stageH = stageRect.height || Math.max(240, heroRect.height * 0.78);
      const wordmarkH =
        wordmarkRectH > 0
          ? Math.round(wordmarkRectH * 0.7)
          : Math.round(stageH * 0.14);
      const arcH =
        summitArcRef.current?.getBoundingClientRect().height ||
        Math.round(stageH * 0.08);
      const summitH =
        summitTitleWrapRef.current?.getBoundingClientRect().height ||
        Math.round(stageH * 0.44);

      // Position arc + BENNOVATE 5.0 completely above the globe crown so zero letters are hidden
      const arcGap = isDesktopPC ? 4 : 3;
      const wordmarkClearanceBelow = isDesktopPC ? 16 : 18;
      const desiredArcTop = Math.round(stageH * (isDesktopPC ? 0.015 : 0.05));
      const maxArcTop = Math.round(
        stageH - (arcH + arcGap + wordmarkH + wordmarkClearanceBelow + summitH + 14)
      );
      const summitArcTopInStagePx = Math.max(2, Math.min(desiredArcTop, maxArcTop));

      const wordmarkCenterInStagePx = Math.round(
        summitArcTopInStagePx + arcH + arcGap + wordmarkH * 0.5
      );
      const wordmarkBottomPx = Math.round(wordmarkCenterInStagePx + wordmarkH * 0.5);
      const globeCrownInStagePx = Math.round(
        wordmarkBottomPx + wordmarkClearanceBelow
      );
      const globeCenterInStagePx = Math.round(globeCrownInStagePx + rPx);

      const remainingBelowCrown = Math.max(0, stageH - globeCrownInStagePx);
      const idealSummitTop = Math.round(
        globeCrownInStagePx +
          Math.max(
            isDesktopPC ? 24 : 20,
            (remainingBelowCrown - summitH) * 0.34
          )
      );
      const summitTopInStagePx = Math.max(
        Math.round(wordmarkBottomPx + 14),
        Math.min(Math.round(stageH - summitH - 12), idealSummitTop)
      );

      const stageTopRelHero = stageRect.top - heroRect.top;
      const globeCenterY = stageRect.top + globeCenterInStagePx;
      const heroCenterY = heroRect.top + heroRect.height / 2;

      stageLayoutRef.current = {
        centerYOffsetRatio: (heroCenterY - globeCenterY) / heroRect.height,
        stageMaxHeightRatio: stageHeightRatio,
      };

      const minStageH = Math.max(
        260,
        Math.ceil(arcH + arcGap + wordmarkH + wordmarkClearanceBelow + summitH + 24)
      );

      setStagePos({
        globeRadiusPx: rPx,
        globeCenterInStagePx,
        wordmarkCenterInStagePx,
        summitArcTopInStagePx,
        summitTopInStagePx,
        stageMinHeightPx: minStageH,
        backlightTopInHeroPx: Math.round(stageTopRelHero + globeCenterInStagePx),
      });
    };

    syncStageGeometry();
    const syncOGlobe = () => {
      const textEl = summitTextRef.current;
      if (!textEl) return;
      try {
        const ext = textEl.getExtentOfChar(6); // 'O' in "THE GLOBAL SUMMIT"
        const rot = textEl.getRotationOfChar(6);
        if (ext && ext.width > 0 && ext.height > 0) {
          setOGlobePos({
            x: ext.x + ext.width / 2,
            y: ext.y + ext.height / 2,
            r: Math.max(15, Math.min(24, Math.min(ext.width, ext.height) * 0.44)),
            rot,
          });
        }
      } catch {
        // Fallback coordinates remain active if glyph metrics aren't ready
      }
    };
    syncOGlobe();

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        syncStageGeometry();
        syncOGlobe();
      });
    }

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(syncStageGeometry)
        : null;
    if (ro && heroRef.current) ro.observe(heroRef.current);
    if (ro && middleStageRef.current) ro.observe(middleStageRef.current);
    window.addEventListener("resize", syncStageGeometry, { passive: true });

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", syncStageGeometry);
    };
  }, [navbarHeight, deviceProfile.viewportWidth, deviceProfile.viewportHeight]);

  // 3. Pause WebGL and CSS animations when hero leaves viewport or tab is hidden
  useEffect(() => {
    const heroEl = heroRef.current;
    if (!heroEl || typeof IntersectionObserver === "undefined") return;

    const io = new IntersectionObserver(
      (entries) => {
        setIsInViewport(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.02 }
    );
    io.observe(heroEl);

    const onVisibilityChange = () => {
      setIsTabActive(document.visibilityState === "visible");
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, []);

  // 4. Six-phase introductory sequence + continuous non-hijacking scroll transition
  useGSAP(
    () => {
      const heroEl = heroRef.current;
      if (!heroEl) return;

      if (deviceProfile.prefersReducedMotion) {
        scrollStateRef.current.introScale = 1;
        scrollStateRef.current.introOpacity = 1;
        scrollStateRef.current.progress = 0;
        gsap.set(
          [
            atmosphereRef.current,
            globeWrapRef.current,
            wordmarkWrapRef.current,
            summitArcRef.current,
            summitTitleWrapRef.current,
            subtitleRef.current,
            creedRef.current,
            ribbonWrapRef.current,
            brandRightRef.current,
            actionsRef.current,
            ...(actionsRef.current ? Array.from(actionsRef.current.children) : []),
          ],
          { clearProps: "all", opacity: 1 }
        );
        return;
      }

      scrollStateRef.current.introScale = 1;
      scrollStateRef.current.introOpacity = 1;

      const ctaItems = actionsRef.current
        ? Array.from(actionsRef.current.children)
        : [];

      gsap.set(atmosphereRef.current, { opacity: 0, scale: 1.05 });
      gsap.set(globeWrapRef.current, { opacity: 0, y: 34, scale: 0.91 });
      gsap.set(wordmarkWrapRef.current, { opacity: 0, y: 26, scale: 0.95 });
      gsap.set(summitArcRef.current, { opacity: 0, y: -14, scale: 0.96 });
      gsap.set(subtitleRef.current, { opacity: 0, y: 16 });
      gsap.set(creedRef.current, { opacity: 0, y: 14 });
      gsap.set(ribbonWrapRef.current, { opacity: 0, y: 18, scale: 0.985 });
      gsap.set(brandRightRef.current, { opacity: 0, y: 14 });
      if (ctaItems.length) {
        gsap.set(ctaItems, { opacity: 0, y: 16, scale: 0.95 });
      }

      const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // 1. Ambient atmosphere bloom
      introTl.to(
        atmosphereRef.current,
        { opacity: 1, scale: 1, duration: 0.65, ease: "power2.out" },
        0
      );

      // 2. Wireframe Earth orbital rise
      introTl.to(
        globeWrapRef.current,
        { opacity: 1, y: 0, scale: 1, duration: 0.78, ease: "power4.out" },
        0.24
      );

      // 3. 3D Chrome BENNOVATE 5.0 emergence
      introTl.to(
        wordmarkWrapRef.current,
        { opacity: 1, y: 0, scale: 1, duration: 0.75, ease: "power4.out" },
        0.58
      );

      // 4. Curved silver THE GLOBAL SUMMIT arc
      introTl.to(
        summitArcRef.current,
        { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: "power3.out" },
        0.94
      );

      // 5. Subtitle ("On Inclusive Entrepreneurship & Innovation")
      introTl.to(
        subtitleRef.current,
        { opacity: 1, y: 0, duration: 0.58, ease: "power3.out" },
        1.26
      );

      // 6. Creed ("EVERY HUMAN. EVERY DISCIPLINE. EVERY POSSIBILITY.")
      introTl.to(
        creedRef.current,
        { opacity: 1, y: 0, duration: 0.54, ease: "power3.out" },
        1.54
      );

      // 7. Wavy photo ribbon
      introTl.to(
        ribbonWrapRef.current,
        { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: "expo.out" },
        1.80
      );

      // 8. CTA buttons one by one
      if (ctaItems.length) {
        introTl.to(
          ctaItems,
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.55,
            stagger: 0.14,
            ease: "power3.out",
          },
          2.12
        );
      }

      // 9. Centered Global Partners beneath CTAs
      introTl.to(
        brandRightRef.current,
        { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
        2.44
      );

      ScrollTrigger.create({
        trigger: heroEl,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          scrollStateRef.current.progress = p;
          if (wordmarkWrapRef.current) {
            gsap.set(wordmarkWrapRef.current, {
              y: -48 * p,
              scale: 1 - 0.045 * p,
              opacity: Math.max(0.22, 1 - p * 0.78),
            });
          }
          if (atmosphereRef.current) {
            gsap.set(atmosphereRef.current, {
              opacity: Math.max(0.25, 1 - p * 0.75),
            });
          }
          if (summitTitleWrapRef.current) {
            gsap.set(summitTitleWrapRef.current, {
              y: -20 * p,
              opacity: Math.max(0.15, 1 - p * 0.9),
            });
          }
        },
      });
    },
    { scope: heroRef, dependencies: [deviceProfile.prefersReducedMotion] }
  );

  const isCompactMobile = deviceProfile.viewportWidth < 480;
  const isShortViewport = deviceProfile.viewportHeight <= 600;
  const isCanvasActive = isInViewport && isTabActive;
  const dynamicTopPadding = Math.max(
    navbarHeight + (isCompactMobile || isShortViewport ? 4 : 12),
    12
  );

  const primaryBtnClasses =
    "min-h-[40px] sm:min-h-[clamp(42px,5.6dvh,56px)] px-5 sm:px-[clamp(22px,2.4vw,42px)] py-2 sm:py-[clamp(8px,1.2dvh,14px)] rounded-full text-xs sm:text-[clamp(13px,1.75dvh,17px)] font-semibold tracking-wide bg-[#A61C31] hover:bg-[#BE2038] text-white border border-white/15 shadow-[0_10px_32px_rgba(166,28,49,0.42)] hover:shadow-[0_12px_36px_rgba(190,32,56,0.55)] transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#02050B] whitespace-nowrap";

  const secondaryBtnClasses =
    "min-h-[40px] sm:min-h-[clamp(42px,5.6dvh,56px)] px-5 sm:px-[clamp(22px,2.4vw,42px)] py-2 sm:py-[clamp(8px,1.2dvh,14px)] rounded-full text-xs sm:text-[clamp(13px,1.75dvh,17px)] font-medium tracking-wide bg-white/[0.06] hover:bg-white/[0.14] text-white border border-white/25 hover:border-white/45 shadow-[0_8px_24px_rgba(0,0,0,0.35)] transition-all duration-300 flex items-center justify-center gap-2 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#02050B] whitespace-nowrap";

  return (
    <section
      ref={heroRef}
      aria-label="BENNOVATE 5.0 — The Global Summit on Inclusive Entrepreneurship and Innovation"
      className={`bennovate-hero relative w-full min-h-[100dvh] [@media(min-height:520px)]:h-[100dvh] flex flex-col justify-between overflow-x-clip overflow-y-hidden text-white select-none ${
        !isInViewport ? "bennovate-anim-paused" : ""
      }`}
      style={
        {
          paddingTop: `calc(${dynamicTopPadding}px + env(safe-area-inset-top, 0px))`,
          paddingBottom: `env(safe-area-inset-bottom, 0px)`,
          "--bv-globe-r": `${stagePos.globeRadiusPx}px`,
        } as React.CSSProperties
      }
    >
      <h1 className="sr-only">
        BENNOVATE 5.0 — THE GLOBAL SUMMIT on Inclusive Entrepreneurship &amp;
        Innovation. Every Human. Every Discipline. Every Possibility.
      </h1>

      {/* ================================================================ */}
      {/* LAYER 1: DARK ATMOSPHERIC BACKGROUND IMAGE & VIGNETTE            */}
      {/* ================================================================ */}
      <div
        ref={atmosphereRef}
        className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-[#010308]"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 64% 58% at 78% 24%, rgba(16, 62, 130, 0.28) 0%, transparent 70%), radial-gradient(ellipse 56% 52% at 14% 76%, rgba(142, 18, 44, 0.22) 0%, transparent 68%), linear-gradient(180deg, #02050D 0%, #030917 56%, #010307 100%)",
          }}
        />

        <img
          src="/assets/Bennovate/hero-bg.webp"
          alt=""
          draggable={false}
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-95"
        />

        {/* Soft atmospheric backlight aligned directly behind the semi-circle globe */}
        <div
          className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{
            top: `${stagePos.backlightTopInHeroPx}px`,
            width: "clamp(300px, 76dvh, 880px)",
            height: "clamp(300px, 76dvh, 880px)",
            background:
              "radial-gradient(circle, rgba(28, 102, 198, 0.14) 0%, rgba(12, 46, 102, 0.06) 44%, transparent 72%)",
          }}
        />

        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 90% 85% at 50% 48%, transparent 56%, rgba(1, 3, 8, 0.55) 100%)",
          }}
        />
      </div>

      {/* ================================================================ */}
      {/* CENTRAL STAGE: GLOBE (z-20) -> ARC + WORDMARK + CONTENT (z-30)   */}
      {/* ================================================================ */}
      <div
        ref={middleStageRef}
        className="relative flex-1 min-h-0 w-full mt-0.5 sm:mt-1"
        style={
          isShortViewport
            ? { minHeight: `${stagePos.stageMinHeightPx}px` }
            : undefined
        }
      >
        {/* LAYER 2 (z-[35]): UNOBSTRUCTED BENNOVATE 5.0 ABOVE THE GLOBE */}
        <div
          className="absolute inset-x-0 z-[35] flex items-center justify-center pointer-events-none"
          style={{
            top: `${stagePos.wordmarkCenterInStagePx}px`,
            transform: "translateY(-50%)",
          }}
        >
          <div
            ref={wordmarkWrapRef}
            data-bennovate-wordmark=""
            className="w-[min(94vw,158dvh)] sm:w-[min(94vw,182dvh,1460px)] aspect-[8.6/1] sm:aspect-[9.2/1] flex items-center justify-center"
          >
            <BennovateChromeWordmark
              text="BENNOVATE 5.0"
              stacked={false}
              paused={!isCanvasActive || deviceProfile.prefersReducedMotion}
              prefersReducedMotion={deviceProfile.prefersReducedMotion}
              lightweight={deviceProfile.isTouchDevice || deviceProfile.tier !== "high"}
              maxTexels={
                deviceProfile.tier === "low"
                  ? 1100
                  : deviceProfile.isTouchDevice
                    ? 1400
                    : 2200
              }
              dprCap={
                deviceProfile.tier === "low"
                  ? 1
                  : deviceProfile.isTouchDevice
                    ? 1.2
                    : 1.75
              }
              className="w-full h-full"
            />
          </div>
        </div>

        {/* LAYER 3 (z-20): EXPANDED SOLID-COLOR ROTATING GLOBE HORIZON */}
        <div
          ref={globeWrapRef}
          data-bennovate-globe=""
          className="absolute left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{
            top: `${stagePos.globeCenterInStagePx}px`,
          }}
          aria-hidden="true"
        >
          <RotatingEarth
            radiusPx={stagePos.globeRadiusPx}
            interactive={false}
            paused={!isCanvasActive || deviceProfile.prefersReducedMotion}
            rotationSpeed={0.18}
            maxFps={
              deviceProfile.tier === "low"
                ? 24
                : deviceProfile.isTouchDevice
                  ? 30
                  : 60
            }
            dprCap={
              deviceProfile.tier === "low"
                ? 1
                : deviceProfile.isTouchDevice
                  ? 1.2
                  : 1.75
            }
          />
        </div>

        {/* LAYER 4A (z-30): CURVED BOLD SILVER "THE GLOBAL SUMMIT" ABOVE BENNOVATE 5.0 */}
        <div
          className="absolute inset-x-0 z-30 flex justify-center pointer-events-none"
          style={{
            top: `${stagePos.summitArcTopInStagePx}px`,
          }}
        >
          <div
            ref={summitArcRef}
            className="w-full max-w-[min(92vw,96dvh,760px)] px-2 sm:px-6"
          >
            <h2 className="sr-only">THE GLOBAL SUMMIT</h2>
            <svg
              viewBox="0 0 1200 112"
              className="w-full h-auto overflow-visible sm:drop-shadow-[0_4px_22px_rgba(0,0,0,0.92)]"
              aria-hidden="true"
            >
              <defs>
                <path
                  id={summitCurveId}
                  d="M 10,90 Q 600,14 1190,90"
                  fill="none"
                />
                <linearGradient
                  id={summitSilverId}
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="38%" stopColor="#E4ECF6" />
                  <stop offset="70%" stopColor="#A6B4C8" />
                  <stop offset="100%" stopColor="#DCE6F4" />
                </linearGradient>
              </defs>
              <text
                ref={summitTextRef}
                textAnchor="middle"
                fill={`url(#${summitSilverId})`}
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="0.7"
                className="font-extrabold uppercase"
                style={{
                  fontFamily: "'Syne', 'Barlow Condensed', sans-serif",
                  fontWeight: 800,
                  fontSize: "50px",
                  letterSpacing: "0.05em",
                }}
              >
                <textPath href={`#${summitCurveId}`} startOffset="50%">
                  {"THE GL"}
                  <tspan opacity="0">O</tspan>
                  {"BAL SUMMIT"}
                </textPath>
              </text>

              {/* Sculpted thick-rim metallic Globe SVG replacing the "O" in GLOBAL */}
              <g
                transform={`translate(${oGlobePos.x.toFixed(1)}, ${oGlobePos.y.toFixed(1)}) rotate(${(oGlobePos.rot + 14).toFixed(2)})`}
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                {/* Deep dark sphere core for depth inside the heavy metallic ring */}
                <circle
                  cx="0"
                  cy="0"
                  r={oGlobePos.r * 0.9}
                  fill="rgba(4, 10, 24, 0.88)"
                />
                {/* Sculpted latitude & meridian arcs */}
                <ellipse
                  cx="0"
                  cy="0"
                  rx={oGlobePos.r * 0.44}
                  ry={oGlobePos.r * 0.88}
                  stroke={`url(#${summitSilverId})`}
                  strokeWidth="2.4"
                  opacity="0.9"
                />
                <path
                  d={`M ${-oGlobePos.r * 0.86},0 Q 0,${oGlobePos.r * 0.28} ${oGlobePos.r * 0.86},0`}
                  stroke={`url(#${summitSilverId})`}
                  strokeWidth="2.4"
                  opacity="0.92"
                />
                <path
                  d={`M ${-oGlobePos.r * 0.72},${-oGlobePos.r * 0.44} Q 0,${-oGlobePos.r * 0.22} ${oGlobePos.r * 0.72},${-oGlobePos.r * 0.44}`}
                  stroke={`url(#${summitSilverId})`}
                  strokeWidth="1.8"
                  opacity="0.72"
                />
                <path
                  d={`M ${-oGlobePos.r * 0.72},${oGlobePos.r * 0.44} Q 0,${oGlobePos.r * 0.62} ${oGlobePos.r * 0.72},${oGlobePos.r * 0.44}`}
                  stroke={`url(#${summitSilverId})`}
                  strokeWidth="1.8"
                  opacity="0.72"
                />
                {/* Heavy metallic O-ring matching Syne 800 stroke weight */}
                <circle
                  cx="0"
                  cy="0"
                  r={oGlobePos.r * 0.9}
                  stroke={`url(#${summitSilverId})`}
                  strokeWidth="6.2"
                />
                {/* Crisp top-left specular rim highlight */}
                <path
                  d={`M ${-oGlobePos.r * 0.68},${-oGlobePos.r * 0.58} A ${oGlobePos.r * 0.9} ${oGlobePos.r * 0.9} 0 0 1 ${oGlobePos.r * 0.56},${-oGlobePos.r * 0.7}`}
                  stroke="rgba(255,255,255,0.92)"
                  strokeWidth="2.0"
                />
              </g>
            </svg>
          </div>
        </div>

        {/* LAYER 4B (z-30): SUBTITLE, CREED, WAVY RIBBON & CENTERED CTAs OVER THE GLOBE */}
        <div
          className="absolute inset-x-0 z-30 flex flex-col items-center pointer-events-none"
          style={{
            top: `${stagePos.summitTopInStagePx}px`,
          }}
        >
          <div
            ref={summitTitleWrapRef}
            className="bennovate-text-fade w-full max-w-[min(98vw,1120px)] flex flex-col items-center text-center px-3 sm:px-10 py-[clamp(4px,1.2dvh,16px)]"
          >
            <div
              ref={subtitleRef}
              className="flex items-center justify-center gap-2.5 sm:gap-5 w-full max-w-[min(96vw,960px)]"
            >
              <span
                className="hidden min-[380px]:block h-px flex-1 max-w-[90px] bg-gradient-to-r from-transparent to-white/40"
                aria-hidden="true"
              />
              <p className="text-[clamp(0.76rem,min(3.2vw,2.1dvh),1.38rem)] font-sans font-normal tracking-wide text-zinc-200/95 leading-snug drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] whitespace-nowrap">
                On{" "}
                <span className="relative inline-block font-bold px-1.5 mx-0.5">
                  <span className="relative z-10 bg-gradient-to-r from-white via-[#FFE4E8] to-[#FF6E84] bg-clip-text text-transparent drop-shadow-[0_0_16px_rgba(217,38,65,0.45)]">
                    Inclusive
                  </span>
                  <span
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#D92641] via-[#FF5E78] to-[#3B9AE8]"
                    aria-hidden="true"
                  />
                </span>{" "}
                <span className="font-semibold text-white">
                  Entrepreneurship &amp; Innovation
                </span>
              </p>
              <span
                className="hidden min-[380px]:block h-px flex-1 max-w-[90px] bg-gradient-to-l from-transparent to-white/40"
                aria-hidden="true"
              />
            </div>

            <div
              ref={creedRef}
              className="mt-[clamp(2px,0.7dvh,10px)] inline-flex items-center justify-center gap-2 sm:gap-3.5 max-w-[98vw] px-2"
            >
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#D92641] shrink-0"
                aria-hidden="true"
              />
              <p className="text-[clamp(8.5px,min(2.3vw,1.45dvh),15px)] font-sans font-semibold tracking-[0.07em] min-[375px]:tracking-[0.1em] sm:tracking-[0.26em] uppercase text-zinc-100 text-center leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)] whitespace-nowrap">
                EVERY HUMAN. EVERY DISCIPLINE. EVERY POSSIBILITY.
              </p>
              <span
                className="w-1.5 h-1.5 rounded-full bg-[#3B9AE8] shrink-0"
                aria-hidden="true"
              />
            </div>

            {/* Wavy Infinite Image Flow in front of the globe, between text and buttons */}
            <div
              ref={ribbonWrapRef}
              className="w-screen my-[clamp(4px,1.3dvh,14px)] pointer-events-none"
            >
              <BennovateWavyRibbon
                paused={!isCanvasActive}
                prefersReducedMotion={deviceProfile.prefersReducedMotion}
              />
            </div>

            {/* Unified Centered Action Buttons */}
            <div
              ref={actionsRef}
              className="mt-1 sm:mt-2 lg:mt-3 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-2 sm:gap-5 w-full max-w-[300px] sm:max-w-none sm:w-auto mx-auto pointer-events-auto"
            >
              <a
                href={INTEREST_FORM_URL}
                target="_blank"
                rel="noreferrer"
                className={primaryBtnClasses}
              >
                <span>Express Your Interest</span>
                <ExternalLink size={17} className="shrink-0" aria-hidden="true" />
              </a>

              <a
                href="/events/Bennovate/about"
                className={secondaryBtnClasses}
              >
                <span>Explore Summit Vision</span>
                <ArrowRight size={17} className="shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Enlarged Global Partners centered directly under the CTAs */}
            <div
              ref={brandRightRef}
              className="mt-4 sm:mt-5 lg:mt-6 flex flex-col items-center pointer-events-auto"
            >
              <span className="text-[10px] sm:text-[11px] lg:text-xs tracking-[0.24em] uppercase text-zinc-200/90 font-semibold mb-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                Global Partners
              </span>
              <div className="bg-white/95 rounded-lg sm:rounded-xl px-4 sm:px-6 lg:px-7 py-2 sm:py-2.5 lg:py-3 shadow-[0_10px_30px_rgba(0,0,0,0.48)] border border-white/70 flex items-center justify-center gap-4 sm:gap-6 lg:gap-7 max-w-[92vw]">
                <a
                  href="https://www.babson.edu/professional/entrepreneurship-education/university-opportunities/the-babson-collaborative/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit Babson Collaborative Circle of Influence"
                  className="inline-flex items-center rounded shrink-0 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17386E]"
                >
                  <img
                    src="/assets/Official Logos/Babson_Collaborative_Circle_of_Influence.png"
                    alt="Babson Collaborative Circle of Influence Member"
                    className="h-[28px] min-[375px]:h-[34px] sm:h-[42px] md:h-[48px] lg:h-[58px] xl:h-[64px] w-auto object-contain block"
                  />
                </a>
                <span
                  className="h-6 sm:h-8 lg:h-10 w-px bg-zinc-300/90 shrink-0"
                  aria-hidden="true"
                />
                <a
                  href="https://globalentrepreneurshipconsortium.org/page/LeadershipCircle"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit GCEC Leadership Circle"
                  className="inline-flex items-center rounded shrink-0 transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#17386E]"
                >
                  <img
                    src="/assets/Official Logos/GCEC_Logo.png"
                    alt="GCEC — Global Consortium of Entrepreneurship Centers"
                    className="h-[22px] min-[375px]:h-[26px] sm:h-[32px] md:h-[36px] lg:h-[44px] xl:h-[48px] w-auto object-contain block"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
