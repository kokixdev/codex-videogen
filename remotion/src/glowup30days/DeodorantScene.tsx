import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export interface DeodorantSceneProps {
  mode?: 'bathroom_cabinet' | 'sink_excavation' | 'old_spice_closeup' | 'chalk_application' | 'mirror_sparkle';
  relativeFrame?: number;
}

export const DeodorantScene: React.FC<DeodorantSceneProps> = ({
  mode = 'bathroom_cabinet',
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

  // Scent & frost particle animations
  const frostOsc = Math.sin(curFrame * 0.2) * 5;
  const frostPulse = (Math.sin(curFrame * 0.15) + 1) / 2;

  // Vanity mirror sparkle animation
  const sparkleScale = 0.8 + Math.sin(curFrame * 0.25) * 0.2;
  const sparkleRot = (curFrame * 3) % 360;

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

          {/* Perspective floor tile gradient */}
          <linearGradient id="floorTileGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#13241A" />
            <stop offset="100%" stopColor="#0A140E" />
          </linearGradient>

          {/* Solid mahogany wood trim gradient */}
          <linearGradient id="mahoganyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5C3A21" />
            <stop offset="30%" stopColor="#3E2010" />
            <stop offset="100%" stopColor="#241107" />
          </linearGradient>

          {/* Vanity mirror reflective glass */}
          <linearGradient id="mirrorGlass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1F3D2F" />
            <stop offset="45%" stopColor="#2E5A44" />
            <stop offset="50%" stopColor="#3D755A" />
            <stop offset="55%" stopColor="#2E5A44" />
            <stop offset="100%" stopColor="#193327" />
          </linearGradient>

          {/* Chrome fixtures */}
          <linearGradient id="chromeFixture" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#64748B" />
            <stop offset="35%" stopColor="#F8FAFC" />
            <stop offset="70%" stopColor="#94A3B8" />
            <stop offset="100%" stopColor="#475569" />
          </linearGradient>

          {/* Marble countertop */}
          <linearGradient id="marbleCounter" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="40%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>

          {/* Plush bath mat navy gradient */}
          <linearGradient id="bathMatNavy" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="40%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#0F2E8A" />
          </linearGradient>

          {/* High-Gloss White Porcelain Gradient for Toilet */}
          <linearGradient id="porcelainGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#CBD5E1" />
            <stop offset="15%" stopColor="#F8FAFC" />
            <stop offset="50%" stopColor="#FFFFFF" />
            <stop offset="85%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
          <linearGradient id="porcelainVertical" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="70%" stopColor="#F1F5F9" />
            <stop offset="100%" stopColor="#CBD5E1" />
          </linearGradient>
          <linearGradient id="toiletWaterGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="50%" stopColor="#3B82F6" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>

          {/* Warm overhead light beam */}
          <linearGradient id="vanityLightCone" x1="0.5" y1="0" x2="0.5" y2="1">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#FDE047" stopOpacity="0.14" />
            <stop offset="80%" stopColor="#FACC15" stopOpacity="0.05" />
            <stop offset="100%" stopColor="#FACC15" stopOpacity="0.0" />
          </linearGradient>

          {/* Luminous Globe Radial Glow */}
          <radialGradient id="globeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFBEB" stopOpacity="1" />
            <stop offset="40%" stopColor="#FEF08A" stopOpacity="0.8" />
            <stop offset="75%" stopColor="#FACC15" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0" />
          </radialGradient>

          {/* Wall ambient occlusion & room lighting */}
          <radialGradient id="roomVignette" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#000000" stopOpacity="0" />
            <stop offset="70%" stopColor="#000000" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#000000" stopOpacity="0.45" />
          </radialGradient>

          {/* Old Spice Stick Colors */}
          <linearGradient id="oldSpiceBody" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="30%" stopColor="#3B82F6" />
            <stop offset="70%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#172554" />
          </linearGradient>
          <linearGradient id="chalkStick" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#E2E8F0" />
            <stop offset="40%" stopColor="#F8FAFC" />
            <stop offset="70%" stopColor="#CBD5E1" />
            <stop offset="100%" stopColor="#94A3B8" />
          </linearGradient>
          <radialGradient id="relicGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FDE047" stopOpacity="0.75" />
            <stop offset="50%" stopColor="#F59E0B" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#D97706" stopOpacity="0.0" />
          </radialGradient>
        </defs>

        {/* ========================================================= */}
        {/* 1. UPPER WALL: RETRO JADE CERAMIC TILES (y = 0 to 1360)  */}
        {/* ========================================================= */}
        <g id="upper-wall">
          {Array.from({ length: tileRows }).map((_, r) =>
            Array.from({ length: tileCols }).map((_, c) => (
              <rect
                key={`wall-${r}-${c}`}
                x={c * 120}
                y={r * 124}
                width="118"
                height="122"
                fill="url(#wallTileGrad)"
                stroke="#0A1810"
                strokeWidth="2.5"
              />
            ))
          )}

          {/* Vanity Overhead Light Bar (Hollywood 4-Globe Bar) */}
          <g id="vanity-light-bar">
            {/* Mounting brass plate */}
            <rect x="220" y="85" width="640" height="28" rx="8" fill="#B45309" stroke="#78350F" strokeWidth="3" />
            <rect x="230" y="91" width="620" height="10" rx="4" fill="#FACC15" opacity="0.6" />

            {/* 4 Frosted Glowing Globes with Rich Ambient Glow */}
            {[300, 460, 620, 780].map((gx, idx) => (
              <g key={`globe-${idx}`} transform={`translate(${gx}, 125)`}>
                {/* Multi-tier Radial Glow Halo */}
                <circle cx="0" cy="0" r="64" fill="url(#globeGlow)" opacity="0.45" />
                <circle cx="0" cy="0" r="32" fill="#FEF08A" opacity="0.35" />
                <circle cx="0" cy="0" r="22" fill="#FFFBEB" stroke="#CA8A04" strokeWidth="2.5" />
                <circle cx="-5" cy="-5" r="7" fill="#FFFFFF" opacity="0.9" />
              </g>
            ))}

            {/* Warm Ambient Light Cone Shining Downward */}
            <polygon
              points="160,140 920,140 1080,1420 0,1420"
              fill="url(#vanityLightCone)"
              style={{ pointerEvents: 'none' }}
            />
          </g>

          {/* Large Vanity Mirror with Wooden Frame (x = 200 to 880, y = 160 to 760) */}
          <g id="vanity-mirror">
            {/* Outer Wood Frame */}
            <rect x="200" y="160" width="680" height="600" rx="20" fill="url(#mahoganyGrad)" stroke="#1F1008" strokeWidth="8" />
            {/* Inner Brass Bevel Rim */}
            <rect x="216" y="176" width="648" height="568" rx="12" fill="none" stroke="#D97706" strokeWidth="3" />
            {/* Mirror Glass Surface */}
            <rect x="222" y="182" width="636" height="556" rx="8" fill="url(#mirrorGlass)" />

            {/* Diagonal Specular Gleam Lines */}
            <polygon points="260,182 340,182 230,738 222,738" fill="#FFFFFF" opacity="0.10" />
            <polygon points="400,182 460,182 280,738 222,738" fill="#FFFFFF" opacity="0.06" />

            {/* Brass Corner Brackets */}
            {[
              { x: 204, y: 164 },
              { x: 844, y: 164 },
              { x: 204, y: 724 },
              { x: 844, y: 724 },
            ].map((pt, idx) => (
              <g key={`bracket-${idx}`} transform={`translate(${pt.x}, ${pt.y})`}>
                <rect x="0" y="0" width="32" height="32" rx="4" fill="#FACC15" stroke="#92400E" strokeWidth="2" />
                <circle cx="16" cy="16" r="3.5" fill="#78350F" />
              </g>
            ))}

            {/* Mode: mirror_sparkle (Scene 5 Level-Up Climax) */}
            {mode === 'mirror_sparkle' && (
              <g id="mirror-level-up-aura">
                {/* Mirror golden aura wash */}
                <rect x="222" y="182" width="636" height="556" rx="8" fill="#FDE047" opacity="0.18" />

                {/* Sparkling 4-point Stars */}
                {[
                  { x: 280, y: 240, s: 1.4 },
                  { x: 800, y: 260, s: 1.2 },
                  { x: 320, y: 680, s: 1.5 },
                  { x: 780, y: 660, s: 1.3 },
                  { x: 540, y: 220, s: 1.6 },
                ].map((st, sidx) => (
                  <g
                    key={`spark-${sidx}`}
                    transform={`translate(${st.x}, ${st.y}) rotate(${sparkleRot}) scale(${st.s * sparkleScale})`}
                  >
                    <path
                      d="M 0,-24 Q 0,0 24,0 Q 0,0 0,24 Q 0,0 -24,0 Q 0,0 0,-24 Z"
                      fill="#FFFFFF"
                      stroke="#FACC15"
                      strokeWidth="2"
                    />
                    <circle cx="0" cy="0" r="5" fill="#FEF08A" />
                  </g>
                ))}

                {/* Level Up Banner Tag */}
                <g transform="translate(540, 260)">
                  <rect x="-140" y="-24" width="280" height="48" rx="14" fill="#15803D" stroke="#86EFAC" strokeWidth="3" />
                  <text
                    x="0"
                    y="8"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="22"
                    fontWeight="900"
                    fontFamily="Arial Black, Impact, sans-serif"
                    letterSpacing="1"
                  >
                    ✨ +4% GLOW-UP! ✨
                  </text>
                </g>
              </g>
            )}
          </g>

          {/* Chrome Towel Ring with Hanging Towel (Far Left Wall: x = 20, y = 820) */}
          <g id="towel-rack" transform="translate(20, 820)">
            {/* Wall mounting plate */}
            <circle cx="30" cy="30" r="18" fill="#64748B" stroke="#1E293B" strokeWidth="3" />
            <circle cx="30" cy="30" r="10" fill="url(#chromeFixture)" />
            {/* Chrome ring */}
            <ellipse cx="30" cy="85" rx="30" ry="42" fill="none" stroke="url(#chromeFixture)" strokeWidth="7" />
            {/* Hanging blue-and-white folded towel */}
            <path
              d="M 10,85 L 50,85 L 54,260 C 54,270 44,275 30,275 C 16,275 6,270 6,260 Z"
              fill="#F8FAFC"
              stroke="#0F172A"
              strokeWidth="4"
            />
            {/* Navy accent stripes */}
            <line x1="8" y1="210" x2="52" y2="210" stroke="#1D4ED8" strokeWidth="5" />
            <line x1="8" y1="230" x2="52" y2="230" stroke="#1D4ED8" strokeWidth="5" />
            {/* Soft towel shadow */}
            <path d="M 28,90 L 32,260" stroke="#CBD5E1" strokeWidth="3.5" fill="none" />
          </g>

          {/* ========================================================= */}
          {/* PORCELAIN TOILET SUITE (Left Wall Staging: x = 10 to 200) */}
          {/* ========================================================= */}
          {mode !== 'sink_excavation' && mode !== 'old_spice_closeup' && (
            <g id="porcelain-toilet-suite">
              {/* Floor Contact Drop Shadow under Toilet Pedestal */}
              <ellipse cx="95" cy="1510" rx="65" ry="22" fill="#000000" opacity="0.75" />

              {/* Toilet Pedestal Base (meets perspective floor at y = 1500) */}
              <path
                d="M 58,1320
                   C 58,1370 66,1440 62,1500
                   L 128,1500
                   C 124,1440 132,1370 132,1320
                   Z"
                fill="url(#porcelainVertical)"
                stroke="#0F172A"
                strokeWidth="4"
              />
              {/* Base Footprint Flange with Silicone Sealant Bead */}
              <ellipse cx="95" cy="1500" rx="40" ry="12" fill="#F1F5F9" stroke="#0F172A" strokeWidth="3" />
              <ellipse cx="95" cy="1502" rx="42" ry="13" fill="none" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.8" />
              {/* Floor Mounting Bolt Caps */}
              <ellipse cx="74" cy="1500" rx="4.5" ry="2.8" fill="#64748B" stroke="#0F172A" strokeWidth="1.5" />
              <ellipse cx="116" cy="1500" rx="4.5" ry="2.8" fill="#64748B" stroke="#0F172A" strokeWidth="1.5" />

              {/* Porcelain Toilet Bowl Body */}
              <path
                d="M 44,1270
                   C 44,1330 58,1360 95,1360
                   C 132,1360 146,1330 146,1270
                   Z"
                fill="url(#porcelainGrad)"
                stroke="#0F172A"
                strokeWidth="4.5"
              />

              {/* Water Basin Interior & Cyan Water Surface */}
              <ellipse cx="95" cy="1272" rx="44" ry="18" fill="url(#toiletWaterGrad)" stroke="#0F172A" strokeWidth="2.5" />
              {/* Water Surface Glint & Caustics */}
              <ellipse cx="90" cy="1270" rx="22" ry="7" fill="#93C5FD" opacity="0.85" />
              <ellipse cx="85" cy="1268" rx="10" ry="3" fill="#FFFFFF" opacity="0.95" />

              {/* Porcelain Toilet Seat Rim */}
              <path
                d="M 38,1268
                   C 38,1248 64,1240 95,1240
                   C 126,1240 152,1248 152,1268
                   C 152,1288 126,1296 95,1296
                   C 64,1296 38,1288 38,1268
                   Z"
                fill="#FFFFFF"
                stroke="#0F172A"
                strokeWidth="4"
              />
              <ellipse cx="95" cy="1268" rx="42" ry="16" fill="none" stroke="#CBD5E1" strokeWidth="3" />

              {/* Raised Toilet Seat Lid Leaning Against Tank */}
              <ellipse cx="95" cy="1195" rx="52" ry="60" fill="url(#porcelainGrad)" stroke="#0F172A" strokeWidth="4.5" />
              <ellipse cx="95" cy="1195" rx="44" ry="52" fill="#FFFFFF" opacity="0.65" />
              {/* Rubber Seat Bumpers */}
              <circle cx="70" cy="1255" r="4.5" fill="#475569" stroke="#0F172A" strokeWidth="1.8" />
              <circle cx="120" cy="1255" r="4.5" fill="#475569" stroke="#0F172A" strokeWidth="1.8" />

              {/* Porcelain Water Tank / Cistern */}
              <rect x="28" y="1030" width="134" height="175" rx="10" fill="url(#porcelainGrad)" stroke="#0F172A" strokeWidth="5" />
              {/* Tank Beveled Lid */}
              <rect x="20" y="1018" width="150" height="24" rx="6" fill="#FFFFFF" stroke="#0F172A" strokeWidth="4" />
              <line x1="24" y1="1024" x2="166" y2="1024" stroke="#E2E8F0" strokeWidth="2.5" />

              {/* Polished Chrome Flush Handle */}
              <g transform="translate(44, 1045)">
                <circle cx="0" cy="0" r="7" fill="#64748B" stroke="#0F172A" strokeWidth="2" />
                <circle cx="0" cy="0" r="4" fill="url(#chromeFixture)" />
                {/* Chrome trip lever */}
                <path d="M 0,0 L -18,12 L -24,8" stroke="url(#chromeFixture)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="-24" cy="8" r="3.5" fill="#FFFFFF" />
              </g>

              {/* Chrome Toilet Paper Holder on Wall (x = 175, y = 1240) */}
              <g id="toilet-paper-dispenser" transform="translate(170, 1220)">
                {/* Wall Bracket */}
                <rect x="0" y="0" width="10" height="40" rx="3" fill="#64748B" stroke="#0F172A" strokeWidth="2" />
                {/* Chrome Horizontal Roller Bar */}
                <rect x="6" y="16" width="36" height="8" rx="3" fill="url(#chromeFixture)" stroke="#0F172A" strokeWidth="2" />
                {/* White Paper Roll (Cylinder) */}
                <ellipse cx="28" cy="20" rx="15" ry="20" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2.5" />
                <ellipse cx="28" cy="20" rx="5.5" ry="8" fill="#E2E8F0" stroke="#64748B" strokeWidth="1.5" />
                {/* Hanging Sheet with Perforation Dotted Line */}
                <path d="M 15,26 L 15,86 Q 26,92 37,86 L 37,26" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
                <line x1="15" y1="55" x2="37" y2="55" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="3 2" />
              </g>

              {/* Rising Translucent Bathroom Steam Wisps */}
              <g id="steam-wisps" opacity="0.35">
                <path
                  d={`M 95,980 Q ${85 + Math.sin(curFrame * 0.1) * 12},920 95,860 Q ${105 - Math.sin(curFrame * 0.1) * 12},800 95,740`}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="8"
                  strokeLinecap="round"
                />
                <path
                  d={`M 140,940 Q ${150 + Math.cos(curFrame * 0.1) * 10},880 140,820 Q ${130 - Math.cos(curFrame * 0.1) * 10},760 140,700`}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              </g>
            </g>
          )}
        </g>

        {/* ========================================================= */}
        {/* 2. ARCHITECTURAL BASEBOARD TRIM (y = 1360 to 1420)        */}
        {/* ========================================================= */}
        <g id="baseboard-molding">
          {/* Top beveled cap lip */}
          <rect x="0" y="1360" width="1080" height="12" fill="#5C3A21" stroke="#1F1008" strokeWidth="1.5" />
          {/* Main upright solid mahogany face */}
          <rect x="0" y="1372" width="1080" height="38" fill="url(#mahoganyGrad)" stroke="#1F1008" strokeWidth="2" />
          {/* Bottom quarter-round shoe molding */}
          <rect x="0" y="1410" width="1080" height="10" fill="#241107" />
          {/* Crisp floor contact shadow line */}
          <rect x="0" y="1420" width="1080" height="8" fill="#050C07" opacity="0.65" />
        </g>

        {/* ========================================================= */}
        {/* 3. TRUE PERSPECTIVE FLOOR PLANE (y = 1420 to 1920)        */}
        {/* ========================================================= */}
        <g id="perspective-floor">
          {/* Horizontal Floor Tile Bands */}
          {floorRows.map((row, idx) => (
            <rect
              key={`floor-band-${idx}`}
              x="0"
              y={row.y}
              width="1080"
              height={row.h}
              fill="url(#floorTileGrad)"
              stroke="#07100B"
              strokeWidth={2 + idx * 0.7}
            />
          ))}

          {/* Converging Perspective Grout Lines (Radiating from Vanishing Point: 540, 1100) */}
          {[-540, -320, -120, 80, 280, 480, 600, 800, 1000, 1200, 1400, 1620].map((bx, idx) => {
            const vpX = 540;
            const vpY = 1100;
            // Intersect with y = 1420
            const tTop = (1420 - vpY) / (1920 - vpY);
            const xTop = vpX + (bx - vpX) * tTop;
            return (
              <line
                key={`grout-${idx}`}
                x1={xTop}
                y1="1420"
                x2={bx}
                y2="1920"
                stroke="#060E08"
                strokeWidth="3.5"
              />
            );
          })}
        </g>

        {/* ========================================================= */}
        {/* 4. PLUSH GROUNDING BATH MAT (Directly Under Marlon's Feet) */}
        {/* ========================================================= */}
        {mode !== 'sink_excavation' && mode !== 'old_spice_closeup' && (
          <g id="grounding-bath-mat" transform="translate(432, 1640)">
            {/* Soft Ambient Contact Shadow Under Mat */}
            <ellipse cx="0" cy="18" rx="360" ry="78" fill="#000000" opacity="0.55" />

            {/* Outer Stitched Perimeter Border Ring */}
            <ellipse cx="0" cy="0" rx="340" ry="74" fill="#0B2364" stroke="#081A48" strokeWidth="6" />

            {/* Main Plush Oval Body */}
            <ellipse cx="0" cy="-2" rx="325" ry="68" fill="url(#bathMatNavy)" />

            {/* Horizontal Memory-Foam Stitch Ribs */}
            {[-38, -20, 0, 20, 38].map((ry, sidx) => (
              <path
                key={`rib-${sidx}`}
                d={`M ${-280 + Math.abs(ry) * 2.2},${ry} Q 0,${ry + 10} ${280 - Math.abs(ry) * 2.2},${ry}`}
                stroke="#3B82F6"
                strokeWidth="2.5"
                fill="none"
                opacity="0.5"
              />
            ))}

            {/* Direct Contact Shadow from Marlon's Dirty Tube Socks & Crocs */}
            <ellipse cx="-72" cy="15" rx="90" ry="24" fill="#051026" opacity="0.75" />
            <ellipse cx="72" cy="15" rx="90" ry="24" fill="#051026" opacity="0.75" />
          </g>
        )}

        {/* ========================================================= */}
        {/* 5. VANITY COUNTER & SINK (Right-Side Staging: 760 to 1080) */}
        {/* ========================================================= */}
        {mode !== 'sink_excavation' && mode !== 'old_spice_closeup' && (
          <g id="side-vanity-station" transform="translate(760, 1160)">
            {/* Wooden Vanity Base Cabinet (Extends to baseboard y = 1420) */}
            <rect x="0" y="60" width="320" height="200" fill="url(#mahoganyGrad)" stroke="#1F1008" strokeWidth="5" />
            {/* Cabinet Drawer Line */}
            <line x1="20" y1="140" x2="320" y2="140" stroke="#1F1008" strokeWidth="3" />
            {/* Brass Pull Handles */}
            <rect x="80" y="90" width="60" height="12" rx="4" fill="#FACC15" stroke="#78350F" strokeWidth="2" />
            <rect x="80" y="170" width="60" height="12" rx="4" fill="#FACC15" stroke="#78350F" strokeWidth="2" />

            {/* Marble Countertop Lip (y = 1160 to 1220) */}
            <rect x="-20" y="0" width="340" height="60" rx="8" fill="url(#marbleCounter)" stroke="#475569" strokeWidth="4" />
            {/* Beveled edge highlight */}
            <line x1="-16" y1="6" x2="316" y2="6" stroke="#FFFFFF" strokeWidth="3" />

            {/* Porcelain Sink Basin Rim */}
            <ellipse cx="120" cy="20" rx="100" ry="22" fill="#F8FAFC" stroke="#64748B" strokeWidth="3.5" />
            <ellipse cx="120" cy="24" rx="85" ry="16" fill="#CBD5E1" opacity="0.6" />

            {/* Chrome Gooseneck Faucet */}
            <path
              d="M 120,10 L 120,-70 C 120,-115 170,-115 170,-75 L 170,-60"
              stroke="url(#chromeFixture)"
              strokeWidth="14"
              fill="none"
              strokeLinecap="round"
            />
            {/* Hot and Cold Dual Handles */}
            <rect x="80" y="-8" width="18" height="18" rx="4" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
            <rect x="142" y="-8" width="18" height="18" rx="4" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="2" />

            {/* Pump Soap Dispenser Bottle */}
            <rect x="250" y="-45" width="28" height="45" rx="6" fill="#047857" stroke="#064E3B" strokeWidth="2.5" />
            <rect x="258" y="-60" width="12" height="15" fill="#CBD5E1" stroke="#334155" strokeWidth="1.5" />
            <path d="M 264,-60 L 244,-60" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />

            {/* Glass Cup with Toothbrush */}
            <rect x="210" y="-35" width="22" height="35" rx="3" fill="#93C5FD" stroke="#3B82F6" strokeWidth="2" opacity="0.75" />
            <line x1="214" y1="-50" x2="222" y2="0" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          </g>
        )}

        {/* ========================================================= */}
        {/* 6. MODE: 'sink_excavation' (Scene 3A Authentic Bathroom Vanity Sink & Open Under-Sink Plumbing)  */}
        {mode === 'sink_excavation' && (
          <g id="full-vanity-sink-excavation" transform="translate(140, 500)">
            {/* ------------------------------------------------------------- */}
            {/* A. FLOOR CONTACT SHADOW UNDER VANITY BASE                    */}
            {/* ------------------------------------------------------------- */}
            <ellipse cx="400" cy="935" rx="430" ry="32" fill="#000000" opacity="0.65" />

            {/* ------------------------------------------------------------- */}
            {/* B. UNDER-SINK CABINET FRAME (Rich Dark Mahogany)             */}
            {/* ------------------------------------------------------------- */}
            <rect x="0" y="0" width="800" height="920" rx="16" fill="url(#mahoganyGrad)" stroke="#170F0A" strokeWidth="8" />
            {/* Dark Mahogany Cabinet Interior Cavity */}
            <rect x="22" y="18" width="756" height="884" rx="10" fill="#120A05" />

            {/* Rear Cabinet Wall Shading */}
            <rect x="26" y="22" width="748" height="876" fill="#1A0D06" opacity="0.9" />

            {/* ------------------------------------------------------------- */}
            {/* C. SWUNG-OPEN DOUBLE CABINET DOORS (Wide Open Perspectives)   */}
            {/* ------------------------------------------------------------- */}
            {/* LEFT CABINET DOOR (Swung wide open to the left on brass hinges) */}
            <g id="left-open-cabinet-door">
              {/* Outer door slab angled in perspective */}
              <path d="M 0,0 L -140,-50 L -140,940 L 0,890 Z" fill="#2E170A" stroke="#170F0A" strokeWidth="6" />
              {/* Inner recessed shaker panel */}
              <path d="M -18,45 L -122,8 L -122,885 L -18,845 Z" fill="#1E0E06" stroke="#170F0A" strokeWidth="3" />
              {/* Polished Brass Pull Handle */}
              <rect x="-116" y="420" width="12" height="60" rx="4" fill="#FACC15" stroke="#78350F" strokeWidth="2" />
              <rect x="-114" y="426" width="8" height="20" rx="2" fill="#FEF08A" />
              {/* Heavy Duty Brass Door Hinges */}
              <rect x="-6" y="60" width="10" height="28" rx="2" fill="#EAB308" stroke="#78350F" strokeWidth="1.8" />
              <rect x="-6" y="790" width="10" height="28" rx="2" fill="#EAB308" stroke="#78350F" strokeWidth="1.8" />
            </g>

            {/* RIGHT CABINET DOOR (Swung wide open to the right on brass hinges) */}
            <g id="right-open-cabinet-door">
              {/* Outer door slab angled in perspective */}
              <path d="M 800,0 L 940,-50 L 940,940 L 800,890 Z" fill="#2E170A" stroke="#170F0A" strokeWidth="6" />
              {/* Inner recessed shaker panel */}
              <path d="M 818,45 L 922,8 L 922,885 L 818,845 Z" fill="#1E0E06" stroke="#170F0A" strokeWidth="3" />
              {/* Polished Brass Pull Handle */}
              <rect x="904" y="420" width="12" height="60" rx="4" fill="#FACC15" stroke="#78350F" strokeWidth="2" />
              <rect x="906" y="426" width="8" height="20" rx="2" fill="#FEF08A" />
              {/* Heavy Duty Brass Door Hinges */}
              <rect x="796" y="60" width="10" height="28" rx="2" fill="#EAB308" stroke="#78350F" strokeWidth="1.8" />
              <rect x="796" y="790" width="10" height="28" rx="2" fill="#EAB308" stroke="#78350F" strokeWidth="1.8" />
            </g>

            {/* ------------------------------------------------------------- */}
            {/* D. UNDER-SINK PLUMBING (Drain, P-Trap & Dual Supply Lines)    */}
            {/* ------------------------------------------------------------- */}
            {/* Hot & Cold Shutoff Angle Valves on Rear Wall */}
            {/* Hot Water Valve (Left) */}
            <g transform="translate(260, 360)">
              <circle cx="0" cy="0" r="16" fill="#64748B" stroke="#1E293B" strokeWidth="2.5" />
              <ellipse cx="0" cy="0" rx="14" ry="7" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2" />
              <text x="0" y="3" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">H</text>
              {/* Braided flexible hose going up to faucet */}
              <path d="M 0,-16 C -10,-80 80,-140 100,-220" stroke="#94A3B8" strokeWidth="8" fill="none" strokeDasharray="4 2" />
            </g>
            {/* Cold Water Valve (Right) */}
            <g transform="translate(540, 360)">
              <circle cx="0" cy="0" r="16" fill="#64748B" stroke="#1E293B" strokeWidth="2.5" />
              <ellipse cx="0" cy="0" rx="14" ry="7" fill="#2563EB" stroke="#1E3A8A" strokeWidth="2" />
              <text x="0" y="3" textAnchor="middle" fill="#FFFFFF" fontSize="8" fontWeight="bold">C</text>
              {/* Braided flexible hose going up to faucet */}
              <path d="M 0,-16 C 10,-80 -80,-140 -100,-220" stroke="#94A3B8" strokeWidth="8" fill="none" strokeDasharray="4 2" />
            </g>

            {/* Chrome Drain Tailpiece Descending from Sink Basin Above */}
            <rect x="382" y="-40" width="36" height="210" fill="url(#chromeFixture)" stroke="#1E293B" strokeWidth="3" />
            {/* Upper slip nut ring */}
            <rect x="372" y="30" width="56" height="18" rx="4" fill="#64748B" stroke="#1E293B" strokeWidth="2.5" />
            {/* Lower compression nut */}
            <rect x="370" y="160" width="60" height="22" rx="4" fill="#64748B" stroke="#1E293B" strokeWidth="2.8" />

            {/* Chrome Curved P-Trap Pipe (U-bend and wall discharge pipe) */}
            <path
              d="M 400,180
                 L 400,290
                 C 400,380 290,380 290,290
                 C 290,220 200,220 160,220
                 L 26,220"
              stroke="url(#chromeFixture)"
              strokeWidth="38"
              fill="none"
              strokeLinecap="round"
            />
            {/* Chrome P-Trap Specular Reflection Line */}
            <path
              d="M 394,185
                 L 394,290
                 C 394,360 300,360 300,290
                 C 300,226 210,226 160,226
                 L 26,226"
              stroke="#FFFFFF"
              strokeWidth="5"
              fill="none"
              strokeLinecap="round"
              opacity="0.8"
            />
            {/* Hex Cleanout Plug at bottom of U-bend */}
            <rect x="335" y="372" width="20" height="15" rx="3" fill="#475569" stroke="#1E293B" strokeWidth="2" />

            {/* ------------------------------------------------------------- */}
            {/* E. UNDER-SINK RELIC SHELF & DUSTY ACCUMULATION                */}
            {/* ------------------------------------------------------------- */}
            {/* Interior Wooden Shelf Slab */}
            <rect x="28" y="680" width="744" height="26" fill="#3B1E0D" stroke="#170F0A" strokeWidth="4" />
            <rect x="28" y="706" width="744" height="190" fill="#140A05" />

            {/* Cobwebs in Upper Corners and around pipe */}
            <path d="M 26,22 Q 95,45 130,150 M 26,75 Q 85,95 105,150" stroke="#94A3B8" strokeWidth="2.2" fill="none" opacity="0.4" />
            <path d="M 774,22 Q 705,45 670,150 M 774,75 Q 715,95 695,150" stroke="#94A3B8" strokeWidth="2.2" fill="none" opacity="0.4" />
            <path d="M 285,340 Q 240,360 220,400" stroke="#94A3B8" strokeWidth="1.8" fill="none" opacity="0.35" />

            {/* Relic 1: Moldy Yellow Cleaning Sponge from 2018 */}
            <g id="sponge-relic" transform="translate(140, 645)">
              <ellipse cx="0" cy="0" rx="55" ry="26" fill="#CA8A04" stroke="#713F12" strokeWidth="4" />
              <circle cx="-25" cy="-7" r="8" fill="#166534" />
              <circle cx="15" cy="5" r="9" fill="#166534" />
              <circle cx="-4" cy="9" r="6" fill="#166534" />
              <circle cx="30" cy="-4" r="5" fill="#166534" />
              <circle cx="5" cy="-22" r="2.5" fill="#1F2937" />
            </g>

            {/* Relic 2: Dusty Old Cleaner Spray Bottle (Yellowed Plastic) */}
            <g id="cleaner-bottle-relic" transform="translate(230, 580)">
              <rect x="-18" y="0" width="36" height="85" rx="8" fill="#FACC15" stroke="#713F12" strokeWidth="3" opacity="0.75" />
              <rect x="-10" y="-18" width="20" height="20" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
              <polygon points="0,-18 -26,-28 -22,-36 12,-32" fill="#FFFFFF" stroke="#475569" strokeWidth="2" />
              <rect x="-14" y="24" width="28" height="35" fill="#E2E8F0" opacity="0.8" />
              <line x1="-10" y1="36" x2="10" y2="36" stroke="#475569" strokeWidth="2" />
              <line x1="-10" y1="46" x2="6" y2="46" stroke="#475569" strokeWidth="2" />
            </g>

            {/* Relic 3: Rusty Heavy Pipe Wrench */}
            <g id="wrench-relic" transform="translate(660, 625) rotate(-35)">
              <rect x="-14" y="-70" width="28" height="140" rx="6" fill="#78350F" stroke="#451A03" strokeWidth="4" />
              <rect x="-24" y="-105" width="48" height="38" rx="6" fill="#92400E" stroke="#451A03" strokeWidth="3" />
              <rect x="-18" y="-95" width="16" height="20" fill="#1C1917" />
            </g>

            {/* ------------------------------------------------------------- */}
            {/* F. THE HERO RELIC: Ancient Obama-Era Old Spice Deodorant Stick */}
            {/* ------------------------------------------------------------- */}
            {curFrame < 87 ? (
              <g id="hero-old-spice-cabinet" transform="translate(420, 600)">
                {/* Radiating Celestial Relic Glow Halo */}
                <circle cx="0" cy="0" r="125" fill="url(#relicGlow)" />

                {/* Pulsing Aura Rings */}
                <circle
                  cx="0"
                  cy="0"
                  r={95 + Math.sin(curFrame * 0.2) * 10}
                  fill="none"
                  stroke="#FDE047"
                  strokeWidth="3"
                  opacity={0.7 + Math.sin(curFrame * 0.2) * 0.3}
                />
                <circle
                  cx="0"
                  cy="0"
                  r={120 + Math.sin(curFrame * 0.25 + 1) * 12}
                  fill="none"
                  stroke="#F59E0B"
                  strokeWidth="2"
                  opacity={0.5 + Math.sin(curFrame * 0.25) * 0.3}
                />

                {/* Blue Old Spice Deodorant Stick Body */}
                <rect x="-28" y="-30" width="56" height="92" rx="10" fill="url(#oldSpiceBody)" stroke="#0F172A" strokeWidth="4" />
                {/* Red Old Spice Center Band */}
                <rect x="-24" y="-12" width="48" height="28" rx="4" fill="#DC2626" />
                {/* White Old Spice Yacht Sail Logo */}
                <polygon points="-8,-4 4,-12 4,6" fill="#FFFFFF" opacity="0.95" />
                <rect x="-9,-12" width="18" height="3" fill="#FFFFFF" opacity="0.95" />

                {/* White Petrified Chalk Tip Protruding (Rock-Hard Petrified Drywall) */}
                <path d="M-22,-30 C-22,-52 22,-52 22,-30 Z" fill="url(#chalkStick)" stroke="#475569" strokeWidth="3.5" />
                {/* Petrified Surface Cracks */}
                <line x1="-10" y1="-42" x2="-3" y2="-36" stroke="#94A3B8" strokeWidth="2.5" />
                <line x1="6" y1="-45" x2="12" y2="-38" stroke="#94A3B8" strokeWidth="2.5" />

                {/* Bottom Turn Wheel Dial */}
                <rect x="-20" y="62" width="40" height="14" rx="3" fill="#0F172A" stroke="#1E293B" strokeWidth="2" />

                {/* Comic Golden Relic Light Beams */}
                {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((ang, aidx) => (
                  <line
                    key={`ray-${aidx}`}
                    x1={Math.cos((ang * Math.PI) / 180) * 60}
                    y1={Math.sin((ang * Math.PI) / 180) * 60}
                    x2={Math.cos((ang * Math.PI) / 180) * (95 + (aidx % 2 === 0 ? 25 : 10))}
                    y2={Math.sin((ang * Math.PI) / 180) * (95 + (aidx % 2 === 0 ? 25 : 10))}
                    stroke="#FDE047"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    opacity={0.85}
                  />
                ))}

                {/* Floating Golden Dust Motes */}
                <circle cx="-50" cy="-65" r="4" fill="#FEF08A" opacity="0.9" />
                <circle cx="55" cy="-45" r="3" fill="#FEF08A" opacity="0.9" />
                <circle cx="-40" cy="50" r="3.5" fill="#FEF08A" opacity="0.9" />
                <circle cx="45" cy="40" r="2.5" fill="#FEF08A" opacity="0.9" />
              </g>
            ) : (
              <g id="empty-relic-spot" transform="translate(420, 600)">
                {/* Faint lingering dust ring on shelf where relic was just unearthed */}
                <ellipse cx="0" cy="40" rx="36" ry="12" fill="none" stroke="#FDE047" strokeWidth="2" strokeDasharray="4 4" opacity="0.5" />
                <circle cx="0" cy="0" r="45" fill="url(#relicGlow)" opacity="0.25" />
                <circle cx="-20" cy="20" r="2.5" fill="#FEF08A" opacity="0.6" />
                <circle cx="20" cy="15" r="2" fill="#FEF08A" opacity="0.6" />
              </g>
            )}

            {/* ------------------------------------------------------------- */}
            {/* G. LUXURY WHITE CARRARA MARBLE COUNTERTOP & SINK FIXTURES     */}
            {/* (Placed firmly ON TOP of the cabinet so it's unmistakably a sink) */}
            {/* ------------------------------------------------------------- */}
            {/* Marble Countertop Slab (Spans across cabinet top, y = -70 to 0) */}
            <rect x="-40" y="-75" width="880" height="80" rx="10" fill="url(#marbleCounter)" stroke="#475569" strokeWidth="5" />
            {/* High-Gloss Beveled Edge Specular Shine Line */}
            <line x1="-34" y1="-68" x2="834" y2="-68" stroke="#FFFFFF" strokeWidth="4" />
            <line x1="-34" y1="-3" x2="834" y2="-3" stroke="#CBD5E1" strokeWidth="2.5" />

            {/* Marble Mineral Veins */}
            <path d="M 40,-65 Q 120,-45 220,-60 Q 280,-70 340,-50" stroke="#94A3B8" strokeWidth="2" fill="none" opacity="0.6" />
            <path d="M 480,-55 Q 560,-70 660,-50 Q 740,-40 820,-60" stroke="#94A3B8" strokeWidth="2" fill="none" opacity="0.6" />

            {/* Porcelain Undermount Sink Basin (Visible on Top of Counter) */}
            <ellipse cx="400" cy="-40" rx="180" ry="32" fill="#F8FAFC" stroke="#64748B" strokeWidth="4" />
            <ellipse cx="400" cy="-35" rx="155" ry="24" fill="#E2E8F0" />
            {/* Chrome Pop-Up Drain Stopper */}
            <circle cx="400" cy="-30" r="14" fill="#94A3B8" stroke="#334155" strokeWidth="2.5" />
            <circle cx="400" cy="-30" r="8" fill="#F1F5F9" />

            {/* Chrome Gooseneck Swan Faucet */}
            <g id="chrome-faucet-assembly">
              {/* Faucet Base Flange */}
              <rect x="382" y="-95" width="36" height="20" rx="4" fill="#64748B" stroke="#1E293B" strokeWidth="3" />
              {/* Gooseneck Pipe curving up and forward over basin */}
              <path
                d="M 400,-95 L 400,-185 C 400,-235 465,-235 465,-180 L 465,-155"
                stroke="url(#chromeFixture)"
                strokeWidth="18"
                fill="none"
                strokeLinecap="round"
              />
              {/* Faucet Highlight */}
              <path
                d="M 397,-95 L 397,-185 C 397,-230 460,-230 460,-180 L 460,-155"
                stroke="#FFFFFF"
                strokeWidth="3.5"
                fill="none"
                strokeLinecap="round"
                opacity="0.85"
              />
              {/* Aerator Spout Tip */}
              <rect x="453" y="-155" width="24" height="12" rx="3" fill="#CBD5E1" stroke="#334155" strokeWidth="2" />

              {/* Dual Cross Handles */}
              {/* Hot Water Handle (Left) */}
              <g transform="translate(325, -88)">
                <rect x="-6" y="-6" width="12" height="12" rx="2" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
                <rect x="-14" y="-3" width="28" height="6" rx="2" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.5" />
                <rect x="-3" y="-14" width="6" height="28" rx="2" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="4" fill="#FFFFFF" />
              </g>
              {/* Cold Water Handle (Right) */}
              <g transform="translate(475, -88)">
                <rect x="-6" y="-6" width="12" height="12" rx="2" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
                <rect x="-14" y="-3" width="28" height="6" rx="2" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="1.5" />
                <rect x="-3" y="-14" width="6" height="28" rx="2" fill="#3B82F6" stroke="#1E3A8A" strokeWidth="1.5" />
                <circle cx="0" cy="0" r="4" fill="#FFFFFF" />
              </g>
            </g>

            {/* Countertop Accoutrements */}
            {/* Left: Foaming Liquid Soap Dispenser */}
            <g id="soap-dispenser-counter" transform="translate(85, -75)">
              <rect x="-16" y="-48" width="32" height="48" rx="8" fill="#10B981" stroke="#065F46" strokeWidth="3" />
              <rect x="-12" y="-44" width="24" height="40" rx="6" fill="#34D399" opacity="0.8" />
              {/* Dispenser Pump Head */}
              <rect x="-8" y="-64" width="16" height="16" rx="3" fill="#E2E8F0" stroke="#334155" strokeWidth="2" />
              <path d="M 0,-64 L -18,-64" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
            </g>

            {/* Right: Toothbrush Tumbler Cup */}
            <g id="toothbrush-tumbler" transform="translate(710, -75)">
              <rect x="-18" y="-42" width="36" height="42" rx="4" fill="#FFFFFF" stroke="#64748B" strokeWidth="3" />
              {/* Red Toothbrush */}
              <line x1="-8" y1="-65" x2="-2" y2="0" stroke="#EF4444" strokeWidth="5" strokeLinecap="round" />
              <rect x="-12" y="-72" width="8" height="14" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="1.5" />
              {/* Teal Toothbrush */}
              <line x1="8" y1="-60" x2="2" y2="0" stroke="#06B6D4" strokeWidth="5" strokeLinecap="round" />
              <rect x="4" y="-68" width="8" height="14" rx="2" fill="#FFFFFF" stroke="#06B6D4" strokeWidth="1.5" />
            </g>
          </g>
        )}

{/* 7. MODE: 'old_spice_closeup' (Scene 3B Macro Relic Shot)   */}
        {/* ========================================================= */}
        {mode === 'old_spice_closeup' && (
          <g id="giant-old-spice" transform="translate(380, 680)">
            {/* Glowing Golden & Cyan Relic Halo */}
            <ellipse cx="160" cy="300" rx="280" ry="360" fill="url(#relicGlow)" opacity="0.65" />

            {/* Main Blue Chassis */}
            <rect x="20" y="160" width="280" height="420" rx="36" fill="url(#oldSpiceBody)" stroke="#0F172A" strokeWidth="9" />

            {/* Red Old Spice Emblem Band */}
            <rect x="36" y="240" width="248" height="120" rx="14" fill="#B91C1C" stroke="#7F1D1D" strokeWidth="5" />
            {/* Gold Accent Lines */}
            <line x1="48" y1="256" x2="272" y2="256" stroke="#FDE047" strokeWidth="3" />
            <line x1="48" y1="344" x2="272" y2="344" stroke="#FDE047" strokeWidth="3" />

            {/* Nautical Yacht Icon */}
            <path d="M 130,300 L 160,265 L 160,305 Z" fill="#FFFFFF" />
            <path d="M 165,275 L 185,300 L 165,300 Z" fill="#FFFFFF" />
            <path d="M 125,308 Q 160,320 195,308 L 190,318 Q 160,328 130,318 Z" fill="#FFFFFF" />

            {/* Typography */}
            <text
              x="160"
              y="420"
              textAnchor="middle"
              fontSize="28"
              fontWeight="900"
              fill="#FFFFFF"
              fontFamily="Arial Black, Impact, sans-serif"
              letterSpacing="2"
            >
              OLD SPICE
            </text>
            <text
              x="160"
              y="455"
              textAnchor="middle"
              fontSize="20"
              fontWeight="800"
              fill="#93C5FD"
              fontFamily="Arial Black, sans-serif"
              letterSpacing="1"
            >
              ARCTIC TIMBER
            </text>
            <text
              x="160"
              y="488"
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
              fill="#FCA5A5"
              fontFamily="sans-serif"
            >
              CIRCA 2017 • DRY AS CHALK
            </text>

            {/* PETRIFIED CHALK TIP (Cracked like drywall) */}
            <path
              d="M 32,160 C 32,70 288,70 288,160 Z"
              fill="url(#chalkStick)"
              stroke="#334155"
              strokeWidth="8"
            />
            {/* Deep Cracks & Fractures in the chalk */}
            <path d="M 120,130 L 145,100 L 140,80" stroke="#475569" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <path d="M 180,140 L 195,110 L 220,105" stroke="#475569" strokeWidth="4.5" fill="none" strokeLinecap="round" />
            <path d="M 80,150 L 95,120 L 75,105" stroke="#475569" strokeWidth="3.5" fill="none" strokeLinecap="round" />

            {/* Frost crystals and lint particles */}
            <circle cx="100" cy="115" r="4.5" fill="#64748B" />
            <circle cx="160" cy="90" r="5" fill="#475569" />
            <circle cx="215" cy="130" r="4" fill="#64748B" />
            <circle cx="140" cy="140" r="3.5" fill="#475569" />

            {/* Bottom Dial Wheel */}
            <rect x="50" y="580" width="220" height="50" rx="12" fill="#0F172A" stroke="#1E293B" strokeWidth="5" />
            <line x1="80" y1="595" x2="80" y2="615" stroke="#334155" strokeWidth="4" />
            <line x1="120" y1="595" x2="120" y2="615" stroke="#334155" strokeWidth="4" />
            <line x1="160" y1="595" x2="160" y2="615" stroke="#334155" strokeWidth="4" />
            <line x1="200" y1="595" x2="200" y2="615" stroke="#334155" strokeWidth="4" />
            <line x1="240" y1="595" x2="240" y2="615" stroke="#334155" strokeWidth="4" />
          </g>
        )}

        {/* ========================================================= */}
        {/* 8. MODE: 'chalk_application' (Scene 4 Frost Blast FX)     */}
        {/* ========================================================= */}
        {mode === 'chalk_application' && (
          <g id="frost-climax-fx">
            {/* Concentric Frost Shockwaves Radiating from Application Point (240, 850) */}
            {[180, 320, 480].map((rad, idx) => (
              <circle
                key={`shock-${idx}`}
                cx="240"
                cy="850"
                r={rad + frostOsc * 3}
                fill="none"
                stroke="#38BDF8"
                strokeWidth={5 - idx}
                opacity={0.45 - idx * 0.12}
              />
            ))}

            {/* Falling Frost Particles & Floating Flakes */}
            {[
              { x: 210, y: 760, s: 6 },
              { x: 260, y: 810, s: 8 },
              { x: 190, y: 890, s: 7 },
              { x: 310, y: 840, s: 5 },
              { x: 160, y: 820, s: 9 },
              { x: 280, y: 920, s: 6 },
            ].map((p, pidx) => (
              <g key={`frost-p-${pidx}`} transform={`translate(${p.x}, ${p.y + frostOsc})`}>
                <polygon points="0,-8 6,-2 8,6 2,8 -6,2 -8,-6" fill="#BAE6FD" opacity="0.85" />
                <circle cx="0" cy="0" r={p.s / 2} fill="#FFFFFF" />
              </g>
            ))}

            {/* The Frozen Fly Dropping Out of the Air (Frames 920+) */}
            {curFrame > 80 && (
              <g
                id="frozen-fly"
                transform={`translate(680, ${780 + Math.min((curFrame - 80) * 16, 500)}) rotate(${
                  (curFrame - 80) * 8
                })`}
              >
                {/* Ice Cube Encasement */}
                <rect
                  x="-22"
                  y="-22"
                  width="44"
                  height="44"
                  rx="8"
                  fill="#7DD3FC"
                  stroke="#0284C7"
                  strokeWidth="3"
                  opacity="0.85"
                />
                <line x1="-16" y1="-16" x2="6" y2="-16" stroke="#FFFFFF" strokeWidth="2.5" />
                {/* Dead Fly Inside */}
                <ellipse cx="0" cy="0" rx="9" ry="6" fill="#18181B" />
                {/* Wing */}
                <ellipse cx="-4" cy="-7" rx="6" ry="3" fill="#E4E4E7" opacity="0.7" />
                {/* X_X Eyes */}
                <text x="5" y="3" fontSize="8" fontWeight="900" fill="#EF4444">
                  x
                </text>
                {/* Frozen Frost Sparkles */}
                <circle cx="14" cy="-14" r="3" fill="#FFFFFF" />
                <circle cx="-14" cy="14" r="2" fill="#FFFFFF" />
              </g>
            )}
          </g>
        )}
      </svg>
    </div>
  );
};
