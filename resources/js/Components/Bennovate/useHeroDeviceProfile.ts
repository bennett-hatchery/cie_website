import { useEffect, useState } from "react";

export type DevicePerformanceTier = "high" | "standard" | "low";

export interface HeroDeviceProfile {
  tier: DevicePerformanceTier;
  isTouchDevice: boolean;
  prefersReducedMotion: boolean;
  webglSupported: boolean;
  dprRange: [number, number];
  globeSegments: number;
  textureQuality: "2k" | "1k";
  viewportWidth: number;
  viewportHeight: number;
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("webgl", { failIfMajorPerformanceCaveat: false }) ||
      canvas.getContext("experimental-webgl");
    if (!gl) return false;
    // Release the temporary probe context cleanly if extension is present
    const ext = (gl as WebGLRenderingContext).getExtension("WEBGL_lose_context");
    ext?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function evaluateProfile(): HeroDeviceProfile {
  if (typeof window === "undefined") {
    return {
      tier: "high",
      isTouchDevice: false,
      prefersReducedMotion: false,
      webglSupported: true,
      dprRange: [1, 2],
      globeSegments: 96,
      textureQuality: "2k",
      viewportWidth: 1440,
      viewportHeight: 900,
    };
  }

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
  const isTouchDevice =
    isCoarsePointer ||
    (typeof navigator !== "undefined" && navigator.maxTouchPoints > 0 && vw < 1024);

  const nav = navigator as Navigator & { deviceMemory?: number };
  const memory = nav.deviceMemory ?? 8;
  const cores = navigator.hardwareConcurrency ?? 8;

  const isLowEnd =
    memory <= 2 || cores <= 2 || (vw < 420 && memory <= 4);
  const isMobileOrStandard = isTouchDevice || vw < 900 || memory <= 4 || cores <= 4;

  const tier: DevicePerformanceTier = isLowEnd
    ? "low"
    : isMobileOrStandard
      ? "standard"
      : "high";

  const dprRange: [number, number] =
    tier === "high" ? [1, 1.5] : tier === "standard" ? [1, 1.25] : [1, 1];

  const globeSegments = tier === "high" ? 64 : tier === "standard" ? 48 : 36;
  const textureQuality: "2k" | "1k" = tier === "high" ? "2k" : "1k";

  return {
    tier,
    isTouchDevice,
    prefersReducedMotion,
    webglSupported: detectWebGLSupport(),
    dprRange,
    globeSegments,
    textureQuality,
    viewportWidth: vw,
    viewportHeight: vh,
  };
}

export function useHeroDeviceProfile(): HeroDeviceProfile {
  const [profile, setProfile] = useState<HeroDeviceProfile>(() =>
    evaluateProfile()
  );

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(pointer: coarse)");

    const update = () => {
      setProfile((prev) => {
        const next = evaluateProfile();
        // Reuse prior WebGL probe result to avoid probing contexts repeatedly on resize
        return {
          ...next,
          webglSupported: prev.webglSupported,
        };
      });
    };

    motionQuery.addEventListener("change", update);
    pointerQuery.addEventListener("change", update);
    window.addEventListener("resize", update, { passive: true });
    window.addEventListener("orientationchange", update, { passive: true });

    return () => {
      motionQuery.removeEventListener("change", update);
      pointerQuery.removeEventListener("change", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("orientationchange", update);
    };
  }, []);

  return profile;
}

/**
 * Shared projection helper so the solid Earth forms a monumental sweeping horizon
 * rising beneath the fully unobstructed BENNOVATE 5.0 wordmark.
 */
export function computeGlobeCameraZ(
  heroW: number,
  heroH: number,
  _stageHeightRatio: number,
  fovDeg = 36
): number {
  const aspect = heroW / Math.max(1, heroH);
  const fovRad = (fovDeg * Math.PI) / 180;
  const halfTan = Math.tan(fovRad / 2);

  // Expanded monumental globe diameter (~78% viewport width desktop, sweeping portrait arc)
  const targetWidthFrac = aspect < 1 ? 1.24 : 0.78;
  const minHeightFrac = aspect < 1 ? 0.72 : 0.82;

  const distForWidth = 1 / (targetWidthFrac * aspect * halfTan);
  const distForHeight = 1 / (minHeightFrac * halfTan);
  return Math.max(2.1, Math.min(distForWidth, distForHeight));
}

export function computeGlobePixelRadius(
  heroW: number,
  heroH: number,
  stageHeightRatio: number,
  fovDeg = 36
): number {
  const camZ = computeGlobeCameraZ(heroW, heroH, stageHeightRatio, fovDeg);
  const halfTan = Math.tan(((fovDeg * Math.PI) / 180) / 2);
  const worldVisibleH = 2 * camZ * halfTan;
  return (1.0 / worldVisibleH) * heroH;
}
