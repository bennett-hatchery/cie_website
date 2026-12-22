import React, { useRef } from "react";
import BennovateLayout from "@/Components/Bennovate/layout/BennovateLayout";
import BennovateProgrammeExplorer from "@/Components/Bennovate/programme/BennovateProgrammeExplorer";
import BennovateProgrammePreview from "@/Components/Bennovate/programme/BennovateProgrammePreview";
import { useBennovateMotion } from "@/Components/Bennovate/useBennovateMotion";

export default function Programme() {
  const motionRef = useRef<HTMLDivElement>(null);
  useBennovateMotion(motionRef);

  return (
    <BennovateLayout
      title="Agenda — Bennovate 5.0 (24–27 February 2027)"
      description="Explore the Bennovate 5.0 Full Agenda, Delegate Summit, and Expo and Competition Track at Bennett University, Delhi NCR."
      canonicalPath="/events/Bennovate/programme"
    >
      <div ref={motionRef}>
        {/* Starts directly at Summit Agenda & Expo below fixed navbar */}
        <BennovateProgrammeExplorer />

        {/* Three-Day Overview moved from Home Page */}
        <BennovateProgrammePreview />
      </div>
    </BennovateLayout>
  );
}
