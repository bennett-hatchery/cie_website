import React from "react";
import { cn } from "@/lib/utils";

export interface PulseProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: string;
  size?: number;
}

export function Pulse({ className, color = "bg-[#C41230]", size = 10, ...props }: PulseProps) {
  return (
    <span
      className={cn("relative flex items-center justify-center", className)}
      style={{ width: size, height: size }}
      {...props}
    >
      <span
        className={cn(
          "absolute inline-flex h-full w-full animate-ping rounded-full opacity-75",
          color
        )}
      />
      <span
        className={cn("relative inline-flex rounded-full", color)}
        style={{ width: Math.max(4, size * 0.6), height: Math.max(4, size * 0.6) }}
      />
    </span>
  );
}

export default Pulse;
