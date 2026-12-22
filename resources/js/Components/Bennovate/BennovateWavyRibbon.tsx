import React, { useEffect, useRef } from "react";

const ARCHIVE_IMAGES = [
  {
    src: "/assets/Bennovate/summit-archives/thumbs/bennovate-grand-plenary-hall.webp",
    alt: "Bennovate Grand Plenary Hall",
  },
  {
    src: "/assets/Bennovate/summit-archives/thumbs/bennovate-cashify-founder-keynote.webp",
    alt: "Bennovate Keynote Session",
  },
  {
    src: "/assets/Bennovate/summit-archives/thumbs/bennovate-ideathon-stage.webp",
    alt: "Bennovate Ideathon Stage",
  },
  {
    src: "/assets/Bennovate/summit-archives/thumbs/bennovate-startup-exhibition-demo.webp",
    alt: "Bennovate Startup Exhibition",
  },
  {
    src: "/assets/Bennovate/summit-archives/thumbs/bennovate-leadership-panel.webp",
    alt: "Bennovate Leadership Panel",
  },
  {
    src: "/assets/Bennovate/summit-archives/thumbs/bennovate-founder-pitch-jury.webp",
    alt: "Bennovate Founder Pitch Jury",
  },
  {
    src: "/assets/Bennovate/summit-archives/thumbs/bennovate-delegates-audience.webp",
    alt: "Bennovate Delegates Audience",
  },
  {
    src: "/assets/Bennovate/summit-archives/thumbs/bennovate-times-group-inaugural.webp",
    alt: "Bennovate Times Group Inaugural",
  },
  {
    src: "/assets/Bennovate/summit-archives/thumbs/bennovate-founders-meet-funders.webp",
    alt: "Bennovate Founders Meet Funders",
  },
  {
    src: "/assets/Bennovate/summit-archives/thumbs/bennovate-main-stage-auditorium.webp",
    alt: "Bennovate Main Stage Auditorium",
  },
  {
    src: "/assets/Bennovate/summit-archives/thumbs/bennovate-dignitaries-felicitation.webp",
    alt: "Bennovate Dignitaries Felicitation",
  },
  {
    src: "/assets/Bennovate/summit-archives/thumbs/bennovate-lamp-lighting-ceremony.webp",
    alt: "Bennovate Lamp Lighting Ceremony",
  },
];

interface BennovateWavyRibbonProps {
  paused?: boolean;
  prefersReducedMotion?: boolean;
  className?: string;
}

/**
 * GPU-composited infinite wavy photo marquee that glides left-to-right behind the 3D globe.
 */
export default function BennovateWavyRibbon({
  paused = false,
  prefersReducedMotion = false,
  className = "",
}: BennovateWavyRibbonProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pausedRef = useRef(paused);
  const reducedRef = useRef(prefersReducedMotion);

  pausedRef.current = paused;
  reducedRef.current = prefersReducedMotion;

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return undefined;

    let raf = 0;
    let last = 0;
    let offset = 0;
    let alive = true;

    const count = ARCHIVE_IMAGES.length;
    const layout = {
      containerW: 0,
      cardW: 110,
      step: 130,
      totalSpan: 1560,
      waveAmp: 12,
      freq: 0.01,
      speedPxPerSec: 54,
    };

    const measureAndLayout = () => {
      const containerW = track.clientWidth || window.innerWidth;
      const containerH = track.clientHeight || 140;
      const isMobile = containerW < 640;
      const cardW = Math.round(Math.max(74, Math.min(196, containerH * 1.12)));
      const cardH = Math.round(cardW * 0.625);
      const gap = Math.round(cardW * (isMobile ? 0.16 : 0.22));
      const step = cardW + gap;
      const marginTop = `${-Math.round(cardH / 2)}px`;
      const widthPx = `${cardW}px`;

      layout.containerW = containerW;
      layout.cardW = cardW;
      layout.step = step;
      layout.totalSpan = Math.max(count * step, containerW + step * 2);
      layout.waveAmp = Math.max(6, Math.round((containerH - cardH) * 0.3));
      layout.freq = (Math.PI * 2.2) / Math.max(480, containerW);
      layout.speedPxPerSec = isMobile ? 38 : 54;

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        el.style.width = widthPx;
        el.style.marginTop = marginTop;
      }
    };

    const positionCards = (timeSec: number) => {
      const { containerW, cardW, step, totalSpan, waveAmp, freq } = layout;
      const phase = timeSec * 0.45;

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i];
        if (!el) continue;
        // Wrap seamlessly across [ -step, totalSpan - step ]
        const rawX = (offset + i * step) % totalSpan;
        const x = rawX - step;
        if (x + cardW < -32 || x > containerW + 32) {
          if (el.style.visibility !== "hidden") {
            el.style.visibility = "hidden";
          }
          continue;
        }
        if (el.style.visibility === "hidden") {
          el.style.visibility = "visible";
        }
        const centerX = x + cardW * 0.5;
        const y = Math.sin(centerX * freq + phase) * waveAmp;
        const tilt = Math.cos(centerX * freq + phase) * 5.0;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${tilt.toFixed(2)}deg)`;
      }
    };

    const tick = (now: number) => {
      raf = 0;
      if (!alive) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;

      if (!pausedRef.current && !reducedRef.current) {
        offset += dt * layout.speedPxPerSec;
      }

      positionCards(now / 1000);

      if (!pausedRef.current && !reducedRef.current) {
        raf = requestAnimationFrame(tick);
      } else {
        last = 0;
      }
    };

    measureAndLayout();
    positionCards(0);
    if (!pausedRef.current && !reducedRef.current) {
      raf = requestAnimationFrame(tick);
    }

    const ro = new ResizeObserver(() => {
      measureAndLayout();
      positionCards(performance.now() / 1000);
    });
    ro.observe(track);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [paused, prefersReducedMotion]);

  return (
    <div
      ref={trackRef}
      className={`relative w-full h-[clamp(62px,13dvh,172px)] sm:h-[clamp(86px,15.5dvh,172px)] overflow-hidden pointer-events-none select-none ${className}`.trim()}
      style={{
        maskImage:
          "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, #000 8%, #000 92%, transparent 100%)",
      }}
      aria-hidden="true"
    >
      {ARCHIVE_IMAGES.map((img, idx) => (
        <div
          key={img.src}
          ref={(el) => {
            cardRefs.current[idx] = el;
          }}
          className="absolute left-0 top-1/2 aspect-[16/10] rounded-xl overflow-hidden border border-white/25 bg-[#070d1c] shadow-md sm:shadow-[0_14px_34px_rgba(0,0,0,0.72)] sm:will-change-transform opacity-100"
        >
          <img
            src={img.src}
            alt={img.alt}
            loading={idx < 6 ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            className="w-full h-full object-cover contrast-105"
          />
          <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#02050b]/20 via-transparent to-transparent" />
        </div>
      ))}
    </div>
  );
}
