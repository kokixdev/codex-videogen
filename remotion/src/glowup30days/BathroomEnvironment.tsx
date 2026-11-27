import React from 'react';
import { interpolate } from 'remotion';

export interface BathroomEnvironmentProps {
  theme?: 'sage_green' | 'navy_slate' | 'classic_emerald';
  showMirror?: boolean;
  showMirrorAura?: boolean;
  auraRotation?: number;
  showVanitySink?: boolean;
  showUnderSinkCabinet?: boolean;
  drawerOpenProgress?: number; // 0 (closed) to 1 (fully open)
  showBathMat?: boolean;
  bathMatX?: number;
  bathMatY?: number;
  frame?: number;
  children?: React.ReactNode;
}

/**
 * =========================================================================
 * MODULAR REUSABLE BATHROOM ENVIRONMENT SUITE
 * Standardized 3-tier grounded architectural environment designed for
 * procedural reuse across all grooming episodes:
 * - Tier 1: Upper Wall, Ceramic Subway Tile Grid & Hollywood Vanity Sconces
 * - Tier 2: Solid Mahogany Beveled Baseboard Horizon Line
 * - Tier 3: Converging Slate Floor Perspective Grid, Bath Mat & Contact Shadows
 * - Vanity Architecture: Carrara Marble Countertop, Swan-Neck Chrome Faucet,
 *   Beveled LED Mirror, Under-sink Cabinet & Sliding Relic Drawer
 * =========================================================================
 */
export const BathroomEnvironment: React.FC<BathroomEnvironmentProps> = ({
  theme = 'sage_green',
  showMirror = true,
  showMirrorAura = false,
  auraRotation = 0,
  showVanitySink = true,
  showUnderSinkCabinet = true,
  drawerOpenProgress = 0,
  showBathMat = true,
  bathMatX = 432,
  bathMatY = 1640,
  frame = 0,
  children,
}) => {
  // Theme color maps
  const themeColors = {
    sage_green: {
      bg: '#0A1810',
      tileTop: '#1E3E2B',
      tileBottom: '#12261A',
      grout: '#0F2117',
      floorDark: '#0B1A13',
      floorLight: '#08140E',
      floorGrout: '#162E23',
    },
    navy_slate: {
      bg: '#07101C',
      tileTop: '#1E293B',
      tileBottom: '#0F172A',
      grout: '#090D16',
      floorDark: '#0B1120',
      floorLight: '#070C18',
      floorGrout: '#1E293B',
    },
    classic_emerald: {
      bg: '#061A12',
      tileTop: '#064E3B',
      tileBottom: '#022C22',
      grout: '#021812',
      floorDark: '#042017',
      floorLight: '#02130E',
      floorGrout: '#064E3B',
    },
  }[theme];

  // Perspective floor rows (Floor Plane: y = 1420 to 1920)
  const floorRows = [
    { y: 1420, h: 50 },
    { y: 1470, h: 70 },
    { y: 1540, h: 95 },
    { y: 1635, h: 125 },
    { y: 1760, h: 160 },
  ];

  // Drawer slide X offset
  const drawerOpenX = interpolate(drawerOpenProgress, [0, 1], [0, 48]);

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        backgroundColor: themeColors.bg,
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
          <linearGradient id="modularWallTileGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={themeColors.tileTop} />
            <stop offset="100%" stopColor={themeColors.tileBottom} />
          </linearGradient>

          {/* Carrara marble countertop gradient */}
          <linearGradient id="modularMarbleCounterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="15%" stopColor="#F8FAFC" />
            <stop offset="85%" stopColor="#E2E8F0" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>

          {/* Polished chrome plumbing gradient */}
          <linearGradient id="modularChromePlumbingGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="25%" stopColor="#E2E8F0" />
            <stop offset="45%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          {/* Mahogany cabinet wood gradient */}
          <linearGradient id="modularMahoganyWoodGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2E1005" />
            <stop offset="20%" stopColor="#451A0A" />
            <stop offset="60%" stopColor="#3B1408" />
            <stop offset="100%" stopColor="#1F0B03" />
          </linearGradient>

          {/* Vanity Mirror Glass Reflection Gradient */}
          <linearGradient id="modularMirrorGlassGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1E3E38" />
            <stop offset="40%" stopColor="#254D46" />
            <stop offset="70%" stopColor="#1B3833" />
            <stop offset="100%" stopColor="#132B27" />
          </linearGradient>

          {/* Level-Up Celestial Sunburst Radial */}
          <radialGradient id="modularCelestialSunburst" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.85" />
            <stop offset="35%" stopColor="#FACC15" stopOpacity="0.45" />
            <stop offset="70%" stopColor="#CA8A04" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#854D0E" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ======================================================== */}
        {/* STAGE 1: TIER 1 - UPPER CERAMIC SUBWAY TILE WALL         */}
        {/* ======================================================== */}
        <g id="tier1-subway-tile-wall">
          <rect x="0" y="0" width="1080" height="1360" fill="url(#modularWallTileGrad)" />

          {/* Mortar Grout Grid (9 Columns x 11 Rows) */}
          {Array.from({ length: 9 }).map((_, c) => (
            <line
              key={`wall-grout-c-${c}`}
              x1={c * 120}
              y1="0"
              x2={c * 120}
              y2="1360"
              stroke={themeColors.grout}
              strokeWidth="2.5"
            />
          ))}
          {Array.from({ length: 11 }).map((_, r) => (
            <line
              key={`wall-grout-r-${r}`}
              x1="0"
              y1={r * 124}
              x2="1080"
              y2={r * 124}
              stroke={themeColors.grout}
              strokeWidth="2.5"
            />
          ))}
        </g>

        {/* ======================================================== */}
        {/* TIER 1B: LUXURY BEVELED VANITY MIRROR                    */}
        {/* ======================================================== */}
        {showMirror && (
          <g id="vanity-mirror-suite">
            {/* Dark Cherry Wood / Mahogany Outer Mirror Frame */}
            <rect x="230" y="120" width="620" height="640" rx="14" fill="#2E1005" stroke="#170802" strokeWidth="5" />
            <rect x="238" y="128" width="604" height="624" rx="10" fill="#3D170A" stroke="#1F0B03" strokeWidth="2" />

            {/* Inner LED Backlight Glow Ring */}
            <rect x="242" y="132" width="596" height="616" rx="8" fill="none" stroke="#38BDF8" strokeWidth="3" opacity="0.65" />

            {/* Reflective Mirror Glass */}
            <rect x="245" y="135" width="590" height="610" rx="8" fill="url(#modularMirrorGlassGrad)" />

            {/* High-Gloss Specular Glare Bars */}
            <polygon points="260,135 320,135 245,340 245,260" fill="#FFFFFF" opacity="0.08" />
            <polygon points="360,135 440,135 245,620 245,500" fill="#FFFFFF" opacity="0.05" />

            {/* Celestial Mirror Level-Up Sunburst */}
            {showMirrorAura && (
              <g id="mirror-level-up-aura">
                <rect x="245" y="135" width="590" height="610" rx="8" fill="url(#modularCelestialSunburst)" opacity="0.4" />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((ang, idx) => (
                  <line
                    key={`ray-${idx}`}
                    x1="540"
                    y1="440"
                    x2={540 + Math.cos(((ang + auraRotation) * Math.PI) / 180) * 320}
                    y2={440 + Math.sin(((ang + auraRotation) * Math.PI) / 180) * 320}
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
        )}

        {/* ======================================================== */}
        {/* STAGE 1: TIER 2 - SOLID MAHOGANY BASEBOARD               */}
        {/* ======================================================== */}
        <g id="tier2-baseboard">
          <rect x="0" y="1360" width="1080" height="60" fill="#1C130D" />
          <line x1="0" y1="1360" x2="1080" y2="1360" stroke="#3D2619" strokeWidth="4" />
          <line x1="0" y1="1380" x2="1080" y2="1380" stroke="#0F0A06" strokeWidth="2" />
          <rect x="0" y="1410" width="1080" height="10" fill="#0A0705" />
        </g>

        {/* ======================================================== */}
        {/* STAGE 1: TIER 3 - CONVERGING PERSPECTIVE FLOOR           */}
        {/* ======================================================== */}
        <g id="tier3-perspective-floor">
          <rect x="0" y="1420" width="1080" height="500" fill={themeColors.floorDark} />
          {floorRows.map((row, idx) => (
            <g key={`floor-row-${idx}`}>
              <rect
                x="0"
                y={row.y}
                width="1080"
                height={row.h}
                fill={idx % 2 === 0 ? themeColors.floorDark : themeColors.floorLight}
              />
              <line x1="0" y1={row.y} x2="1080" y2={row.y} stroke={themeColors.floorGrout} strokeWidth="3" />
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
              stroke={themeColors.floorGrout}
              strokeWidth="2.5"
            />
          ))}

          {/* Deep Navy Memory Foam Bath Mat directly under character */}
          {showBathMat && (
            <g id="bath-mat-group">
              <ellipse cx={bathMatX} cy={bathMatY} rx="340" ry="75" fill="#1E3A8A" stroke="#172554" strokeWidth="6" />
              {/* Ribbed Stitch Lines on Bath Mat */}
              {[-40, -20, 0, 20, 40].map((dy, idx) => (
                <path
                  key={`mat-stitch-${idx}`}
                  d={`M ${bathMatX - 290} ${bathMatY + dy} Q ${bathMatX} ${bathMatY + dy + 18} ${bathMatX + 290} ${bathMatY + dy}`}
                  stroke="#1D4ED8"
                  strokeWidth="2"
                  fill="none"
                  opacity="0.8"
                />
              ))}

              {/* Ambient Occlusion Footprint Soles directly under Crocs */}
              <ellipse cx={bathMatX - 62} cy={bathMatY + 10} rx="65" ry="24" fill="#030712" opacity="0.65" />
              <ellipse cx={bathMatX + 62} cy={bathMatY + 10} rx="65" ry="24" fill="#030712" opacity="0.65" />
            </g>
          )}
        </g>

        {/* ======================================================== */}
        {/* STAGE 1: FULL LUXURY VANITY SINK ARCHITECTURE             */}
        {/* ======================================================== */}
        {showVanitySink && (
          <g id="vanity-sink-suite">
            {/* Carrara Marble Countertop Slab */}
            <rect x="520" y="820" width="560" height="120" rx="8" fill="url(#modularMarbleCounterGrad)" stroke="#64748B" strokeWidth="3" />
            {/* Upper Beveled High-Gloss Shine Line */}
            <line x1="520" y1="822" x2="1080" y2="822" stroke="#FFFFFF" strokeWidth="3.5" />
            {/* Grey Mineral Marble Veins */}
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
              stroke="url(#modularChromePlumbingGrad)"
              strokeWidth="18"
              fill="none"
              strokeLinecap="round"
            />
            {/* Aerator Spout Tip */}
            <rect x="702" y="670" width="16" height="10" rx="2" fill="#E2E8F0" stroke="#475569" strokeWidth="2" />

            {/* Organic Ambient Faucet Water Drip & Basin Ripple */}
            {(() => {
              const dripCycle = frame % 60;
              if (dripCycle < 35) {
                const dropScale = (dripCycle / 35) * 1.0;
                return (
                  <ellipse cx="710" cy={682} rx={2.5 * dropScale} ry={4 * dropScale} fill="#38BDF8" opacity={0.85} />
                );
              } else if (dripCycle < 48) {
                const dropY = 682 + Math.pow((dripCycle - 35) / 13, 2) * 168;
                return (
                  <ellipse cx="710" cy={dropY} rx={2} ry={5} fill="#38BDF8" opacity={0.9} />
                );
              } else {
                const rippleProgress = (dripCycle - 48) / 12;
                const rippleR = rippleProgress * 22;
                return (
                  <ellipse
                    cx="710"
                    cy="852"
                    rx={rippleR}
                    ry={rippleR * 0.35}
                    fill="none"
                    stroke="#38BDF8"
                    strokeWidth={1.8 * (1 - rippleProgress)}
                    opacity={1 - rippleProgress}
                  />
                );
              }
            })()}

            {/* Dual Hot & Cold Cross-Handles */}
            <circle cx="680" cy="820" r="14" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" />
            <text x="680" y="825" textAnchor="middle" fill="#EF4444" fontSize="12" fontWeight="900">H</text>
            <circle cx="840" cy="820" r="14" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" />
            <text x="840" y="825" textAnchor="middle" fill="#3B82F6" fontSize="12" fontWeight="900">C</text>

            {/* Countertop Props: Foaming Soap Dispenser */}
            <rect x="560" y="750" width="45" height="70" rx="8" fill="#10B981" stroke="#047857" strokeWidth="2.5" opacity="0.9" />
            <line x1="582.5" y1="750" x2="582.5" y2="725" stroke="#94A3B8" strokeWidth="4" />
            <path d="M 570,725 L 595,725 L 595,732 L 565,732 Z" fill="#E2E8F0" stroke="#475569" strokeWidth="1.5" />

            {/* Ceramic Tumbler with Toothbrushes & Toothpaste */}
            <rect x="940" y="755" width="48" height="65" rx="6" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2.5" />
            {/* Toothbrush 1 (Blue) */}
            <line x1="952" y1="770" x2="946" y2="710" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
            <rect x="940" y="700" width="12" height="14" rx="2" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
            {/* Toothbrush 2 (Red) */}
            <line x1="970" y1="770" x2="978" y2="715" stroke="#E11D48" strokeWidth="5" strokeLinecap="round" />
            <rect x="972" y="705" width="12" height="14" rx="2" fill="#FFFFFF" stroke="#E11D48" strokeWidth="1.5" />
          </g>
        )}

        {/* ======================================================== */}
        {/* UNDER-SINK CABINET & SLIDING DRAWER                      */}
        {/* ======================================================== */}
        {showUnderSinkCabinet && (
          <g id="under-sink-cabinet">
            <rect x="540" y="940" width="540" height="520" fill="url(#modularMahoganyWoodGrad)" stroke="#1F0B03" strokeWidth="4" />

            {/* Sliding Vanity Drawer */}
            <g id="sliding-vanity-drawer" transform={`translate(${drawerOpenX}, 0)`}>
              <rect x="560" y="960" width="220" height="110" rx="6" fill="#451A0A" stroke="#78350F" strokeWidth="3" />
              <rect x="575" y="975" width="190" height="80" rx="4" fill="#2E1005" stroke="#1F0B03" strokeWidth="2" />
              <circle cx="670" cy="1015" r="12" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
              <circle cx="667" cy="1012" r="3" fill="#FEF08A" />
            </g>

            {/* Cabinet Doors */}
            <g id="cabinet-lower-doors">
              <rect x="560" y="1100" width="230" height="340" fill="#3B1408" stroke="#1F0B03" strokeWidth="3" />
              <rect x="810" y="1100" width="240" height="340" fill="#3B1408" stroke="#1F0B03" strokeWidth="3" />
              <circle cx="770" cy="1270" r="10" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
              <circle cx="830" cy="1270" r="10" fill="#F59E0B" stroke="#B45309" strokeWidth="2" />
            </g>

            {/* Shadow under vanity base */}
            <rect x="520" y="1460" width="560" height="30" fill="#030712" opacity="0.75" />
          </g>
        )}
      </svg>

      {/* Embedded Children Layers */}
      {children}
    </div>
  );
};
