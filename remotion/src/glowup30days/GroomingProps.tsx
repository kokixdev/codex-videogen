import React from 'react';

/**
 * =========================================================================
 * REUSABLE GROOMING & BATHROOM ASSETS LIBRARY
 * High-fidelity vector models engineered for procedural reuse across all episodes:
 * - RustyTweezers (Clinton-era kitchen/barbecue tweezers)
 * - VintageScissors (Safety grooming scissors with plastic looped handles)
 * - NailClippers (Chrome lever-action clippers)
 * - HotelSoapBar (Fossilized hotel mini soap bar)
 * - VintagePomadeTube (Crushed metal grooming paste tube)
 * - CottonSwabs (Scattered hygiene swabs)
 * - OpenVanityDrawer (High-detail wooden drawer with clutter & rummaging)
 * =========================================================================
 */

// -------------------------------------------------------------------------
// 1. RUSTY TWEEZERS (Clinton-era Barbecue/Kitchen Tweezers)
// -------------------------------------------------------------------------
export interface RustyTweezersProps {
  width?: number;
  height?: number;
  rotate?: number;
  hasClampedHair?: boolean;
  style?: React.CSSProperties;
}

export const RustyTweezers: React.FC<RustyTweezersProps> = ({
  width = 160,
  height = 320,
  rotate = 0,
  hasClampedHair = true,
  style,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 160 320"
    fill="none"
    style={{ transform: `rotate(${rotate}deg)`, transformOrigin: 'center center', ...style }}
  >
    <defs>
      <linearGradient id="tweezerShankGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="25%" stopColor="#64748B" />
        <stop offset="50%" stopColor="#94A3B8" />
        <stop offset="75%" stopColor="#CBD5E1" />
        <stop offset="100%" stopColor="#1E293B" />
      </linearGradient>
      <linearGradient id="rustPatinaGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#B45309" stopOpacity="0.9" />
        <stop offset="60%" stopColor="#9A3412" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#78350F" stopOpacity="0.85" />
      </linearGradient>
    </defs>

    {/* Top U-Spring Hinge */}
    <path
      d="M 55,20 C 55,5 105,5 105,20 L 100,50 L 60,50 Z"
      fill="url(#tweezerShankGrad)"
      stroke="#0F172A"
      strokeWidth="3.5"
    />
    <ellipse cx="80" cy="18" rx="16" ry="6" fill="#1E293B" />

    {/* Left Tine (Slender tapered steel) */}
    <path
      d="M 60,50 L 68,160 Q 72,240 78,285 L 80,285 L 74,160 L 68,50 Z"
      fill="url(#tweezerShankGrad)"
      stroke="#0F172A"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />

    {/* Right Tine (Slightly misaligned bent tip) */}
    <path
      d="M 100,50 L 92,160 Q 88,240 82,284 L 80,284 L 86,160 L 92,50 Z"
      fill="url(#tweezerShankGrad)"
      stroke="#0F172A"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />

    {/* Grip Traction Ribs / Grooves */}
    {[75, 88, 101, 114, 127].map((ry, idx) => (
      <g key={`tweezer-rib-${idx}`}>
        <line x1="62" y1={ry} x2="68" y2={ry} stroke="#0F172A" strokeWidth="2.5" />
        <line x1="92" y1={ry} x2="98" y2={ry} stroke="#0F172A" strokeWidth="2.5" />
      </g>
    ))}

    {/* Ancient Corrosion & Rust Patches */}
    <ellipse cx="66" cy="115" rx="5" ry="16" fill="url(#rustPatinaGrad)" />
    <ellipse cx="94" cy="140" rx="4" ry="12" fill="url(#rustPatinaGrad)" />
    <circle cx="73" cy="210" r="3.5" fill="#78350F" />
    <circle cx="87" cy="225" r="4" fill="#9A3412" />
    <ellipse cx="79" cy="275" rx="3" ry="7" fill="#B45309" />

    {/* Specular Glint Highlight along left spine */}
    <path d="M 62,55 L 70,160 L 76,260" stroke="#FFFFFF" strokeWidth="2" opacity="0.8" fill="none" />

    {/* Stubborn Clamped Unibrow Hair Root at Tip */}
    {hasClampedHair && (
      <g id="clamped-hair">
        <path
          d="M 80,285 Q 86,298 92,310"
          stroke="#1C140E"
          strokeWidth="3.5"
          strokeLinecap="round"
          fill="none"
        />
        <circle cx="92" cy="310" r="2.2" fill="#451A0A" />
      </g>
    )}
  </svg>
);

// -------------------------------------------------------------------------
// 2. VINTAGE SCISSORS (Safety grooming scissors with orange looped handles)
// -------------------------------------------------------------------------
export interface VintageScissorsProps {
  width?: number;
  height?: number;
  rotate?: number;
  style?: React.CSSProperties;
}

export const VintageScissors: React.FC<VintageScissorsProps> = ({
  width = 160,
  height = 260,
  rotate = 0,
  style,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 160 260"
    fill="none"
    style={{ transform: `rotate(${rotate}deg)`, transformOrigin: 'center center', ...style }}
  >
    {/* Left Blade */}
    <path
      d="M 76,110 L 40,20 Q 42,10 48,15 L 84,110 Z"
      fill="#CBD5E1"
      stroke="#1E293B"
      strokeWidth="3"
    />
    <line x1="42" y1="20" x2="78" y2="108" stroke="#FFFFFF" strokeWidth="2" />

    {/* Right Blade */}
    <path
      d="M 84,110 L 120,20 Q 118,10 112,15 L 76,110 Z"
      fill="#94A3B8"
      stroke="#1E293B"
      strokeWidth="3"
    />

    {/* Central Pivot Screw */}
    <circle cx="80" cy="110" r="7" fill="#64748B" stroke="#0F172A" strokeWidth="2.5" />
    <circle cx="80" cy="110" r="3.5" fill="#E2E8F0" />
    <line x1="77" y1="110" x2="83" y2="110" stroke="#1E293B" strokeWidth="1.5" />

    {/* Left Shank & Plastic Finger Loop Handle */}
    <path d="M 76,110 L 60,170" stroke="#EA580C" strokeWidth="12" strokeLinecap="round" />
    <ellipse cx="50" cy="205" rx="26" ry="34" fill="none" stroke="#EA580C" strokeWidth="12" />
    <ellipse cx="50" cy="205" rx="18" ry="26" fill="none" stroke="#9A3412" strokeWidth="2" />
    <path d="M 35,185 Q 40,175 55,180" stroke="#FDBA74" strokeWidth="3" strokeLinecap="round" fill="none" />

    {/* Right Shank & Plastic Thumb Loop Handle */}
    <path d="M 84,110 L 100,170" stroke="#EA580C" strokeWidth="12" strokeLinecap="round" />
    <ellipse cx="110" cy="205" rx="26" ry="34" fill="none" stroke="#EA580C" strokeWidth="12" />
    <ellipse cx="110" cy="205" rx="18" ry="26" fill="none" stroke="#9A3412" strokeWidth="2" />
    <path d="M 95,185 Q 100,175 115,180" stroke="#FDBA74" strokeWidth="3" strokeLinecap="round" fill="none" />
  </svg>
);

// -------------------------------------------------------------------------
// 3. NAIL CLIPPERS (Chrome lever-action clippers)
// -------------------------------------------------------------------------
export interface NailClippersProps {
  width?: number;
  height?: number;
  rotate?: number;
  style?: React.CSSProperties;
}

export const NailClippers: React.FC<NailClippersProps> = ({
  width = 90,
  height = 190,
  rotate = 0,
  style,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 90 190"
    fill="none"
    style={{ transform: `rotate(${rotate}deg)`, transformOrigin: 'center center', ...style }}
  >
    {/* Base Clipper Body */}
    <path
      d="M 35,170 L 35,30 Q 35,15 45,15 Q 55,15 55,30 L 55,170 Q 45,178 35,170 Z"
      fill="#94A3B8"
      stroke="#1E293B"
      strokeWidth="3"
    />
    {/* Curved Cutting Jaws */}
    <path d="M 35,170 Q 45,182 55,170" stroke="#FFFFFF" strokeWidth="3" fill="none" />

    {/* Top Swinging Lever Arm */}
    <path
      d="M 40,25 L 43,145 Q 45,155 48,145 L 50,25 Z"
      fill="#E2E8F0"
      stroke="#334155"
      strokeWidth="2.5"
    />
    {/* Cross-hatch Grip Pad on Lever */}
    <rect x="42" y="80" width="6" height="40" fill="#CBD5E1" />
    <line x1="42" y1="90" x2="48" y2="90" stroke="#64748B" strokeWidth="1.5" />
    <line x1="42" y1="100" x2="48" y2="100" stroke="#64748B" strokeWidth="1.5" />
    <line x1="42" y1="110" x2="48" y2="110" stroke="#64748B" strokeWidth="1.5" />

    {/* Pivot Pin */}
    <circle cx="45" cy="25" r="4" fill="#475569" stroke="#0F172A" strokeWidth="2" />
  </svg>
);

// -------------------------------------------------------------------------
// 4. HOTEL MINI SOAP BAR (Fossilized dried-up 2019 soap bar)
// -------------------------------------------------------------------------
export interface HotelSoapBarProps {
  width?: number;
  height?: number;
  rotate?: number;
  style?: React.CSSProperties;
}

export const HotelSoapBar: React.FC<HotelSoapBarProps> = ({
  width = 110,
  height = 70,
  rotate = 0,
  style,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 110 70"
    fill="none"
    style={{ transform: `rotate(${rotate}deg)`, transformOrigin: 'center center', ...style }}
  >
    {/* Soap Pillow Body */}
    <rect x="10" y="10" width="90" height="50" rx="18" fill="#A7F3D0" stroke="#047857" strokeWidth="3" />
    <rect x="15" y="14" width="80" height="42" rx="14" fill="#D1FAE5" />
    {/* Embossed Vintage Crown Logo */}
    <path d="M 45,35 L 49,26 L 55,32 L 61,26 L 65,35 Z" fill="#059669" opacity="0.6" />
    {/* Dried Cracks in Soap */}
    <path d="M 28,24 Q 35,28 32,36" stroke="#047857" strokeWidth="1.5" fill="none" opacity="0.7" />
    <path d="M 78,38 Q 72,44 76,50" stroke="#047857" strokeWidth="1.5" fill="none" opacity="0.7" />
    {/* Specular Highlight Sheen */}
    <ellipse cx="40" cy="20" rx="18" ry="5" fill="#FFFFFF" opacity="0.8" />
  </svg>
);

// -------------------------------------------------------------------------
// 5. CRUSHED POMADE / SHAVING CREAM TUBE
// -------------------------------------------------------------------------
export interface VintagePomadeTubeProps {
  width?: number;
  height?: number;
  rotate?: number;
  style?: React.CSSProperties;
}

export const VintagePomadeTube: React.FC<VintagePomadeTubeProps> = ({
  width = 80,
  height = 180,
  rotate = 0,
  style,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 80 180"
    fill="none"
    style={{ transform: `rotate(${rotate}deg)`, transformOrigin: 'center center', ...style }}
  >
    {/* Crushed Foil Tube Body */}
    <path
      d="M 25,30 L 18,120 Q 22,140 15,155 L 65,155 Q 58,140 62,120 L 55,30 Z"
      fill="#38BDF8"
      stroke="#0369A1"
      strokeWidth="3"
    />
    {/* Crimped Metal End */}
    <rect x="12" y="155" width="56" height="12" rx="2" fill="#94A3B8" stroke="#1E293B" strokeWidth="2.5" />
    <line x1="16" y1="161" x2="64" y2="161" stroke="#334155" strokeWidth="2" strokeDasharray="3 3" />
    {/* Plastic Screw Cap */}
    <rect x="30" y="12" width="20" height="18" rx="3" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
    <line x1="33" y1="18" x2="47" y2="18" stroke="#CBD5E1" strokeWidth="1.5" />
    {/* Vintage Label Text */}
    <text x="40" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="bold" fontFamily="sans-serif">
      BRYL-CREAM
    </text>
  </svg>
);

// -------------------------------------------------------------------------
// 6. SCATTERED COTTON SWABS (Q-Tips)
// -------------------------------------------------------------------------
export const CottonSwabs: React.FC<{ x: number; y: number; rotate?: number }> = ({
  x,
  y,
  rotate = 0,
}) => (
  <g transform={`translate(${x}, ${y}) rotate(${rotate})`}>
    <line x1="0" y1="0" x2="55" y2="0" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="0" cy="0" rx="6" ry="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
    <ellipse cx="55" cy="0" rx="6" ry="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
  </g>
);

// -------------------------------------------------------------------------
// 7. HIGH-FIDELITY OPEN VANITY DRAWER WITH REALISTIC CLUTTER
// -------------------------------------------------------------------------
export interface OpenVanityDrawerProps {
  width?: number;
  height?: number;
  rummageOffset?: number; // 0 to 1 animates hand movement & items shifting
  isTweezerGrasped?: boolean;
  style?: React.CSSProperties;
}

export const OpenVanityDrawer: React.FC<OpenVanityDrawerProps> = ({
  width = 840,
  height = 540,
  rummageOffset = 0,
  isTweezerGrasped = false,
  style,
}) => {
  // Clutter items shifting dynamically as Marlon searches
  const shiftX = Math.sin(rummageOffset * Math.PI * 2) * 12;
  const shiftY = Math.cos(rummageOffset * Math.PI * 2) * 8;

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 840 540"
      fill="none"
      style={style}
    >
      <defs>
        {/* Mahogany wood grain exterior */}
        <linearGradient id="drawerMahogany" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#451A0A" />
          <stop offset="50%" stopColor="#2E1005" />
          <stop offset="100%" stopColor="#1C0A03" />
        </linearGradient>

        {/* Oak interior box lining */}
        <linearGradient id="drawerInteriorWood" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2A1810" />
          <stop offset="50%" stopColor="#1E110B" />
          <stop offset="100%" stopColor="#140B07" />
        </linearGradient>

        {/* Dark felt bottom pad */}
        <linearGradient id="drawerFelt" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#0B132B" />
          <stop offset="100%" stopColor="#1C2541" />
        </linearGradient>
      </defs>

      {/* 1. Outer Drawer Cabinet Cavity Depth (Shadow) */}
      <rect x="40" y="20" width="760" height="500" rx="14" fill="#0A0604" stroke="#1F0B03" strokeWidth="6" />

      {/* 2. Slid-Out Wooden Drawer Box (3D Isometric Perspective) */}
      {/* Left Wood Side Plank */}
      <polygon points="60,60 110,120 110,480 60,420" fill="#3D1D10" stroke="#1A0C07" strokeWidth="3" />
      {/* Right Wood Side Plank */}
      <polygon points="780,60 730,120 730,480 780,420" fill="#2E150B" stroke="#1A0C07" strokeWidth="3" />
      {/* Back Wood Plank */}
      <polygon points="60,60 780,60 730,120 110,120" fill="#241008" stroke="#1A0C07" strokeWidth="3" />

      {/* 3. Dark Blue Velvet/Felt Drawer Floor */}
      <polygon points="110,120 730,120 730,480 110,480" fill="url(#drawerFelt)" stroke="#0F172A" strokeWidth="3" />

      {/* Drawer Divider Wooden Slats */}
      <rect x="460" y="120" width="14" height="360" fill="#3D1D10" stroke="#1A0C07" strokeWidth="2" />
      <line x1="110" y1="310" x2="460" y2="310" stroke="#3D1D10" strokeWidth="12" />

      {/* 4. AUTHENTIC BATHROOM & GROOMING CLUTTER SCATTERED INSIDE */}
      {/* Clutter Section A: Vintage Scissors (Lying flat inside left compartment) */}
      <g transform={`translate(${190 + shiftX * 0.4}, ${250 + shiftY * 0.3})`}>
        <VintageScissors width={110} height={170} rotate={72} />
      </g>

      {/* Clutter Section B: Pomade Tube */}
      <g transform={`translate(${330 - shiftX * 0.5}, ${160 - shiftY * 0.4})`}>
        <VintagePomadeTube width={75} height={165} rotate={-18} />
      </g>

      {/* Clutter Section C: Nail Clippers */}
      <g transform={`translate(${170 + shiftX * 0.3}, ${350 + shiftY * 0.5})`}>
        <NailClippers width={75} height={150} rotate={-65} />
      </g>

      {/* Clutter Section D: 2019 Hotel Soap Bar */}
      <g transform={`translate(${310 + shiftX * 0.2}, ${360})`}>
        <HotelSoapBar width={105} height={65} rotate={12} />
      </g>

      {/* Clutter Section E: Scattered Q-tips / Cotton Swabs */}
      <CottonSwabs x={520} y={160} rotate={15} />
      <CottonSwabs x={560} y={190} rotate={-25} />
      <CottonSwabs x={510} y={230} rotate={42} />
      <CottonSwabs x={640} y={170} rotate={-5} />

      {/* Clutter Section F: Loose Bobby Pins & Safety Pins */}
      <path d="M 520,380 C 530,375 580,375 590,380" stroke="#D97706" strokeWidth="3" fill="none" />
      <path d="M 540,410 C 550,405 600,405 610,410" stroke="#94A3B8" strokeWidth="3" fill="none" />
      <circle cx="585" cy="440" r="16" fill="#FACC15" stroke="#854D0E" strokeWidth="3" />
      <text x="585" y="445" textAnchor="middle" fill="#78350F" fontSize="12" fontWeight="bold">25¢</text>

      {/* 5. THE TARGET RELIC: THE RUSTY CLINTON-ERA TWEEZERS */}
      {!isTweezerGrasped && (
        <g id="tweezer-in-drawer" transform={`translate(${540 + shiftX}, ${260 + shiftY})`}>
          {/* Subtle Golden Search Glow on Tweezers */}
          <ellipse cx="60" cy="110" rx="55" ry="90" fill="#FEF08A" opacity={0.25} filter="blur(10px)" />
          <RustyTweezers width={125} height={250} rotate={-12} />
          {/* Floating Search Target Reticle */}
          <circle cx="60" cy="110" r="45" stroke="#FDE047" strokeWidth="2.5" strokeDasharray="6 4" fill="none" opacity="0.8" />
          <text x="60" y="45" textAnchor="middle" fill="#FDE047" fontSize="13" fontWeight="900" fontFamily="sans-serif">
            🎯 TARGET: TWEEZERS
          </text>
        </g>
      )}

      {/* 6. Heavy Mahogany Front Drawer Face Panel */}
      <rect x="50" y="440" width="740" height="90" rx="8" fill="url(#drawerMahogany)" stroke="#1F0B03" strokeWidth="4" />
      <rect x="70" y="455" width="700" height="60" rx="6" fill="#2E1005" stroke="#140602" strokeWidth="2.5" />
      {/* Polished Brass Drawer Pull Handle */}
      <rect x="360" y="470" width="120" height="28" rx="14" fill="#F59E0B" stroke="#78350F" strokeWidth="3" />
      <line x1="380" y1="484" x2="460" y2="484" stroke="#FEF08A" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
};

// -------------------------------------------------------------------------
// 8. SPLAYED TOOTHBRUSH (Crushed Highway-Sweeper Bristles)
// -------------------------------------------------------------------------
export interface SplayedToothbrushProps {
  width?: number;
  height?: number;
  rotate?: number;
  hasFoam?: boolean;
  style?: React.CSSProperties;
}

export const SplayedToothbrush: React.FC<SplayedToothbrushProps> = ({
  width = 100,
  height = 320,
  rotate = 0,
  hasFoam = false,
  style,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 100 320"
    fill="none"
    style={{ transform: `rotate(${rotate}deg)`, transformOrigin: 'center center', ...style }}
  >
    <defs>
      <linearGradient id="brushHandleGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#0284C7" />
        <stop offset="35%" stopColor="#38BDF8" />
        <stop offset="70%" stopColor="#0284C7" />
        <stop offset="100%" stopColor="#0369A1" />
      </linearGradient>
      <linearGradient id="rubberGripGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#1E293B" />
        <stop offset="50%" stopColor="#475569" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
    </defs>

    {/* Long Ergonomic Tapered Handle */}
    <path
      d="M 44,80
         C 42,120 40,180 38,260
         C 38,295 62,295 62,260
         C 60,180 58,120 56,80
         Z"
      fill="url(#brushHandleGrad)"
      stroke="#0C4A6E"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />

    {/* Ergonomic Textured Rubber Thumb Pad */}
    <rect x="42" y="140" width="16" height="55" rx="8" fill="url(#rubberGripGrad)" stroke="#0F172A" strokeWidth="2" />
    {[152, 162, 172, 182].map((gy, idx) => (
      <line key={`grip-${idx}`} x1="45" y1={gy} x2="55" y2={gy} stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
    ))}

    {/* Slender Flexible Neck */}
    <path
      d="M 46,45 L 44,80 L 56,80 L 54,45 Z"
      fill="#BAE6FD"
      stroke="#0284C7"
      strokeWidth="2.5"
      opacity="0.9"
    />

    {/* Toothbrush Head Core Base */}
    <rect x="36" y="15" width="28" height="35" rx="7" fill="#F8FAFC" stroke="#0284C7" strokeWidth="3" />

    {/* CRUSHED SPLAYED BRISTLES (Bent outwards at 90° angles like a street sweeper) */}
    {/* Center Bristle Tuft (crushed blue/white) */}
    <path d="M 40,16 Q 30,-5 20,4" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M 44,16 Q 40,-8 34,2" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M 48,15 Q 50,-10 52,0" stroke="#0284C7" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M 54,16 Q 60,-8 66,2" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
    <path d="M 58,16 Q 70,-5 80,4" stroke="#38BDF8" strokeWidth="3.5" strokeLinecap="round" />

    {/* Wild Splayed Side Tufts (Completely squashed flat) */}
    <path d="M 37,25 Q 15,22 10,32" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
    <path d="M 37,32 Q 18,34 12,42" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
    <path d="M 63,25 Q 85,22 90,32" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
    <path d="M 63,32 Q 82,34 88,42" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />

    {/* Discolored Yellow Tartar Crust at Bristle Base */}
    <ellipse cx="50" cy="18" rx="14" ry="4" fill="#FDE047" opacity="0.65" />

    {/* Frothy Paste Bubble on Bristles (if active) */}
    {hasFoam && (
      <g id="brush-active-foam">
        <ellipse cx="50" cy="0" rx="18" ry="12" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
        <circle cx="44" cy="-3" r="3.5" fill="#FFFFFF" opacity="0.9" />
        <circle cx="56" cy="-2" r="2.5" fill="#FFFFFF" opacity="0.9" />
      </g>
    )}
  </svg>
);

// -------------------------------------------------------------------------
// 9. PETRIFIED TOOTHPASTE (Crushed 2017 Tube with Rubbery Paste Pellet)
// -------------------------------------------------------------------------
export interface PetrifiedToothpasteProps {
  width?: number;
  height?: number;
  rotate?: number;
  hasPellet?: boolean;
  style?: React.CSSProperties;
}

export const PetrifiedToothpaste: React.FC<PetrifiedToothpasteProps> = ({
  width = 120,
  height = 240,
  rotate = 0,
  hasPellet = true,
  style,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 120 240"
    fill="none"
    style={{ transform: `rotate(${rotate}deg)`, transformOrigin: 'center center', ...style }}
  >
    <defs>
      <linearGradient id="pasteTubeGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#0284C7" />
        <stop offset="25%" stopColor="#38BDF8" />
        <stop offset="50%" stopColor="#E0F2FE" />
        <stop offset="75%" stopColor="#0284C7" />
        <stop offset="100%" stopColor="#075985" />
      </linearGradient>
    </defs>

    {/* Crimped Aluminum Bottom End (Wider flat fold) */}
    <rect x="25" y="195" width="70" height="16" rx="3" fill="#64748B" stroke="#334155" strokeWidth="2.5" />
    <line x1="30" y1="203" x2="90" y2="203" stroke="#94A3B8" strokeWidth="2" strokeDasharray="3 3" />

    {/* Severely Squeezed, Crinkled Main Tube Body */}
    <path
      d="M 30,195
         C 28,160 18,120 32,80
         C 38,60 42,50 48,45
         L 72,45
         C 78,50 82,60 88,80
         C 102,120 92,160 90,195
         Z"
      fill="url(#pasteTubeGrad)"
      stroke="#0C4A6E"
      strokeWidth="3.5"
    />

    {/* Creases and Crinkles in Aluminum */}
    <path d="M 32,130 Q 60,145 88,125" stroke="#0369A1" strokeWidth="3" fill="none" />
    <path d="M 28,150 Q 55,160 92,145" stroke="#0369A1" strokeWidth="2.5" fill="none" />
    <path d="M 35,100 Q 60,110 85,95" stroke="#0369A1" strokeWidth="2.5" fill="none" />

    {/* Vintage Retro Label Text */}
    <g transform="translate(60, 115) rotate(-85)">
      <text x="0" y="0" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900" fontFamily="Impact, Arial Black">
        TARTAR-CONTROL
      </text>
      <text x="0" y="12" textAnchor="middle" fill="#FDE047" fontSize="8" fontWeight="bold">
        EST. 2017 • EXTRA MINT
      </text>
    </g>

    {/* Plastic Screw Neck & Threading */}
    <rect x="50" y="28" width="20" height="17" rx="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.5" />
    <line x1="50" y1="34" x2="70" y2="34" stroke="#CBD5E1" strokeWidth="2" />
    <line x1="50" y1="40" x2="70" y2="40" stroke="#CBD5E1" strokeWidth="2" />

    {/* RUBBERY CHALK TOOTHPASTE PELLET POPPING OUT */}
    {hasPellet && (
      <g id="toothpaste-chalk-pellet">
        <path
          d="M 52,28
             C 48,15 48,8 60,6
             C 72,8 72,15 68,28
             Z"
          fill="#38BDF8"
          stroke="#0284C7"
          strokeWidth="2.5"
        />
        {/* Red & White Gel Stripes */}
        <path d="M 56,26 C 54,16 54,10 60,8" stroke="#EF4444" strokeWidth="2" fill="none" />
        <path d="M 64,26 C 66,16 66,10 60,8" stroke="#FFFFFF" strokeWidth="2" fill="none" />
        {/* Cartoon squeak glint */}
        <circle cx="60" cy="12" r="2" fill="#FFFFFF" />
      </g>
    )}
  </svg>
);

// -------------------------------------------------------------------------
// 10. DENTAL FOAM ERUPTION (Volcanic Lather, Flying Tartar & Sparkles)
// -------------------------------------------------------------------------
export interface DentalFoamEruptionProps {
  mouthX?: number;
  mouthY?: number;
  intensity?: number; // 0 to 1
  frame?: number;
}

export const DentalFoamEruption: React.FC<DentalFoamEruptionProps> = ({
  mouthX = 320,
  mouthY = 360,
  intensity = 1,
  frame = 0,
}) => {
  const bubbleScale = 0.8 + Math.sin(frame * 0.4) * 0.25;

  return (
    <g id="dental-foam-eruption" opacity={intensity}>
      {/* Volcanic Blue/White Bubble Clusters around Mouth */}
      {[-24, -12, 0, 14, 26].map((bx, idx) => (
        <circle
          key={`bubble-${idx}`}
          cx={mouthX + bx + Math.sin(frame * 0.3 + idx) * 4}
          cy={mouthY + 8 + (idx % 2 === 0 ? 6 : -4) + Math.cos(frame * 0.3 + idx) * 3}
          r={(9 + (idx % 3) * 4) * bubbleScale}
          fill="#E0F2FE"
          stroke="#38BDF8"
          strokeWidth="2"
        />
      ))}

      {/* Glossy Bubble Highlights */}
      {[-20, 2, 22].map((hx, idx) => (
        <circle key={`highlight-${idx}`} cx={mouthX + hx} cy={mouthY + 6} r="3" fill="#FFFFFF" opacity="0.9" />
      ))}

      {/* Detonating Flying Yellow Tartar Chips */}
      {[0, 1, 2, 3].map((tx) => {
        const chipAngle = ((frame * 15 + tx * 90) * Math.PI) / 180;
        const chipDist = 35 + ((frame * 4 + tx * 20) % 55);
        const cx = mouthX + Math.cos(chipAngle) * chipDist;
        const cy = mouthY + Math.sin(chipAngle) * chipDist;
        return (
          <g key={`tartar-${tx}`}>
            <polygon
              points={`${cx},${cy} ${cx + 7},${cy + 2} ${cx + 4},${cy + 8} ${cx - 2},${cy + 6}`}
              fill="#FDE047"
              stroke="#B45309"
              strokeWidth="1.5"
            />
            {/* Action motion line */}
            <line
              x1={mouthX + Math.cos(chipAngle) * (chipDist - 12)}
              y1={mouthY + Math.sin(chipAngle) * (chipDist - 12)}
              x2={cx}
              y2={cy}
              stroke="#FACC15"
              strokeWidth="2"
              opacity="0.75"
            />
          </g>
        );
      })}

      {/* Clean White Sparkle Stars */}
      {[0, 1, 2].map((sx) => (
        <g
          key={`sparkle-${sx}`}
          transform={`translate(${mouthX - 30 + sx * 30 + Math.sin(frame * 0.2 + sx) * 6}, ${mouthY - 20 + Math.cos(frame * 0.2 + sx) * 5}) rotate(${(frame * 12 + sx * 45) % 360})`}
        >
          <path d="M 0,-8 L 2,-2 L 8,0 L 2,2 L 0,8 L -2,2 L -8,0 L -2,-2 Z" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1" />
        </g>
      ))}
    </g>
  );
};

