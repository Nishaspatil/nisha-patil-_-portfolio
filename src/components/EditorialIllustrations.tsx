import React from 'react';

export function HeroVisualCard() {
  return (
    <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-2xl bg-[#172554] p-7 text-white flex flex-col justify-between">
      {/* Subtle geometric analytical grid lines */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        viewBox="0 0 480 420"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id="hero-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#93c5fd" strokeWidth="0.75" />
          </pattern>
        </defs>
        <rect width="480" height="420" fill="url(#hero-grid)" />
      </svg>

      {/* Top quiet header inside the visual composition */}
      <div className="relative z-10 flex items-center justify-between text-xs text-blue-200 tracking-wide">
        <span>Academic Monograph</span>
        <span className="font-mono tabular-nums">2026</span>
      </div>

      {/* Central refined data-analytics line & bar motif */}
      <div className="relative z-10 my-6">
        <svg
          aria-label="Abstract analytical line chart illustration representing Nisha's interest in data analytics"
          role="img"
          viewBox="0 0 420 190"
          className="w-full h-auto"
        >
          {/* Baseline axes */}
          <line x1="20" y1="160" x2="400" y2="160" stroke="#93c5fd" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="20" y1="115" x2="400" y2="115" stroke="#93c5fd" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 5" />
          <line x1="20" y1="70" x2="400" y2="70" stroke="#93c5fd" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 5" />
          <line x1="20" y1="25" x2="400" y2="25" stroke="#93c5fd" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 5" />

          {/* Architectural vertical bars */}
          <rect x="44" y="118" width="26" height="42" rx="4" fill="#93c5fd" fillOpacity="0.24" />
          <rect x="104" y="96" width="26" height="64" rx="4" fill="#93c5fd" fillOpacity="0.32" />
          <rect x="164" y="108" width="26" height="52" rx="4" fill="#93c5fd" fillOpacity="0.28" />
          <rect x="224" y="74" width="26" height="86" rx="4" fill="#93c5fd" fillOpacity="0.45" />
          <rect x="284" y="54" width="26" height="106" rx="4" fill="#93c5fd" fillOpacity="0.62" />
          <rect x="344" y="34" width="26" height="126" rx="4" fill="#dbeafe" fillOpacity="0.92" />

          {/* Clean upward trend polyline */}
          <path
            d="M 57 110 L 117 86 L 177 98 L 237 64 L 297 44 L 357 26"
            fill="none"
            stroke="#ffffff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Data vertices */}
          <circle cx="57" cy="110" r="3.5" fill="#172554" stroke="#ffffff" strokeWidth="1.75" />
          <circle cx="117" cy="86" r="3.5" fill="#172554" stroke="#ffffff" strokeWidth="1.75" />
          <circle cx="177" cy="98" r="3.5" fill="#172554" stroke="#ffffff" strokeWidth="1.75" />
          <circle cx="237" cy="64" r="3.5" fill="#172554" stroke="#ffffff" strokeWidth="1.75" />
          <circle cx="297" cy="44" r="3.5" fill="#172554" stroke="#ffffff" strokeWidth="1.75" />
          <circle cx="357" cy="26" r="4.5" fill="#dbeafe" stroke="#ffffff" strokeWidth="2" />
        </svg>
      </div>

      {/* Bottom caption grounded in Nisha's actual profile */}
      <div className="relative z-10 border-t border-white/15 pt-5 flex flex-col gap-1">
        <p className="font-display text-lg font-semibold tracking-tight text-white">
          Data Analytics &amp; Web Foundations
        </p>
        <p className="text-sm text-blue-200 leading-relaxed">
          Basaveshwar Engineering College, Bagalkot
          <span aria-hidden="true" className="mx-2 text-blue-300/70">·</span>
          CSE Student
        </p>
      </div>
    </div>
  );
}

export function ProjectArtwork({ type }: { type: 'staysphere' | 'portfolio' }) {
  if (type === 'staysphere') {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#eef4ff] border border-blue-100 p-6 flex items-center justify-center">
        {/* Stylized StaySphere UI wireframe composition */}
        <svg
          aria-label="Interface preview illustration for StaySphere travel accommodation platform"
          role="img"
          viewBox="0 0 400 230"
          className="w-full h-full drop-shadow-sm"
        >
          {/* Browser window frame */}
          <rect x="10" y="10" width="380" height="210" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
          {/* Top navigation strip */}
          <rect x="10" y="10" width="380" height="34" rx="12" fill="#172554" />
          <rect x="10" y="30" width="380" height="14" fill="#172554" />
          <text x="28" y="32" fill="#ffffff" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            StaySphere
          </text>
          <rect x="255" y="24" width="32" height="5" rx="2.5" fill="#93c5fd" fillOpacity="0.6" />
          <rect x="297" y="24" width="32" height="5" rx="2.5" fill="#93c5fd" fillOpacity="0.6" />
          <rect x="339" y="21" width="36" height="11" rx="4" fill="#dbeafe" />

          {/* Search bar */}
          <rect x="28" y="60" width="344" height="26" rx="6" fill="#f5f6fa" stroke="#e2e8f0" strokeWidth="1" />
          <rect x="42" y="70" width="90" height="6" rx="3" fill="#94a3b8" fillOpacity="0.6" />
          <rect x="160" y="70" width="60" height="6" rx="3" fill="#94a3b8" fillOpacity="0.4" />
          <rect x="306" y="65" width="58" height="16" rx="4" fill="#172554" />

          {/* Three accommodation cards */}
          <g transform="translate(28, 102)">
            <rect width="106" height="100" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="6" y="6" width="94" height="52" rx="5" fill="#dbeafe" />
            {/* Minimal roof/house silhouette */}
            <path d="M 38 40 L 53 26 L 68 40" fill="none" stroke="#172554" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <rect x="43" y="38" width="20" height="12" rx="1" fill="#172554" fillOpacity="0.2" stroke="#172554" strokeWidth="1.5" />
            <rect x="10" y="67" width="66" height="6" rx="3" fill="#172554" fillOpacity="0.85" />
            <rect x="10" y="79" width="44" height="5" rx="2.5" fill="#94a3b8" fillOpacity="0.65" />
            <rect x="10" y="89" width="30" height="4" rx="2" fill="#93c5fd" />
          </g>

          <g transform="translate(147, 102)">
            <rect width="106" height="100" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="6" y="6" width="94" height="52" rx="5" fill="#c7d2fe" fillOpacity="0.55" />
            {/* Minimal arch/window silhouette */}
            <path d="M 41 48 V 33 A 12 12 0 0 1 65 33 V 48 Z" fill="#172554" fillOpacity="0.18" stroke="#172554" strokeWidth="1.5" />
            <rect x="10" y="67" width="74" height="6" rx="3" fill="#172554" fillOpacity="0.85" />
            <rect x="10" y="79" width="48" height="5" rx="2.5" fill="#94a3b8" fillOpacity="0.65" />
            <rect x="10" y="89" width="34" height="4" rx="2" fill="#93c5fd" />
          </g>

          <g transform="translate(266, 102)">
            <rect width="106" height="100" rx="8" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
            <rect x="6" y="6" width="94" height="52" rx="5" fill="#e0f2fe" />
            {/* Minimal coastal/horizon silhouette */}
            <circle cx="53" cy="27" r="7" fill="#172554" fillOpacity="0.22" />
            <path d="M 24 46 Q 38 38 53 45 T 82 44" fill="none" stroke="#172554" strokeWidth="1.75" strokeLinecap="round" />
            <rect x="10" y="67" width="60" height="6" rx="3" fill="#172554" fillOpacity="0.85" />
            <rect x="10" y="79" width="52" height="5" rx="2.5" fill="#94a3b8" fillOpacity="0.65" />
            <rect x="10" y="89" width="28" height="4" rx="2" fill="#93c5fd" />
          </g>
        </svg>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#eef4ff] border border-blue-100 p-6 flex items-center justify-center">
      {/* Stylized Portfolio Website preview */}
      <svg
        aria-label="Interface preview illustration for Nisha Patil's personal portfolio website"
        role="img"
        viewBox="0 0 400 230"
        className="w-full h-full drop-shadow-sm"
      >
        <rect x="10" y="10" width="380" height="210" rx="12" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1" />
        {/* Navy header bar */}
        <rect x="10" y="10" width="380" height="34" rx="12" fill="#172554" />
        <rect x="10" y="30" width="380" height="14" fill="#172554" />
        <text x="28" y="32" fill="#ffffff" fontSize="11" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Nisha.
        </text>
        <rect x="210" y="24" width="26" height="4" rx="2" fill="#dbeafe" fillOpacity="0.85" />
        <rect x="246" y="24" width="26" height="4" rx="2" fill="#93c5fd" fillOpacity="0.55" />
        <rect x="282" y="24" width="26" height="4" rx="2" fill="#93c5fd" fillOpacity="0.55" />
        <rect x="318" y="24" width="26" height="4" rx="2" fill="#93c5fd" fillOpacity="0.55" />

        {/* Split hero block */}
        <rect x="28" y="58" width="344" height="84" rx="8" fill="#dbeafe" fillOpacity="0.65" />
        <rect x="46" y="75" width="52" height="5" rx="2.5" fill="#1e3a8a" fillOpacity="0.45" />
        <rect x="46" y="88" width="136" height="14" rx="4" fill="#172554" />
        <rect x="46" y="110" width="160" height="5" rx="2.5" fill="#1e293b" fillOpacity="0.35" />
        <rect x="46" y="121" width="110" height="5" rx="2.5" fill="#1e293b" fillOpacity="0.25" />
        <rect x="244" y="70" width="110" height="60" rx="6" fill="#172554" />
        <path d="M 258 114 L 278 98 L 298 106 L 318 86 L 340 78" fill="none" stroke="#93c5fd" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        {/* Skills row miniature */}
        <text x="28" y="164" fill="#172554" fontSize="9.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Skills &amp; Projects
        </text>
        <g transform="translate(28, 174)">
          <rect x="0" y="0" width="51" height="30" rx="5" fill="#f5f6fa" stroke="#e2e8f0" strokeWidth="1" />
          <rect x="59" y="0" width="51" height="30" rx="5" fill="#f5f6fa" stroke="#e2e8f0" strokeWidth="1" />
          <rect x="118" y="0" width="51" height="30" rx="5" fill="#f5f6fa" stroke="#e2e8f0" strokeWidth="1" />
          <rect x="177" y="0" width="51" height="30" rx="5" fill="#f5f6fa" stroke="#e2e8f0" strokeWidth="1" />
          <rect x="236" y="0" width="51" height="30" rx="5" fill="#f5f6fa" stroke="#e2e8f0" strokeWidth="1" />
          <rect x="295" y="0" width="49" height="30" rx="5" fill="#f5f6fa" stroke="#e2e8f0" strokeWidth="1" />
          <rect x="13" y="12" width="25" height="5" rx="2.5" fill="#172554" fillOpacity="0.65" />
          <rect x="72" y="12" width="25" height="5" rx="2.5" fill="#172554" fillOpacity="0.65" />
          <rect x="131" y="12" width="25" height="5" rx="2.5" fill="#172554" fillOpacity="0.65" />
          <rect x="190" y="12" width="25" height="5" rx="2.5" fill="#172554" fillOpacity="0.65" />
          <rect x="249" y="12" width="25" height="5" rx="2.5" fill="#172554" fillOpacity="0.65" />
          <rect x="308" y="12" width="23" height="5" rx="2.5" fill="#172554" fillOpacity="0.65" />
        </g>
      </svg>
    </div>
  );
}
