import type React from "react";

/** Smooth-scroll to an in-page Bennovate section via Lenis when available. */
export function scrollToBennovateSection(
  e: React.MouseEvent<HTMLAnchorElement>,
  sectionId: string,
  offset = -20
): void {
  const target = document.getElementById(sectionId);
  if (!target) return;

  e.preventDefault();
  const lenis = (window as { __lenis?: { scrollTo: (el: HTMLElement, opts?: { offset?: number }) => void } }).__lenis;
  if (lenis?.scrollTo) {
    lenis.scrollTo(target, { offset });
  } else {
    target.scrollIntoView({ behavior: "smooth" });
  }
}
