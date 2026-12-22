import React from "react";

interface BennovateGlobeFallbackProps {
  className?: string;
}

/**
 * Graceful static Earth fallback for devices without WebGL or while the 3D scene initializes.
 */
export default function BennovateGlobeFallback({
  className = "",
}: BennovateGlobeFallbackProps) {
  return (
    <div
      className={`relative flex items-center justify-center pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Atmospheric outer halo */}
      <div
        className="w-[min(56vw,44dvh)] sm:w-[min(50vw,50dvh)] aspect-square rounded-full relative"
        style={{
          background:
            "radial-gradient(circle at 38% 32%, rgba(92, 168, 245, 0.28) 0%, rgba(11, 52, 118, 0.85) 36%, rgba(4, 15, 38, 0.98) 72%, rgba(2, 6, 16, 1) 100%)",
          boxShadow:
            "0 0 70px rgba(36, 132, 214, 0.32), -14px 10px 44px rgba(166, 28, 49, 0.16), inset -28px -24px 60px rgba(1, 4, 12, 0.92), inset 16px 14px 40px rgba(140, 200, 255, 0.24)",
        }}
      >
        {/* Subtle masked equirectangular continents silhouette */}
        <div
          className="absolute inset-0 rounded-full overflow-hidden opacity-80"
          style={{
            backgroundImage: "url('/assets/Bennovate/textures/earth-albedo-1k.webp')",
            backgroundSize: "200% 100%",
            backgroundPosition: "62% 50%",
            mixBlendMode: "screen",
            maskImage:
              "radial-gradient(circle at 46% 45%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.4) 72%, rgba(0,0,0,0) 98%)",
            WebkitMaskImage:
              "radial-gradient(circle at 46% 45%, rgba(0,0,0,1) 42%, rgba(0,0,0,0.4) 72%, rgba(0,0,0,0) 98%)",
          }}
        />
        {/* Crisp atmospheric rim sheen */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            border: "1px solid rgba(130, 198, 255, 0.28)",
            background:
              "radial-gradient(circle at 32% 24%, rgba(200, 232, 255, 0.16) 0%, transparent 48%)",
          }}
        />
      </div>
    </div>
  );
}
