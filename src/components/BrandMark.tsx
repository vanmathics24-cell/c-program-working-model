import React from "react";

/**
 * Minimalist C-monogram emblem: an open typographic 'C' housing
 * delicate teal converging strokes inside its opening that quietly form a 'V'.
 */
export function BrandMark({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="2"
        width="36"
        height="36"
        rx="10"
        fill="#1E2438"
        stroke="#0F766E"
        strokeWidth="1.25"
      />
      {/* Crisp typographic C arc */}
      <path
        d="M25.5 13.2C23.7 11.5 21.3 10.6 18.6 10.6C13.3 10.6 9.5 14.5 9.5 20C9.5 25.5 13.3 29.4 18.6 29.4C21.3 29.4 23.7 28.5 25.5 26.8"
        stroke="#F8FAFC"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Delicate subtle V notch tucked inside the C opening */}
      <path
        d="M21 16.5L25.2 23.8L29.4 16.5"
        stroke="#2DD4BF"
        strokeOpacity="0.65"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
