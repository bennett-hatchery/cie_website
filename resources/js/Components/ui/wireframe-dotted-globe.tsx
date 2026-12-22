"use client";

import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";

export interface RotatingEarthProps {
  width?: number;
  height?: number;
  /** Explicit globe radius in CSS pixels (overrides auto window clamping for hero layouts). */
  radiusPx?: number;
  /** Enable mouse drag & wheel zoom controls (default true). */
  interactive?: boolean;
  /** Pause auto-rotation (e.g., off-screen, hidden tab, or reduced motion). */
  paused?: boolean;
  /** Rotation speed in degrees per 60fps tick (default 0.22 for smooth ambient hero spin). */
  rotationSpeed?: number;
  /** @deprecated Dots have been replaced with solid filled landmasses. Kept optional for compatibility. */
  dotSpacing?: number;
  /** Maximum canvas render frame rate (helps prevent mobile thermal throttling). */
  maxFps?: number;
  /** Maximum devicePixelRatio cap for the 2D canvas. */
  dprCap?: number;
  className?: string;
}

const LAND_GEOJSON_URL =
  "https://raw.githubusercontent.com/martynafford/natural-earth-geojson/refs/heads/master/110m/physical/ne_110m_land.json";

let cachedLandPromise: Promise<GeoJSON.FeatureCollection> | null = null;

function fetchWorldLand(): Promise<GeoJSON.FeatureCollection> {
  if (!cachedLandPromise) {
    cachedLandPromise = fetch(LAND_GEOJSON_URL).then((res) => {
      if (!res.ok) throw new Error("Failed to load land data");
      return res.json();
    });
  }
  return cachedLandPromise;
}

export default function RotatingEarth({
  width = 800,
  height = 600,
  radiusPx,
  interactive = true,
  paused = false,
  rotationSpeed = 0.18,
  maxFps,
  dprCap,
  className = "",
}: RotatingEarthProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const wakeRef = useRef<(() => void) | null>(null);
  const [error, setError] = useState<string | null>(null);

  pausedRef.current = paused;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const context = canvas.getContext("2d");
    if (!context) return undefined;

    const isCoarsePointer =
      typeof window !== "undefined" &&
      window.matchMedia("(pointer: coarse)").matches;
    const effectiveMaxFps = maxFps ?? (isCoarsePointer ? 30 : 60);
    const effectiveDprCap = dprCap ?? (isCoarsePointer ? 1.2 : 1.75);
    const minFrameMs = effectiveMaxFps > 0 ? 1000 / effectiveMaxFps : 16.67;

    const containerWidth =
      radiusPx !== undefined
        ? Math.ceil(radiusPx * 2 + 24)
        : Math.min(width, window.innerWidth - 40);
    const containerHeight =
      radiusPx !== undefined
        ? Math.ceil(radiusPx * 2 + 24)
        : Math.min(height, window.innerHeight - 100);
    const radius =
      radiusPx !== undefined
        ? radiusPx
        : Math.min(containerWidth, containerHeight) / 2.5;

    const dpr = Math.min(window.devicePixelRatio || 1, effectiveDprCap);
    canvas.width = Math.round(containerWidth * dpr);
    canvas.height = Math.round(containerHeight * dpr);
    canvas.style.width = `${containerWidth}px`;
    canvas.style.height = `${containerHeight}px`;
    context.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = containerWidth / 2;
    const cy = containerHeight / 2;

    const projection = d3
      .geoOrthographic()
      .scale(radius)
      .translate([cx, cy])
      .clipAngle(90);

    const path = d3.geoPath(projection, context);

    let landFeatures: GeoJSON.FeatureCollection | null = null;
    // Start centered near India / Eurasia / Africa
    const rotation: [number, number] = [-62, -16];
    let autoRotate = true;
    let alive = true;
    let rafId = 0;
    let lastDrawMs = 0;

    let cachedGradScale = -1;
    let cachedOceanGrad: CanvasGradient | null = null;
    let cachedLandGrad: CanvasGradient | null = null;
    let cachedRimShadowGrad: CanvasGradient | null = null;

    const ensureGradients = (currentScale: number) => {
      if (
        cachedGradScale === currentScale &&
        cachedOceanGrad &&
        cachedLandGrad &&
        cachedRimShadowGrad
      ) {
        return;
      }

      // Rich solid institutional navy ocean sphere
      const oceanGrad = context.createRadialGradient(
        cx - currentScale * 0.28,
        cy - currentScale * 0.36,
        currentScale * 0.06,
        cx,
        cy,
        currentScale
      );
      oceanGrad.addColorStop(0, "#15386E");
      oceanGrad.addColorStop(0.45, "#0B2147");
      oceanGrad.addColorStop(0.82, "#051126");
      oceanGrad.addColorStop(1, "#020714");

      // Sculpted solid slate-cerulean landmasses with directional lighting
      const landGrad = context.createRadialGradient(
        cx - currentScale * 0.26,
        cy - currentScale * 0.34,
        currentScale * 0.04,
        cx,
        cy,
        currentScale
      );
      landGrad.addColorStop(0, "#4F7BB2");
      landGrad.addColorStop(0.5, "#32588A");
      landGrad.addColorStop(0.86, "#1D3860");
      landGrad.addColorStop(1, "#122645");

      // Subtle terminator vignette clipped inside the sphere
      const shadowGrad = context.createRadialGradient(
        cx - currentScale * 0.32,
        cy - currentScale * 0.38,
        currentScale * 0.32,
        cx,
        cy,
        currentScale * 1.02
      );
      shadowGrad.addColorStop(0, "rgba(255, 255, 255, 0.04)");
      shadowGrad.addColorStop(0.62, "rgba(0, 0, 0, 0)");
      shadowGrad.addColorStop(1, "rgba(1, 4, 12, 0.56)");

      cachedGradScale = currentScale;
      cachedOceanGrad = oceanGrad;
      cachedLandGrad = landGrad;
      cachedRimShadowGrad = shadowGrad;
    };

    const render = () => {
      if (!alive) return;
      context.clearRect(0, 0, containerWidth, containerHeight);

      const currentScale = projection.scale();
      const scaleFactor = currentScale / radius;
      ensureGradients(currentScale);

      // Solid ocean sphere
      context.save();
      context.beginPath();
      context.arc(cx, cy, currentScale, 0, 2 * Math.PI);
      context.fillStyle = cachedOceanGrad!;
      context.fill();
      context.clip();

      // Solid filled landmasses (no halftone dots, no graticule grid lines)
      if (landFeatures) {
        const features = landFeatures.features;
        context.beginPath();
        for (let i = 0; i < features.length; i++) {
          path(features[i]);
        }
        context.fillStyle = cachedLandGrad!;
        context.fill("nonzero");

        context.strokeStyle = "rgba(190, 220, 252, 0.24)";
        context.lineWidth = Math.max(0.55, 0.85 * scaleFactor);
        context.stroke();
      }

      // Soft sphere shading for architectural depth
      context.fillStyle = cachedRimShadowGrad!;
      context.fillRect(
        cx - currentScale,
        cy - currentScale,
        currentScale * 2,
        currentScale * 2
      );
      context.restore();

      // Crisp clean horizon outline
      context.beginPath();
      context.arc(cx, cy, currentScale, 0, 2 * Math.PI);
      context.strokeStyle = "rgba(176, 214, 252, 0.44)";
      context.lineWidth = Math.max(1.25, 1.75 * scaleFactor);
      context.stroke();
    };

    const loadWorldData = async () => {
      try {
        const data = await fetchWorldLand();
        if (!alive) return;
        landFeatures = data;
        projection.rotate(rotation);
        render();
      } catch {
        // Keep the clean solid navy sphere visible if land geometry cannot be fetched
        if (alive && interactive) {
          setError("Failed to load land map data");
        }
      }
    };

    const tick = (now: number) => {
      rafId = 0;
      if (!alive || !autoRotate || pausedRef.current) return;

      if (!lastDrawMs) lastDrawMs = now;
      const elapsed = now - lastDrawMs;
      if (elapsed >= minFrameMs - 1) {
        const frameScale = Math.min(3, Math.max(0.25, elapsed / (1000 / 60)));
        lastDrawMs = now;
        rotation[0] += rotationSpeed * frameScale;
        projection.rotate(rotation);
        render();
      }

      if (alive && autoRotate && !pausedRef.current) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const startLoop = () => {
      if (!rafId && alive && autoRotate && !pausedRef.current) {
        lastDrawMs = 0;
        rafId = requestAnimationFrame(tick);
      }
    };
    wakeRef.current = startLoop;

    const handleMouseDown = (event: MouseEvent) => {
      if (!interactive) return;
      autoRotate = false;
      const startX = event.clientX;
      const startY = event.clientY;
      const startRotation: [number, number] = [...rotation];

      const handleMouseMove = (moveEvent: MouseEvent) => {
        const sensitivity = 0.5;
        const dx = moveEvent.clientX - startX;
        const dy = moveEvent.clientY - startY;
        rotation[0] = startRotation[0] + dx * sensitivity;
        rotation[1] = Math.max(
          -90,
          Math.min(90, startRotation[1] - dy * sensitivity)
        );
        projection.rotate(rotation);
        render();
      };

      const handleMouseUp = () => {
        document.removeEventListener("mousemove", handleMouseMove);
        document.removeEventListener("mouseup", handleMouseUp);
        setTimeout(() => {
          autoRotate = true;
        }, 10);
      };

      document.addEventListener("mousemove", handleMouseMove);
      document.addEventListener("mouseup", handleMouseUp);
    };

    const handleWheel = (event: WheelEvent) => {
      if (!interactive) return;
      event.preventDefault();
      const sf = event.deltaY > 0 ? 0.9 : 1.1;
      const newRadius = Math.max(
        radius * 0.5,
        Math.min(radius * 3, projection.scale() * sf)
      );
      projection.scale(newRadius);
      render();
    };

    if (interactive) {
      canvas.addEventListener("mousedown", handleMouseDown);
      canvas.addEventListener("wheel", handleWheel, { passive: false });
    }

    projection.rotate(rotation);
    render();
    loadWorldData();
    startLoop();

    return () => {
      alive = false;
      wakeRef.current = null;
      cancelAnimationFrame(rafId);
      if (interactive) {
        canvas.removeEventListener("mousedown", handleMouseDown);
        canvas.removeEventListener("wheel", handleWheel);
      }
    };
  }, [width, height, radiusPx, interactive, rotationSpeed, maxFps, dprCap]);

  useEffect(() => {
    if (!paused) {
      wakeRef.current?.();
    }
  }, [paused]);

  if (error) {
    return (
      <div
        className={`dark flex items-center justify-center bg-card rounded-2xl p-8 ${className}`}
      >
        <div className="text-center">
          <p className="text-destructive font-semibold mb-2">
            Error loading Earth visualization
          </p>
          <p className="text-muted-foreground text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative ${className}`}>
      <canvas
        ref={canvasRef}
        className="block rounded-full"
        style={{ maxWidth: "none" }}
      />
      {interactive && (
        <div className="absolute bottom-4 left-4 text-xs text-muted-foreground px-2 py-1 rounded-md dark bg-neutral-900">
          Drag to rotate · Scroll to zoom
        </div>
      )}
    </div>
  );
}
