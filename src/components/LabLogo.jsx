import React from 'react';

/** Monogram mark for Research Lab */
export default function LabLogo({ size = 32, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={className}
      aria-hidden
      focusable="false"
    >
      <defs>
        <linearGradient id="labLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="100%" stopColor="#0d9488" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="38" height="38" rx="11" fill="url(#labLogoGrad)" />
      <text
        x="20"
        y="25"
        textAnchor="middle"
        fill="#0f172a"
        fontSize="13"
        fontWeight="800"
        fontFamily="system-ui, sans-serif"
        letterSpacing="-0.02em"
      >
        RL
      </text>
    </svg>
  );
}
