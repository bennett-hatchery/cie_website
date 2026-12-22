"use client";

import React, { useCallback, useEffect, useRef } from "react";
import "./ScrollExpand.css";

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = clamp((x - edge0) / (edge1 - edge0 || 1e-6), 0, 1);
  return t * t * (3 - 2 * t);
};

export interface ScrollExpandProps {
  src?: string;
  mediaType?: "image" | "video";
  poster?: string;
  alt?: string;
  title?: React.ReactNode;
  scrollHint?: string;
  startWidth?: number;
  startHeight?: number;
  startRadius?: number;
  endRadius?: number;
  mediaZoom?: number;
  scrollDistance?: number;
  holdDistance?: number;
  smoothing?: number;
  overlayScrim?: number;
  useWindowScroll?: boolean;
  enabled?: boolean;
  triggerThreshold?: number;
  latchOnOpen?: boolean;
  openDuration?: number;
  children?: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  [key: string]: any;
}

const ScrollExpand: React.FC<ScrollExpandProps> = ({
  src = "",
  mediaType = "image",
  poster = "",
  alt = "",
  title = "",
  scrollHint = "",
  startWidth = 42,
  startHeight = 58,
  startRadius = 24,
  endRadius = 0,
  mediaZoom = 1.35,
  scrollDistance = 1.2,
  holdDistance = 0.35,
  smoothing = 0.1,
  overlayScrim = 0.45,
  useWindowScroll = false,
  enabled = true,
  triggerThreshold = 0.04,
  latchOnOpen = false,
  openDuration = 1500,
  children,
  className = "",
  style,
  ...rest
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const mediaRef = useRef<HTMLImageElement | HTMLVideoElement | null>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);

  const propsRef = useRef({
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    useWindowScroll,
    enabled,
    triggerThreshold,
    latchOnOpen,
    openDuration
  });
  propsRef.current = {
    startWidth,
    startHeight,
    startRadius,
    endRadius,
    mediaZoom,
    scrollDistance,
    holdDistance,
    smoothing,
    overlayScrim,
    useWindowScroll,
    enabled,
    triggerThreshold,
    latchOnOpen,
    openDuration
  };

  const applyProgress = useCallback((p: number) => {
    const frame = frameRef.current;
    const media = mediaRef.current;
    if (!frame || !media) return;
    const c = propsRef.current;

    const e = smoothstep(0, 1, p);

    const w = c.startWidth + (100 - c.startWidth) * e;
    const h = c.startHeight + (100 - c.startHeight) * e;
    const ix = Math.max(0, (100 - w) / 2);
    const iy = Math.max(0, (100 - h) / 2);
    const r = c.startRadius + (c.endRadius - c.startRadius) * e;
    frame.style.clipPath = `inset(${iy}% ${ix}% ${iy}% ${ix}% round ${r}px)`;

    media.style.transform = `scale(${c.mediaZoom + (1 - c.mediaZoom) * e})`;

    if (scrimRef.current) scrimRef.current.style.opacity = `${c.overlayScrim * e}`;

    if (titleRef.current) {
      const out = smoothstep(0.4, 0.88, p);
      titleRef.current.style.opacity = `${1 - out}`;
      titleRef.current.style.transform = `translate3d(0, ${-28 * out}px, 0) scale(${1 + 0.06 * out})`;
    }

    if (hintRef.current) {
      const gone = smoothstep(0, 0.12, p);
      hintRef.current.style.opacity = `${1 - gone}`;
      hintRef.current.style.transform = `translate3d(0, ${8 * gone}px, 0)`;
    }

    if (overlayRef.current) {
      const inn = smoothstep(0.68, 1, p);
      overlayRef.current.style.opacity = `${inn}`;
      overlayRef.current.style.transform = `translate3d(0, ${18 * (1 - inn)}px, 0)`;
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!root || !track || !stage) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let raf = 0;
    let current = 0;
    let target = 0;
    let stageH = 0;
    let running = false;
    let isLatched = false;
    let isOpening = false;
    let animStartTime: number | null = null;
    let animStartVal = 0;

    const measure = () => {
      const c = propsRef.current;
      stageH = c.useWindowScroll ? window.innerHeight : root.clientHeight;
      if (stageH <= 0) return;
      stage.style.height = `${stageH}px`;
      if (c.latchOnOpen) {
        track.style.height = `${stageH}px`;
      } else {
        track.style.height = `${stageH * (1 + Math.max(0, c.scrollDistance) + Math.max(0, c.holdDistance))}px`;
      }

      const w = root.clientWidth || window.innerWidth || stageH;
      // On narrow mobile screens, scale title conservatively to guarantee fitting inside initial preview frame
      const titlePx = w < 640 ? clamp(w * 0.08, 18, 38) : clamp(w * 0.075, 20, 84);
      stage.style.setProperty("--se-title-size", `${titlePx}px`);
    };

    const startLatchAnimation = () => {
      const c = propsRef.current;
      if (!c.latchOnOpen || isLatched || isOpening) return;
      isOpening = true;
      animStartTime = performance.now();
      animStartVal = current;

      if (c.useWindowScroll) {
        window.scrollTo(0, 0);
        const lenis = (window as any).__lenis;
        if (lenis) {
          try {
            lenis.stop();
            lenis.scrollTo(0, { immediate: true });
          } catch (e) {}
        }
      }
      kick();
    };

    const readProgress = () => {
      const c = propsRef.current;
      if (!c.enabled) return 1;
      if (c.latchOnOpen && (isLatched || isOpening)) return 1;

      const span = stageH * Math.max(0.01, c.scrollDistance);
      let rawP = 0;
      if (c.useWindowScroll) {
        const top = track.getBoundingClientRect().top;
        rawP = clamp(-top / span, 0, 1);
      } else {
        rawP = clamp(root.scrollTop / span, 0, 1);
      }

      if (c.latchOnOpen) {
        if (rawP >= (c.triggerThreshold ?? 0.015)) {
          startLatchAnimation();
          return 1;
        }
        return 0;
      }

      return rawP;
    };

    const tick = () => {
      const c = propsRef.current;

      // When opening via latch, run dedicated smooth cubic ease-out curve
      if (c.latchOnOpen && isOpening && animStartTime !== null) {
        const duration = Math.max(400, c.openDuration ?? 1000);
        const elapsed = performance.now() - animStartTime;
        const t = Math.min(1, elapsed / duration);

        // Keep page locked at top so it cannot steer down before animation finishes
        if (c.useWindowScroll && window.scrollY !== 0) {
          window.scrollTo(0, 0);
          const lenis = (window as any).__lenis;
          if (lenis) {
            try {
              lenis.scrollTo(0, { immediate: true });
            } catch (e) {}
          }
        }

        // Luxurious smooth cubic ease-out
        const eased = 1 - Math.pow(1 - t, 3);
        current = animStartVal + (1 - animStartVal) * eased;
        applyProgress(current);

        if (t < 1) {
          raf = requestAnimationFrame(tick);
        } else {
          current = 1;
          applyProgress(1);
          isLatched = true;
          isOpening = false;
          running = false;

          // Re-enable Lenis & window scroll firmly resting at top: 0
          if (c.useWindowScroll) {
            window.scrollTo(0, 0);
            const lenis = (window as any).__lenis;
            if (lenis) {
              try {
                lenis.scrollTo(0, { immediate: true });
                lenis.start();
              } catch (e) {}
            }
          }
        }
        return;
      }

      const k = c.smoothing <= 0 ? 1 : 1 - Math.exp(-1 / (60 * c.smoothing));
      current += (target - current) * k;
      if (Math.abs(target - current) < 0.0004) {
        current = target;
        running = false;
      }
      applyProgress(current);
      raf = running ? requestAnimationFrame(tick) : 0;
    };

    const kick = () => {
      if (running) return;
      running = true;
      if (!raf) raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const c = propsRef.current;
      if (c.latchOnOpen && !isLatched) {
        if (isOpening) {
          if (c.useWindowScroll && window.scrollY !== 0) {
            window.scrollTo(0, 0);
          }
          return;
        }
        if (window.scrollY > 5) {
          startLatchAnimation();
          return;
        }
      }
      target = readProgress();
      if (reduceMotion) {
        current = target;
        applyProgress(current);
        return;
      }
      kick();
    };

    const onResize = () => {
      measure();
      target = readProgress();
      current = target;
      applyProgress(current);
    };

    const onStageClick = () => {
      if (propsRef.current.latchOnOpen && !isLatched) {
        startLatchAnimation();
      }
    };

    const onWheel = (e: WheelEvent) => {
      const c = propsRef.current;
      if (!c.latchOnOpen) return;
      if (!isLatched) {
        if (e.deltaY > 0) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          startLatchAnimation();
        } else if (isOpening) {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
        }
      } else if (isOpening) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
      }
    };

    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches && e.touches[0]) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      const c = propsRef.current;
      if (!c.latchOnOpen) return;
      if (!isLatched) {
        if (e.touches && e.touches[0]) {
          const diff = touchStartY - e.touches[0].clientY;
          if (diff > 8) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
            startLatchAnimation();
          } else if (isOpening) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();
          }
        }
      } else if (isOpening) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const c = propsRef.current;
      if (!c.latchOnOpen) return;
      if ((!isLatched || isOpening) && (e.key === "ArrowDown" || e.key === "PageDown" || e.key === " " || e.key === "Enter")) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        if (!isLatched) startLatchAnimation();
      }
    };

    // If loaded midway down the page (e.g. reload or anchor link), instantly latch open
    if (useWindowScroll && window.scrollY > 150) {
      isLatched = true;
      current = 1;
      target = 1;
      applyProgress(1);
    } else {
      measure();
      target = readProgress();
      current = target;
      applyProgress(current);
    }

    const scroller = useWindowScroll ? window : root;
    scroller.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("wheel", onWheel, { passive: false, capture: true });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false, capture: true });
    window.addEventListener("keydown", onKeyDown, { passive: false, capture: true });
    window.addEventListener("resize", onResize);
    stage.addEventListener("click", onStageClick);
    const ro = new ResizeObserver(onResize);
    ro.observe(root);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      scroller.removeEventListener("scroll", onScroll);
      window.removeEventListener("wheel", onWheel, { capture: true } as any);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove, { capture: true } as any);
      window.removeEventListener("keydown", onKeyDown, { capture: true } as any);
      window.removeEventListener("resize", onResize);
      stage.removeEventListener("click", onStageClick);
      ro.disconnect();
    };
  }, [applyProgress, useWindowScroll]);

  const media =
    mediaType === "video" ? (
      <video
        ref={mediaRef as React.RefObject<HTMLVideoElement>}
        className="scroll-expand__media"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
      />
    ) : (
      <img
        ref={mediaRef as React.RefObject<HTMLImageElement>}
        className="scroll-expand__media"
        src={src}
        alt={alt}
        draggable={false}
      />
    );

  return (
    <div
      ref={rootRef}
      className={`scroll-expand ${useWindowScroll ? "" : "scroll-expand--scroller"} ${className}`.trim()}
      style={style}
      {...rest}
    >
      <div ref={trackRef} className="scroll-expand__track">
        <div ref={stageRef} className="scroll-expand__stage">
          {/* Four straight toned-down color strips (Muted Red, Navy, Cyan Blue, Slate) */}
          <div className="scroll-expand__background-strips">
            <div style={{ backgroundColor: "#A61C31" }} />
            <div style={{ backgroundColor: "#17386E" }} />
            <div style={{ backgroundColor: "#0B93C4" }} />
            <div style={{ backgroundColor: "#2A3444" }} />
          </div>

          <div ref={frameRef} className="scroll-expand__frame">
            {media}
            <div ref={scrimRef} className="scroll-expand__scrim" />
            {children ? (
              <div ref={overlayRef} className="scroll-expand__overlay">
                {children}
              </div>
            ) : null}
          </div>
          {title ? (
            <div ref={titleRef} className="scroll-expand__title">
              {title}
            </div>
          ) : null}
          {scrollHint ? (
            <div ref={hintRef} className="scroll-expand__hint">
              <span className="scroll-expand__hint-badge">{scrollHint}</span>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default ScrollExpand;
