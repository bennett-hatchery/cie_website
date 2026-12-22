import React from "react";

interface BrandIconProps {
  size?: number;
  className?: string;
}

export function Linkedin({ size = 24, className = "" }: BrandIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2005/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect x="2" y="9" width="4" height="12" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export function Twitter({ size = 24, className = "" }: BrandIconProps) {
  // Renders the modern "X" (formerly Twitter) logo with clean stroke matching Lucide style
  return (
    <svg
      xmlns="http://www.w3.org/2005/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M4 22L14 11.5L4 2H8L16 11L20 2H16L11 7.5L20 22H16L8.5 13.5L4 22H8" />
    </svg>
  );
}

export function Instagram({ size = 24, className = "" }: BrandIconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2005/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

