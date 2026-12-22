import { useEffect, RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Coordinates Awwwards-level entrance and scroll choreography scoped to a container ref:
 * - Immediate mount choreography (data-bv-hero="title|stagger|media") so every subpage
 *   opening unfolds immediately without waiting for scroll
 * - Scroll-scrubbed photographic curtain wipes (data-bv-reveal="clip-image")
 * - Focal-zone editorial headline glides (data-bv-reveal="masked-title")
 * - Architectural hairline rule draws (data-bv-reveal="rule-draw")
 * - Staggered card & row waves (data-bv-reveal="stagger-group" + [data-bv-stagger-item])
 * - Elevated card lifts (data-bv-reveal="card-lift")
 * - Desktop-only scrubbed parallax (data-bv-reveal="scrub-parallax")
 * - Signature 4-segment wavy ribbon entrance (data-bv-reveal="ribbon-wave")
 *
 * Fixes Inertia SPA scroll-timing bugs: elements already in view on mount animate
 * cleanly right away (never skipped silently), and ScrollTrigger refreshes after
 * fonts, images, and layout settle. Always honours prefers-reduced-motion.
 */
export function useBennovateMotion(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = containerRef.current;
    if (!root || typeof window === "undefined") return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reducedMotion) return;

    let refreshTimer = 0;
    const scheduleRefresh = () => {
      window.clearTimeout(refreshTimer);
      refreshTimer = window.setTimeout(() => {
        ScrollTrigger.refresh();
      }, 120);
    };

    const ctx = gsap.context(() => {
      // ------------------------------------------------------------------
      // 0. IMMEDIATE SUBPAGE HERO / MASTHEAD ENTRANCE (runs right on mount)
      // ------------------------------------------------------------------
      const heroTitles = gsap.utils.toArray<HTMLElement>(
        '[data-bv-hero="title"]',
        root
      );
      if (heroTitles.length) {
        gsap.from(heroTitles, {
          y: 38,
          opacity: 0,
          scale: 0.985,
          transformOrigin: "left center",
          duration: 0.86,
          ease: "power4.out",
          stagger: 0.08,
          clearProps: "transform,opacity",
        });
      }

      const heroStaggerGroups = gsap.utils.toArray<HTMLElement>(
        '[data-bv-hero="stagger"]',
        root
      );
      heroStaggerGroups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-bv-hero-item]");
        const targets = items.length ? items : Array.from(group.children);
        if (!targets.length) return;
        gsap.from(targets, {
          y: 22,
          opacity: 0,
          duration: 0.72,
          delay: 0.14,
          stagger: 0.075,
          ease: "power3.out",
          clearProps: "transform,opacity",
        });
      });

      const heroMedia = gsap.utils.toArray<HTMLElement>(
        '[data-bv-hero="media"]',
        root
      );
      heroMedia.forEach((box, idx) => {
        const img = box.querySelector("img");
        const tl = gsap.timeline({ delay: 0.08 + idx * 0.08 });
        tl.fromTo(
          box,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.02,
            ease: "expo.out",
            clearProps: "clipPath",
          },
          0
        );
        if (img) {
          tl.fromTo(
            img,
            { scale: 1.14 },
            {
              scale: 1,
              duration: 1.15,
              ease: "power3.out",
              clearProps: "transform",
            },
            0
          );
        }
      });

      // Helper: animate immediately if already inside viewport on load, else ScrollTrigger
      const isAlreadyInView = (el: HTMLElement, frac = 0.9) => {
        const rect = el.getBoundingClientRect();
        return rect.top < window.innerHeight * frac && rect.bottom > 0;
      };

      // ------------------------------------------------------------------
      // 1. Curtain Image Reveal (scrubbed wipe below fold, mount wipe in view)
      // ------------------------------------------------------------------
      const clipContainers = gsap.utils.toArray<HTMLElement>(
        '[data-bv-reveal="clip-image"]',
        root
      );
      clipContainers.forEach((box) => {
        const img = box.querySelector("img");
        const isParallaxed = Boolean(
          box.querySelector('[data-bv-reveal="scrub-parallax"]')
        );

        if (isAlreadyInView(box, 0.88)) {
          const tl = gsap.timeline({ delay: 0.12 });
          tl.fromTo(
            box,
            { clipPath: "inset(42% 0% 0% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 0.95,
              ease: "expo.out",
              clearProps: "clipPath",
            },
            0
          );
          if (img) {
            tl.fromTo(
              img,
              { scale: isParallaxed ? 1.15 : 1.1 },
              {
                scale: isParallaxed ? 1.08 : 1,
                duration: 1.05,
                ease: "power3.out",
                clearProps: isParallaxed ? undefined : "transform",
              },
              0
            );
          }
          return;
        }

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: box,
            start: "top 95%",
            end: "top 50%",
            scrub: 0.45,
          },
        });

        tl.fromTo(
          box,
          { clipPath: "inset(30% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", ease: "none" },
          0
        );

        if (img) {
          tl.fromTo(
            img,
            { scale: isParallaxed ? 1.16 : 1.12 },
            { scale: isParallaxed ? 1.08 : 1, ease: "none" },
            0
          );
        }
      });

      // ------------------------------------------------------------------
      // 2. Masked Headline Glide
      // ------------------------------------------------------------------
      const headings = gsap.utils.toArray<HTMLElement>(
        '[data-bv-reveal="masked-title"]',
        root
      );
      headings.forEach((el) => {
        if (isAlreadyInView(el, 0.9)) {
          gsap.from(el, {
            y: 34,
            opacity: 0,
            scale: 0.985,
            transformOrigin: "left center",
            duration: 0.8,
            delay: 0.1,
            ease: "power4.out",
            clearProps: "transform,opacity",
          });
          return;
        }

        gsap.from(el, {
          y: 42,
          opacity: 0,
          scale: 0.98,
          transformOrigin: "left center",
          duration: 0.88,
          ease: "power4.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: el,
            start: "top 86%",
            once: true,
            fastScrollEnd: true,
          },
        });
      });

      // ------------------------------------------------------------------
      // 3. Swiss Horizontal Hairline Draw
      // ------------------------------------------------------------------
      const rules = gsap.utils.toArray<HTMLElement>(
        '[data-bv-reveal="rule-draw"]',
        root
      );
      rules.forEach((line) => {
        if (isAlreadyInView(line, 0.92)) {
          gsap.from(line, {
            scaleX: 0,
            transformOrigin: "left center",
            duration: 0.9,
            delay: 0.16,
            ease: "expo.out",
            clearProps: "transform",
          });
          return;
        }

        gsap.from(line, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.95,
          ease: "expo.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger: line,
            start: "top 88%",
            once: true,
            fastScrollEnd: true,
          },
        });
      });

      // ------------------------------------------------------------------
      // 4. Staggered Architectural Grid / Row Wave
      // ------------------------------------------------------------------
      const staggerGroups = gsap.utils.toArray<HTMLElement>(
        '[data-bv-reveal="stagger-group"]',
        root
      );
      staggerGroups.forEach((group) => {
        const items = group.querySelectorAll<HTMLElement>("[data-bv-stagger-item]");
        if (!items.length) return;

        if (isAlreadyInView(group, 0.9)) {
          gsap.from(items, {
            y: 30,
            opacity: 0,
            scale: 0.975,
            duration: 0.78,
            delay: 0.15,
            stagger: 0.075,
            ease: "power4.out",
            clearProps: "transform,opacity",
          });
          return;
        }

        gsap.from(items, {
          y: 38,
          opacity: 0,
          scale: 0.975,
          duration: 0.84,
          stagger: 0.08,
          ease: "power4.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: group,
            start: "top 86%",
            once: true,
            fastScrollEnd: true,
          },
        });
      });

      // ------------------------------------------------------------------
      // 5. Elevated Card Lift (for pass cards, forms, showcase panels)
      // ------------------------------------------------------------------
      const liftCards = gsap.utils.toArray<HTMLElement>(
        '[data-bv-reveal="card-lift"]',
        root
      );
      liftCards.forEach((card) => {
        if (isAlreadyInView(card, 0.9)) {
          gsap.from(card, {
            y: 36,
            opacity: 0,
            scale: 0.97,
            duration: 0.82,
            delay: 0.16,
            ease: "power4.out",
            clearProps: "transform,opacity",
          });
          return;
        }

        gsap.from(card, {
          y: 44,
          opacity: 0,
          scale: 0.968,
          duration: 0.86,
          ease: "power4.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: card,
            start: "top 88%",
            once: true,
            fastScrollEnd: true,
          },
        });
      });

      // ------------------------------------------------------------------
      // 6. Desktop-only Scrubbed Parallax Depth on Highlight Photography
      // ------------------------------------------------------------------
      if (window.innerWidth >= 1024) {
        const parallaxBoxes = gsap.utils.toArray<HTMLElement>(
          '[data-bv-reveal="scrub-parallax"]',
          root
        );
        parallaxBoxes.forEach((wrap) => {
          gsap.fromTo(
            wrap,
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: {
                trigger: wrap.parentElement || wrap,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.55,
              },
            }
          );
        });
      }

      // ------------------------------------------------------------------
      // 7. Signature 4-Segment Sequential Wavy Ribbon Wave
      // ------------------------------------------------------------------
      const ribbon = root.querySelector<HTMLElement>(
        '[data-bv-reveal="ribbon-wave"]'
      );
      if (ribbon) {
        const paths = ribbon.querySelectorAll<SVGElement>("svg path, svg text");
        const cols = ribbon.querySelectorAll<HTMLElement>("[data-bv-ribbon-col]");
        if (paths.length > 0) {
          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: ribbon,
              start: "top 82%",
              once: true,
              fastScrollEnd: true,
            },
          });
          tl.from(paths, {
            y: 36,
            opacity: 0,
            scale: 0.9,
            transformOrigin: "center center",
            duration: 0.88,
            stagger: 0.08,
            ease: "power4.out",
            clearProps: "transform,opacity",
          }).from(
            cols,
            {
              y: 28,
              opacity: 0,
              duration: 0.78,
              stagger: 0.09,
              ease: "power3.out",
              clearProps: "transform,opacity",
            },
            "-=0.52"
          );
        }
      }
    }, root);

    // Refresh after layout paints, fonts load, and any late images decode
    const rafId = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
    const fontsReady = document.fonts?.ready?.then(scheduleRefresh);
    const imgs = Array.from(root.querySelectorAll<HTMLImageElement>("img"));
    imgs.forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", scheduleRefresh, { once: true });
      }
    });
    window.addEventListener("load", scheduleRefresh);
    window.addEventListener("resize", scheduleRefresh, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(refreshTimer);
      void fontsReady;
      window.removeEventListener("load", scheduleRefresh);
      window.removeEventListener("resize", scheduleRefresh);
      imgs.forEach((img) => {
        img.removeEventListener("load", scheduleRefresh);
      });
      ctx.revert();
    };
  }, [containerRef]);
}
