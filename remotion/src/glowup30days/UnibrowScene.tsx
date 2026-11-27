import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  RustyTweezers,
  VintageScissors,
  HotelSoapBar,
  OpenVanityDrawer,
} from './GroomingProps';

export interface UnibrowSceneProps {
  mode?: 'vanity_main' | 'drawer_excavation' | 'tweezer_macro' | 'pluck_climax' | 'mirror_reflection';
  relativeFrame?: number;
}

export const UnibrowScene: React.FC<UnibrowSceneProps> = ({
  mode = 'vanity_main',
  relativeFrame,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const curFrame = relativeFrame !== undefined ? relativeFrame : frame;

  // Background bathroom tiles (Upper Wall: y = 0 to 1360)
  const tileCols = 9;
  const tileRows = 11;

  // Perspective floor rows (Floor Plane: y = 1420 to 1920)
  const floorRows = [
    { y: 1420, h: 50 },
    { y: 1470, h: 70 },
    { y: 1540, h: 95 },
    { y: 1635, h: 125 },
    { y: 1760, h: 160 },
  ];

  // Dynamic drawer slide animation for excavation
  const drawerSlide = Math.min(1, Math.max(0, (curFrame - 15) / 25));
  const drawerOpenX = interpolate(drawerSlide, [0, 1], [0, 45]);

  // Tweezer vibration & lightning shockwave for climax
  const shockWaveRadius = ((curFrame * 12) % 180);
  const shockWaveOpacity = Math.max(0, 1 - shockWaveRadius / 180);
  const sparkAngle = (curFrame * 15) % 360;

  // Mirror level-up sparkle rotation
  const sparkleScale = 0.8 + Math.sin(curFrame * 0.25) * 0.25;
  const sparkleRot = (curFrame * 4) % 360;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        backgroundColor: '#0A1810',
        overflow: 'hidden',
      }}
    >
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        <defs>
          {/* Wall ceramic tile gradient */}
          <linearGradient id="wallTileGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E3E2B" />
            <stop offset="100%" stopColor="#12261A" />
          </linearGradient>

          {/* Carrara marble countertop gradient */}
          <linearGradient id="marbleCounterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="15%" stopColor="#F8FAFC" />
            <stop offset="85%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>

          {/* Polished chrome plumbing gradient */}
          <linearGradient id="chromePlumbingGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="25%" stopColor="#E2E8F0" />
            <stop offset="45%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          {/* Mahogany cabinet wood gradient */}
          <linearGradient id="mahoganyWoodGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2E1005" />
            <stop offset="20%" stopColor="#451A0A" />
            <stop offset="60%" stopColor="#3B1408" />
            <stop offset="100%" stopColor="#1F0B03" />
          </linearGradient>

          {/* Tweezer steel gradient */}
          <linearGradient id="tweezerSteelGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#475569" />
            <stop offset="35%" stopColor="#94A3B8" />
            <stop offset="65%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          {/* Golden celestial starburst gradient */}
          <radialGradient id="celestialStarburst" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#FACC15" stopOpacity="0.7" />
            <stop offset="80%" stopColor="#CA8A04" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#A16207" stopOpacity="0" />
          </radialGradient>

          {/* High-end reflective mirror glass gradient */}
          <linearGradient id="mirrorGlassGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E3E38" />
            <stop offset="35%" stopColor="#2A524A" />
            <stop offset="70%" stopColor="#21423B" />
            <stop offset="100%" stopColor="#162E28" />
          </linearGradient>
        </defs>

        {/* ======================================================== */}
        {/* STAGE 1: TIER 1 - UPPER WALL & SUBWAY TILES (y = 0-1360) */}
        {/* ======================================================== */}
        <g id="tier1-subway-tiles">
          <rect x="0" y="0" width="1080" height="1360" fill="url(#wallTileGrad)" />
          {Array.from({ length: tileRows }).map((_, r) => {
            const y = r * 124;
            const isOffset = r % 2 === 1;
            return (
              <g key={`trow-${r}`}>
                <line x1="0" y1={y} x2="1080" y2={y} stroke="#0F2117" strokeWidth="3" opacity="0.8" />
                {Array.from({ length: tileCols + 1 }).map((_, c) => {
                  const x = c * 135 - (isOffset ? 67.5 : 0);
                  return (
                    <line
                      key={`tcol-${r}-${c}`}
                      x1={x}
                      y1={y}
                      x2={x}
                      y2={y + 124}
                      stroke="#0F2117"
                      strokeWidth="3"
                      opacity="0.8"
                    />
                  );
                })}
              </g>
            );
          })}
        </g>

        {/* ======================================================== */}
        {/* STAGE 1: LARGE BEVELED LED VANITY MIRROR (y = 120-740)   */}
        {/* ======================================================== */}
        <g id="vanity-mirror-frame">
          {/* Outer Cherry Wood Frame with Mitered Corners */}
          <rect x="220" y="110" width="640" height="660" rx="16" fill="#1C1009" stroke="#3D2619" strokeWidth="6" />
          {/* LED Backlight Halo */}
          <rect x="235" y="125" width="610" height="630" rx="12" fill="#FEF3C7" opacity="0.25" />
          {/* High-Gloss Reflective Mirror Glass */}
          <rect x="245" y="135" width="590" height="610" rx="8" fill="url(#mirrorGlassGrad)" stroke="#38BDF8" strokeWidth="2.5" />
          {/* Beveled Specular Glare Reflections */}
          <path d="M 280,135 L 380,135 L 245,380 L 245,260 Z" fill="#FFFFFF" opacity="0.20" />
          <path d="M 420,135 L 480,135 L 245,540 L 245,460 Z" fill="#FFFFFF" opacity="0.12" />

          {/* Level-Up Celestial Sunburst inside mirror for Beat 5 */}
          {mode === 'mirror_reflection' && (
            <g id="mirror-level-up-aura">
              <rect x="245" y="135" width="590" height="610" rx="8" fill="url(#celestialStarburst)" opacity="0.4" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((ang, idx) => (
                <line
                  key={`ray-${idx}`}
                  x1="540"
                  y1="440"
                  x2={540 + Math.cos((ang + curFrame * 0.5) * Math.PI / 180) * 320}
                  y2={440 + Math.sin((ang + curFrame * 0.5) * Math.PI / 180) * 320}
                  stroke="#FEF08A"
                  strokeWidth="3.5"
                  opacity="0.55"
                />
              ))}
            </g>
          )}

          {/* Hollywood Vanity Sconce Bar Above Mirror */}
          <rect x="280" y="65" width="520" height="24" rx="6" fill="#475569" stroke="#94A3B8" strokeWidth="2" />
          {[340, 440, 540, 640, 740].map((gx, idx) => (
            <g key={`globe-${idx}`}>
              <circle cx={gx} cy={77} r="22" fill="#FFFBEB" stroke="#FDE68A" strokeWidth="2" />
              <circle cx={gx} cy={77} r="28" fill="#FEF08A" opacity="0.25" />
              <circle cx={gx - 6} cy={72} r="5" fill="#FFFFFF" opacity="0.9" />
            </g>
          ))}
        </g>

        {/* ======================================================== */}
        {/* STAGE 1: TIER 2 - SOLID MAHOGANY BASEBOARD (y = 1360-1420) */}
        {/* ======================================================== */}
        <g id="tier2-baseboard">
          <rect x="0" y="1360" width="1080" height="60" fill="#1C130D" />
          <line x1="0" y1="1360" x2="1080" y2="1360" stroke="#3D2619" strokeWidth="4" />
          <line x1="0" y1="1380" x2="1080" y2="1380" stroke="#0F0A06" strokeWidth="2" />
          <rect x="0" y="1410" width="1080" height="10" fill="#0A0705" />
        </g>

        {/* ======================================================== */}
        {/* STAGE 1: TIER 3 - CONVERGING PERSPECTIVE FLOOR (y = 1420-1920) */}
        {/* ======================================================== */}
        <g id="tier3-perspective-floor">
          <rect x="0" y="1420" width="1080" height="500" fill="#0B1A13" />
          {floorRows.map((row, idx) => (
            <g key={`floor-row-${idx}`}>
              <rect x="0" y={row.y} width="1080" height={row.h} fill={idx % 2 === 0 ? '#0B1A13' : '#08140E'} />
              <line x1="0" y1={row.y} x2="1080" y2={row.y} stroke="#162E23" strokeWidth="3" />
            </g>
          ))}
          {/* Converging Grout Perspective Lines (Vanishing Point: 540, 1100) */}
          {[-400, -150, 100, 320, 540, 760, 980, 1230, 1480].map((bx, idx) => (
            <line
              key={`persp-${idx}`}
              x1="540"
              y1="1100"
              x2={bx}
              y2="1920"
              stroke="#162E23"
              strokeWidth="2.5"
            />
          ))}

          {/* Deep Navy Memory Foam Bath Mat directly under Marlon */}
          <ellipse cx="432" cy="1640" rx="340" ry="75" fill="#1E3A8A" stroke="#172554" strokeWidth="6" />
          {/* Ribbed Stitch Lines on Bath Mat */}
          {[-40, -20, 0, 20, 40].map((dy, idx) => (
            <path
              key={`mat-stitch-${idx}`}
              d={`M ${432 - 290} ${1640 + dy} Q 432 ${1640 + dy + 18} ${432 + 290} ${1640 + dy}`}
              stroke="#1D4ED8"
              strokeWidth="2"
              fill="none"
              opacity="0.8"
            />
          ))}

          {/* Ambient Occlusion Footprint Soles directly under Crocs */}
          <ellipse cx="370" cy="1650" rx="65" ry="24" fill="#030712" opacity="0.65" />
          <ellipse cx="494" cy="1650" rx="65" ry="24" fill="#030712" opacity="0.65" />
        </g>

        {/* ======================================================== */}
        {/* STAGE 1: FULL LUXURY VANITY SINK ARCHITECTURE             */}
        {/* ======================================================== */}
        <g id="vanity-sink-suite">
          {/* 1. UPPER COUNTERTOP LEVEL (y = 820 to 940) */}
          {/* Carrara Marble Countertop Slab */}
          <rect x="520" y="820" width="560" height="120" rx="8" fill="url(#marbleCounterGrad)" stroke="#64748B" strokeWidth="3" />
          {/* Upper Beveled High-Gloss Shine Line */}
          <line x1="520" y1="822" x2="1080" y2="822" stroke="#FFFFFF" strokeWidth="3.5" />
          {/* Subtle Grey Mineral Marble Veins */}
          <path d="M 580,820 Q 640,860 690,830 T 780,890" stroke="#CBD5E1" strokeWidth="2" fill="none" opacity="0.75" />
          <path d="M 720,820 Q 810,870 890,840" stroke="#CBD5E1" strokeWidth="2" fill="none" opacity="0.7" />

          {/* Undermount Porcelain Sink Basin */}
          <ellipse cx="760" cy="855" rx="140" ry="32" fill="#E2E8F0" stroke="#94A3B8" strokeWidth="2.5" />
          <ellipse cx="760" cy="860" rx="125" ry="22" fill="#F8FAFC" />
          <circle cx="760" cy="865" r="14" fill="#64748B" stroke="#334155" strokeWidth="2" />
          <circle cx="760" cy="865" r="8" fill="#CBD5E1" />

          {/* Tall Chrome Swan-Neck Gooseneck Faucet */}
          <path
            d="M 760,830 L 760,700 Q 760,630 735,630 Q 710,630 710,670"
            stroke="url(#chromePlumbingGrad)"
            strokeWidth="18"
            fill="none"
            strokeLinecap="round"
          />
          {/* Aerator Spout Tip */}
          <rect x="702" y="670" width="16" height="10" rx="2" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />
          {/* Dual Hot & Cold Cross-Handles */}
          <circle cx="680" cy="820" r="14" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" />
          <text x="680" y="825" textAnchor="middle" fill="#EF4444" fontSize="12" fontWeight="900">H</text>
          <circle cx="840" cy="820" r="14" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" />
          <text x="840" y="825" textAnchor="middle" fill="#3B82F6" fontSize="12" fontWeight="900">C</text>

          {/* Countertop Props */}
          {/* Foaming Green Antibacterial Soap Dispenser */}
          <rect x="560" y="750" width="45" height="70" rx="8" fill="#10B981" stroke="#047857" strokeWidth="2.5" opacity="0.9" />
          <line x1="582.5" y1="750" x2="582.5" y2="725" stroke="#94A3B8" strokeWidth="4" />
          <path d="M 570,725 L 595,725 L 595,732 L 565,732 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />

          {/* Ceramic Tumbler with Toothbrushes & Mint Toothpaste */}
          <rect x="940" y="755" width="48" height="65" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
          {/* Toothbrush 1 (Blue) */}
          <line x1="952" y1="770" x2="946" y2="710" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
          <rect x="940" y="700" width="12" height="14" rx="2" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          {/* Toothbrush 2 (Red) */}
          <line x1="970" y1="770" x2="978" y2="715" stroke="#E11D48" strokeWidth="5" strokeLinecap="round" />
          <rect x="972" y="705" width="12" height="14" rx="2" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.5" />

          {/* 2. UNDER-SINK VANITY CABINET & SLIDING DRAWER (y = 940 to 1480) */}
          <rect x="540" y="940" width="540" height="520" fill="url(#mahoganyWoodGrad)" stroke="#1F0B03" strokeWidth="4" />

          {/* SLIDING VANITY DRAWER (Where the Clinton-era tweezers are excavated) */}
          <g id="sliding-vanity-drawer" transform={`translate(${drawerOpenX}, 0)`}>
            {/* Drawer Face Front */}
            <rect x="560" y="960" width="220" height="110" rx="6" fill="#451A0A" stroke="#78350F" strokeWidth="3" />
            <rect x="575" y="975" width="190" height="80" rx="4" fill="#2E1005" stroke="#1F0B03" strokeWidth="2" />
            {/* Solid Brass Knob */}
            <circle cx="670" cy="1015" r="12" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <circle cx="667" cy="1012" r="3" fill="#FEF08A" />

            {/* If Drawer is Slid Open, Reveal Interior Relics */}
            {mode === 'drawer_excavation' && (
              <g id="drawer-interior-relics">
                <polygon points="560,960 515,980 515,1090 560,1070" fill="#261005" stroke="#1F0B03" strokeWidth="2" />
              </g>
            )}
          </g>

          {/* Under-sink Cabinet Doors & Chrome P-Trap Plumbing */}
          <g id="cabinet-lower-doors">
            <rect x="560" y="1100" width="230" height="340" fill="#3B1408" stroke="#1F0B03" strokeWidth="3" />
            <rect x="810" y="1100" width="240" height="340" fill="#3B1408" stroke="#1F0B03" strokeWidth="3" />
            <circle cx="770" cy="1270" r="10" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            <circle cx="830" cy="1270" r="10" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
          </g>

          {/* Ambient Occlusion shadow under vanity base */}
          <rect x="520" y="1460" width="560" height="30" fill="#030712" opacity="0.75" />
        </g>



        {/* ======================================================== */}
        {/* STAGE 4: CLIMAX & REVELATION FX (Conditional Overlays)   */}
        {/* ======================================================== */}
        {/* A. Pluck Climax: Shockwave & Critical Hit Lightning */}
        {mode === 'pluck_climax' && (
          <g id="pluck-climax-fx">
            {/* Expanding radial shockwave from unibrow bridge (320, 270) */}
            <circle
              cx="432"
              cy="520"
              r={shockWaveRadius}
              fill="none"
              stroke="#EF4444"
              strokeWidth="4"
              opacity={shockWaveOpacity}
            />
            <circle
              cx="432"
              cy="520"
              r={shockWaveRadius * 0.7}
              fill="none"
              stroke="#FACC15"
              strokeWidth="3"
              opacity={shockWaveOpacity}
            />

            {/* Comedic lightning sparks */}
            <g transform={`translate(432, 520) rotate(${sparkAngle})`}>
              <path d="M 0,0 L -30,-45 L -15,-48 L -40,-90" stroke="#FDE047" strokeWidth="4" fill="none" />
              <path d="M 0,0 L 35,-40 L 20,-45 L 45,-85" stroke="#FDE047" strokeWidth="4" fill="none" />
              <path d="M 0,0 L -45,30 L -25,35 L -55,70" stroke="#EF4444" strokeWidth="3.5" fill="none" />
            </g>
          </g>
        )}

        {/* B. Mirror Reflection: Golden Level-Up Celestial Rays */}
        {mode === 'mirror_reflection' && (
          <g id="mirror-level-up-fx" transform="translate(540, 440)">
            <g transform={`rotate(${sparkleRot})`} opacity="0.45">
              {Array.from({ length: 16 }).map((_, i) => (
                <polygon
                  key={`ray-${i}`}
                  points="0,0 -20,-450 20,-450"
                  transform={`rotate(${(i * 360) / 16})`}
                  fill="url(#celestialStarburst)"
                />
              ))}
            </g>
            {/* Level-Up Badge */}
            <g transform={`scale(${sparkleScale})`}>
              <circle cx="0" cy="0" r="90" fill="#047857" stroke="#34D399" strokeWidth="5" />
              <text x="0" y="-10" textAnchor="middle" fill="#FEF08A" fontSize="28" fontWeight="900" fontFamily="Impact">
                GLOW-UP
              </text>
              <text x="0" y="35" textAnchor="middle" fill="#FFFFFF" fontSize="42" fontWeight="900" fontFamily="Impact">
                10%
              </text>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};
