import React from 'react';

export const BedroomScene: React.FC = () => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        overflow: 'hidden',
        zIndex: 0,
      }}
    >
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ width: '100%', height: '100%' }}
      >
        <defs>
          {/* Vertical wallpaper stripe pattern */}
          <pattern
            id="navyStripes"
            width="80"
            height="100"
            patternUnits="userSpaceOnUse"
          >
            <rect width="40" height="100" fill="#1C2844" />
            <rect x="40" width="40" height="100" fill="#25355A" />
          </pattern>
        </defs>

        {/* 1. Striped Wallpaper Wall (top 0 to 1420) */}
        <rect width="1080" height="1420" fill="url(#navyStripes)" />

        {/* 2. Window (Left Wall) */}
        <g id="window" transform="translate(100, 520)">
          {/* Window frame exterior */}
          <rect width="280" height="340" rx="8" fill="#131B2E" stroke="#0F172A" strokeWidth="8" />
          {/* Night sky inside glass */}
          <rect x="12" y="12" width="256" height="316" rx="4" fill="#0B1120" />
          {/* Crescent Moon */}
          <path
            d="M 220,60 A 32,32 0 1,0 240,115 A 24,24 0 1,1 220,60 Z"
            fill="#FEF08A"
          />
          {/* Stars */}
          <circle cx="60" cy="80" r="3" fill="#FFFFFF" opacity="0.8" />
          <circle cx="160" cy="50" r="2.5" fill="#FFFFFF" opacity="0.9" />
          <circle cx="100" cy="180" r="2" fill="#FFFFFF" opacity="0.7" />
          <circle cx="210" cy="220" r="2.5" fill="#FFFFFF" opacity="0.8" />
          <circle cx="50" cy="250" r="2" fill="#FFFFFF" opacity="0.6" />
          {/* Window panes divider cross */}
          <line x1="140" y1="12" x2="140" y2="328" stroke="#131B2E" strokeWidth="8" />
          <line x1="12" y1="170" x2="268" y2="170" stroke="#131B2E" strokeWidth="8" />
        </g>

        {/* 3. Wall Art Posters (Right Wall) */}
        <g id="art-posters" transform="translate(620, 500)">
          {/* Poster 1 (Left): Blue background with yellow circle */}
          <rect x="0" y="70" width="130" height="180" rx="4" fill="#2563EB" stroke="#1E293B" strokeWidth="6" />
          <circle cx="65" cy="160" r="38" fill="#FACC15" />

          {/* Poster 2 (Right): Pink background with yellow triangle */}
          <rect x="160" y="0" width="210" height="300" rx="4" fill="#E11D48" stroke="#1E293B" strokeWidth="8" />
          <polygon points="265,60 195,200 335,200" fill="#FACC15" />
        </g>

        {/* 4. Desk & Computer Setup (Right Side) */}
        <g id="computer-desk" transform="translate(680, 850)">
          {/* Wooden desk table top */}
          <rect x="0" y="270" width="380" height="30" rx="4" fill="#6B4F35" stroke="#38291A" strokeWidth="6" />
          {/* Desk legs */}
          <rect x="20" y="300" width="24" height="280" fill="#4D3723" stroke="#38291A" strokeWidth="5" />
          <rect x="330" y="300" width="24" height="280" fill="#4D3723" stroke="#38291A" strokeWidth="5" />

          {/* Computer Monitor */}
          <g id="monitor" transform="translate(40, 20)">
            {/* Monitor stand base */}
            <rect x="110" y="235" width="80" height="15" rx="3" fill="#334155" stroke="#1E293B" strokeWidth="3" />
            <rect x="140" y="200" width="20" height="38" fill="#475569" stroke="#1E293B" strokeWidth="3" />
            {/* Monitor frame */}
            <rect x="0" y="0" width="300" height="205" rx="8" fill="#0F172A" stroke="#1E293B" strokeWidth="6" />
            {/* Screen display (Green mountains wallpaper) */}
            <rect x="10" y="10" width="280" height="185" rx="4" fill="#0284C7" />
            <polygon points="10,195 90,80 180,195" fill="#16A34A" />
            <polygon points="120,195 210,110 290,195" fill="#22C55E" />
          </g>

          {/* Soda / Energy Drink Can Pyramid */}
          <g id="can-pyramid" transform="translate(100, 110)">
            {/* Bottom Row (3 cans) */}
            <rect x="0" y="100" width="36" height="60" rx="4" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
            <line x1="0" y1="125" x2="36" y2="125" stroke="#FFFFFF" strokeWidth="6" />

            <rect x="42" y="100" width="36" height="60" rx="4" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
            <line x1="42" y1="125" x2="78" y2="125" stroke="#FFFFFF" strokeWidth="6" />

            <rect x="84" y="100" width="36" height="60" rx="4" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
            <line x1="84" y1="125" x2="120" y2="125" stroke="#FFFFFF" strokeWidth="6" />

            {/* Middle Row (2 cans) */}
            <rect x="21" y="42" width="36" height="60" rx="4" fill="#2563EB" stroke="#1E3A8A" strokeWidth="3" />
            <line x1="21" y1="67" x2="57" y2="67" stroke="#FFFFFF" strokeWidth="6" />

            <rect x="63" y="42" width="36" height="60" rx="4" fill="#16A34A" stroke="#14532D" strokeWidth="3" />
            <line x1="63" y1="67" x2="99" y2="67" stroke="#FFFFFF" strokeWidth="6" />

            {/* Top Row (1 can) */}
            <rect x="42" y="-16" width="36" height="60" rx="4" fill="#DC2626" stroke="#7F1D1D" strokeWidth="3" />
            <line x1="42" y1="9" x2="78" y2="9" stroke="#FFFFFF" strokeWidth="6" />
          </g>
        </g>

        {/* 5. Bed (Left Side) */}
        <g id="bed" transform="translate(0, 1140)">
          {/* Bed frame & mattress */}
          <rect x="-40" y="0" width="340" height="300" rx="10" fill="#64748B" stroke="#334155" strokeWidth="6" />
          {/* Blanket crease */}
          <path d="M 0,30 Q 150,50 300,30" stroke="#475569" strokeWidth="5" fill="none" />
          {/* Pillow */}
          <ellipse cx="80" cy="-20" rx="70" ry="32" fill="#CBD5E1" stroke="#475569" strokeWidth="5" />
        </g>

        {/* 6. Messy Floor (Bottom section 1420 to 1920) */}
        <g id="floor">
          <rect y="1420" width="1080" height="500" fill="#4B392B" />
          {/* Floor baseboard divider */}
          <rect y="1412" width="1080" height="16" fill="#271C14" />

          {/* Pizza Box */}
          <g id="pizza-box" transform="translate(740, 1480) rotate(6)">
            {/* Box bottom */}
            <rect width="240" height="110" rx="4" fill="#D97706" stroke="#78350F" strokeWidth="5" />
            <rect x="10" y="10" width="220" height="90" rx="2" fill="#F59E0B" />
            {/* PIZZA text */}
            <text
              x="120"
              y="68"
              fill="#B45309"
              fontSize="34"
              fontWeight="900"
              fontFamily="Impact, sans-serif"
              textAnchor="middle"
              letterSpacing="3"
            >
              PIZZA
            </text>
          </g>

          {/* Scattered Mess & Trash on Floor */}
          {/* Crumpled paper ball */}
          <circle cx="160" cy="1680" r="38" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="4" />
          {/* Dirt & crumbs dots */}
          <circle cx="120" cy="1540" r="7" fill="#F59E0B" />
          <circle cx="190" cy="1630" r="6" fill="#FACC15" />
          <circle cx="100" cy="1800" r="7" fill="#DC2626" />
          <circle cx="780" cy="1820" r="6" fill="#F59E0B" />
          <circle cx="980" cy="1730" r="6" fill="#16A34A" />
        </g>
      </svg>
    </div>
  );
};
