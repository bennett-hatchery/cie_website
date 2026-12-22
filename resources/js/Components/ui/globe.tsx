"use client";
import * as React from "react";
import { cn } from "@/lib/utils";
import { SVG_GLOBE_PATH } from "@/Components/ui/globe-utils/svg-globe-path";

interface GlobePinProps extends React.ComponentProps<"g"> {
  x: number;
  y: number;
}

export function GlobeGlow({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "absolute inset-0 rounded-full blur-3xl pointer-events-none",
        className,
      )}
      {...props}
    />
  );
}

export function GlobeSvg({
  className,
  children,
  ...props
}: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 1259 477"
      className={cn("size-full", className)}
      preserveAspectRatio="xMidYMid meet"
      {...props}
    >
      {/* World Map vector adapts cleanly between light and dark mode */}
      <path
        d={SVG_GLOBE_PATH.p15b69c00}
        fillRule="evenodd"
        clipRule="evenodd"
        className="fill-black/85 dark:fill-zinc-200/80 transition-colors duration-300"
      />

      {children}
    </svg>
  );
}

export function Globe({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn(
        "relative flex aspect-2/1 w-full items-center justify-center",
        className,
      )}
      {...props}
    />
  );
}

export function GlobePin({ x, y, ...props }: GlobePinProps) {
  return (
    <g {...props}>
      <circle cx={x} cy={y} r="4" className="fill-[#C41230]" />
      <circle cx={x} cy={y} r="12" className="fill-[#C41230]/25 animate-pulse" />
    </g>
  );
}

export default Globe;
