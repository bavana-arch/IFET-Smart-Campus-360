import React from 'react';

/**
 * Official-inspired IFET College of Engineering emblem preserving IFET's royal blue,
 * crisp white, and academic gold identity, styled cleanly for the Light Theme.
 */
export function IfetLogo({ size = 44, showText = true, subtitle = 'Autonomous • Villupuram' }) {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div
        className="relative flex items-center justify-center rounded-xl bg-gradient-to-br from-[#0A224E] via-[#0F3D91] to-[#1E64D8] p-1.5 ring-1 ring-blue-900/15 shadow-md"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 64 64"
          className="w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-label="IFET College of Engineering Crest"
        >
          <path
            d="M32 4L54 12V30C54 44.5 44.2 55.3 32 60C19.8 55.3 10 44.5 10 30V12L32 4Z"
            fill="#0A2458"
            stroke="#EAB308"
            strokeWidth="2.4"
          />
          <circle cx="32" cy="29" r="14" stroke="#7DD3FC" strokeWidth="1.6" strokeDasharray="4 2.5" />
          <path
            d="M21 35C24.5 33.2 28.5 33.2 32 35.5C35.5 33.2 39.5 33.2 43 35V24.5C39.5 22.8 35.5 22.8 32 25C28.5 22.8 24.5 22.8 21 24.5V35Z"
            fill="#FFFFFF"
            fillOpacity="0.96"
          />
          <path d="M32 25V35.5" stroke="#0F3D91" strokeWidth="1.8" />
          <path d="M32 13L34.4 18.2L32 21L29.6 18.2L32 13Z" fill="#EAB308" />
          <rect x="18" y="42" width="28" height="9" rx="2" fill="#EAB308" />
          <text
            x="32"
            y="48.5"
            textAnchor="middle"
            fill="#0A224E"
            fontSize="7.2"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
            letterSpacing="0.8"
          >
            IFET
          </text>
        </svg>
      </div>

      {showText && (
        <div className="leading-tight">
          <div className="flex items-center gap-2">
            <span className="font-display font-extrabold tracking-tight text-[#0A224E] text-base sm:text-lg">
              IFET
            </span>
            <span className="hidden sm:inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-800 ring-1 ring-amber-300">
              Code 1408
            </span>
          </div>
          <p className="text-[11px] sm:text-xs font-medium text-slate-600">{subtitle}</p>
        </div>
      )}
    </div>
  );
}
