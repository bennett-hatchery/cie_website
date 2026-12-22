import React, { useEffect, useState } from "react";
import "./BennovateStickyRegister.css";
import { INTEREST_FORM_URL } from "@/data/bennovate/manifesto";

interface BennovateStickyRegisterPillProps {
  waitForHero?: boolean;
}

export default function BennovateStickyRegisterPill({
  waitForHero = true,
}: BennovateStickyRegisterPillProps) {
  const [visible, setVisible] = useState(!waitForHero);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onScroll = () => {
      const threshold = waitForHero ? window.innerHeight * 0.72 : 180;
      setVisible(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [waitForHero]);

  return (
    <div
      className={`sm:hidden fixed bottom-5 right-5 z-40 transition-all duration-300 ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-none"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
      style={{
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
      aria-hidden={!visible}
    >
      <a
        href={INTEREST_FORM_URL}
        target="_blank"
        rel="noreferrer"
        tabIndex={visible ? 0 : -1}
        aria-label="Register Now for Bennovate 5.0 (opens registration questionnaire in a new tab)"
        className={`bennovate-sticky-pill inline-flex items-center justify-center px-5 py-3 text-[14px] font-semibold tracking-wide cursor-pointer select-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#FACC15]/60 ${
          visible ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <span className="bennovate-pill-blob bennovate-pill-blob--trail" aria-hidden="true" />
        <span className="bennovate-pill-blob" aria-hidden="true" />
        <span className="relative z-10">Register Now</span>
      </a>
    </div>
  );
}
