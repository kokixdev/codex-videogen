import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

interface BathroomShowerSceneProps {
  mode?: 'tub_standoff' | 'undress' | 'shower_ledge' | 'shower_stream' | 'mirror_wipe' | 'fan_closeup';
  waterOn?: boolean;
  wipeProgress?: number; // 0 to 1 for mirror wipe
  fanState?: 'running' | 'wheezing' | 'dead';
}

export const BathroomShowerScene: React.FC<BathroomShowerSceneProps> = ({
  mode = 'tub_standoff',
  waterOn = false,
  wipeProgress = 0,
  fanState = 'running',
}) => {
  const frame = useCurrentFrame();

  // Fan dynamics
  const isFanDead = fanState === 'dead';
  const isFanWheezing = fanState === 'wheezing';
  const fanRotation = isFanDead
    ? 42
    : isFanWheezing
    ? (frame * 6 + Math.sin(frame * 2.0) * 15) % 360
    : (frame * 22) % 360;

  const fanVibe = isFanDead ? 0 : isFanWheezing ? Math.sin(frame * 2.5) * 5 : Math.sin(frame * 1.5) * 1.5;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#0F172A',
        overflow: 'hidden',
      }}
    >
      {/* 1. RETRO GREEN TILED BATHROOM WALL BACKGROUND */}
      <svg
        width="1080"
        height="1920"
        viewBox="0 0 1080 1920"
        style={{ position: 'absolute', top: 0, left: 0 }}
      >
        <defs>
          {/* Tile Pattern */}
          <pattern id="greenTiles" width="90" height="90" patternUnits="userSpaceOnUse">
            <rect width="90" height="90" fill="#0F4C47" stroke="#042F2E" strokeWidth="3" />
            {/* Tile surface highlight */}
            <rect x="3" y="3" width="84" height="22" fill="#14B8A6" opacity="0.12" />
            <rect x="3" y="3" width="22" height="84" fill="#14B8A6" opacity="0.08" />
          </pattern>

          {/* Floor Tile Pattern */}
          <pattern id="floorTiles" width="120" height="60" patternUnits="userSpaceOnUse">
            <rect width="120" height="60" fill="#334155" stroke="#1E293B" strokeWidth="4" />
            <path d="M 0,0 L 120,60" stroke="#0F172A" strokeWidth="2" opacity="0.4" />
          </pattern>

          {/* Overhead warm lamp glow */}
          <radialGradient id="lampGlow" cx="50%" cy="15%" r="70%">
            <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.4" />
            <stop offset="45%" stopColor="#CA8A04" stopOpacity="0.15" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="0.85" />
          </radialGradient>

          {/* Irish Spring Soap Gradient */}
          <linearGradient id="irishSpringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#34D399" />
            <stop offset="40%" stopColor="#059669" />
            <stop offset="100%" stopColor="#064E3B" />
          </linearGradient>

          {/* Motor oil bottle gradient */}
          <linearGradient id="motorOilRed" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#EF4444" />
            <stop offset="50%" stopColor="#DC2626" />
            <stop offset="100%" stopColor="#991B1B" />
          </linearGradient>
        </defs>

        {/* Walls */}
        <rect x="0" y="0" width="1080" height="1520" fill="url(#greenTiles)" />

        {/* Floor */}
        <rect x="0" y="1520" width="1080" height="400" fill="url(#floorTiles)" />

        {/* Baseboard Moulding */}
        <rect x="0" y="1500" width="1080" height="24" fill="#0F172A" />
        <line x1="0" y1="1502" x2="1080" y2="1502" stroke="#475569" strokeWidth="3" />

        {/* Bath Mat */}
        <ellipse cx="540" cy="1650" rx="340" ry="85" fill="#0369A1" stroke="#082F49" strokeWidth="6" />
        <ellipse cx="540" cy="1650" rx="310" ry="70" fill="#0284C7" opacity="0.85" />
        <ellipse cx="540" cy="1650" rx="270" ry="55" fill="#38BDF8" opacity="0.25" />

        {/* Overhead Hanging Bulb Fixture */}
        <g id="overhead-lamp">
          <ellipse cx="540" cy="90" rx="75" ry="35" fill="#FACC15" stroke="#713F12" strokeWidth="6" />
          <ellipse cx="540" cy="90" rx="60" ry="25" fill="#FEF08A" />
          <rect x="522" y="30" width="36" height="45" fill="#64748B" stroke="#334155" strokeWidth="3" />
          <line x1="540" y1="0" x2="540" y2="30" stroke="#0F172A" strokeWidth="5" />
        </g>

        {/* PROMINENT BATHROOM EXHAUST FAN (Top Right) */}
        {mode !== 'fan_closeup' && (
          <g id="exhaust-fan" transform={`translate(${920 + fanVibe}, 150)`}>
            {/* Square wall mount chassis */}
            <rect x="-85" y="-85" width="170" height="170" rx="20" fill="#475569" stroke="#0F172A" strokeWidth="7" />
            <rect x="-72" y="-72" width="144" height="144" rx="14" fill="#334155" stroke="#1E293B" strokeWidth="4" />
            <circle cx="0" cy="0" r="62" fill="#0F172A" stroke="#475569" strokeWidth="4" />

            {/* Rotating Fan Blades */}
            <g transform={`rotate(${fanRotation})`}>
              <path d="M0,0 Q-28,-50 0,-60 Q28,-50 0,0" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
              <path d="M0,0 Q50,-28 60,0 Q50,28 0,0" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
              <path d="M0,0 Q28,50 0,60 Q-28,50 0,0" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
              <path d="M0,0 Q-50,28 -60,0 Q-50,-28 0,0" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
              <circle cx="0" cy="0" r="18" fill="#1E293B" stroke="#64748B" strokeWidth="3" />
            </g>

            {/* Front Protective Grille Slats */}
            <line x1="-55" y1="-30" x2="55" y2="-30" stroke="#1E293B" strokeWidth="4" opacity="0.6" />
            <line x1="-60" y1="0" x2="60" y2="0" stroke="#1E293B" strokeWidth="4" opacity="0.6" />
            <line x1="-55" y1="30" x2="55" y2="30" stroke="#1E293B" strokeWidth="4" opacity="0.6" />

            {/* Dust bunnies & grime specks */}
            <circle cx="-42" cy="-35" r="6" fill="#1E293B" />
            <circle cx="38" cy="40" r="7" fill="#1E293B" />
            <circle cx="45" cy="-28" r="5" fill="#1E293B" />

            {/* Wheezing sound / status badge */}
            {isFanWheezing && (
              <g transform="translate(-110, 60)">
                <rect x="-60" y="-18" width="120" height="36" rx="8" fill="#EF4444" stroke="#7F1D1D" strokeWidth="3" />
                <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">
                  *WHEEEEZE*
                </text>
              </g>
            )}

            {isFanDead && (
              <g transform="translate(-110, 60)">
                <rect x="-60" y="-18" width="120" height="36" rx="8" fill="#1E293B" stroke="#64748B" strokeWidth="3" />
                <text x="0" y="6" textAnchor="middle" fill="#EF4444" fontSize="14" fontWeight="900">
                  💀 DIED
                </text>
              </g>
            )}
          </g>
        )}

        {/* Ambient Overhead Light Gradient */}
        <rect x="0" y="0" width="1080" height="1920" fill="url(#lampGlow)" pointerEvents="none" />
      </svg>

      {/* 2. MODE SPECIFIC PROPS */}

      {/* A. TUB STANDOFF / UNDRESS MODE */}
      {(mode === 'tub_standoff' || mode === 'undress') && (
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', top: 0, left: 0 }}
        >
          {/* Bathtub Rim & Shower Curtain on Right */}
          <g id="bathtub-rim">
            {/* White porcelain bathtub outer wall */}
            <path
              d="M 600,950
                 C 600,850 870,830 1080,840
                 L 1080,1650
                 C 970,1660 600,1620 600,1520
                 Z"
              fill="#F8FAFC"
              stroke="#0F172A"
              strokeWidth="7"
            />
            {/* Inner tub cavity shadow */}
            <path
              d="M 620,940
                 C 620,870 870,855 1060,865
                 L 1060,1530
                 C 970,1560 620,1540 620,1480
                 Z"
              fill="#CBD5E1"
            />
            {/* Chrome Faucet Spout */}
            <path
              d="M 1040,770 L 950,770 Q 930,770 930,800 L 930,840"
              stroke="#94A3B8"
              strokeWidth="20"
              strokeLinecap="round"
              fill="none"
            />
            <circle cx="930" cy="840" r="12" fill="#64748B" />
            {/* Dripping water drop */}
            <ellipse
              cx="930"
              cy={855 + ((frame * 7) % 80)}
              rx="4.5"
              ry="8"
              fill="#38BDF8"
              opacity={0.8}
            />
          </g>

          {/* Yellow Floral Shower Curtain */}
          <g id="shower-curtain">
            {/* Chrome Curtain Rod */}
            <line x1="560" y1="260" x2="1080" y2="260" stroke="#CBD5E1" strokeWidth="16" strokeLinecap="round" />
            <line x1="560" y1="258" x2="1080" y2="258" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />

            {/* Pleated floral curtain folds */}
            <path
              d="M 640,270
                 Q 690,290 740,270
                 Q 790,290 840,270
                 Q 890,290 940,270
                 Q 990,290 1040,270
                 L 1080,1460
                 Q 990,1480 940,1460
                 Q 890,1480 840,1460
                 Q 790,1480 740,1460
                 Q 690,1480 640,1460
                 Z"
              fill="#FDE047"
              stroke="#0F172A"
              strokeWidth="6"
              opacity="0.95"
            />
            {/* Retro floral pattern on curtain */}
            {[0, 1, 2, 3, 4].map((row) =>
              [0, 1, 2].map((col) => (
                <g
                  key={`${row}-${col}`}
                  transform={`translate(${700 + col * 125 + ((row % 2) * 50)}, ${380 + row * 210})`}
                >
                  <circle cx="0" cy="0" r="26" fill="#F43F5E" opacity="0.85" />
                  <circle cx="0" cy="0" r="11" fill="#FACC15" />
                  <circle cx="-18" cy="0" r="15" fill="#FB7185" opacity="0.6" />
                  <circle cx="18" cy="0" r="15" fill="#FB7185" opacity="0.6" />
                  <circle cx="0" cy="-18" r="15" fill="#FB7185" opacity="0.6" />
                  <circle cx="0" cy="18" r="15" fill="#FB7185" opacity="0.6" />
                </g>
              ))
            )}
          </g>
        </svg>
      )}

      {/* B. CLOSE-UP SHOWER LEDGE ARTIFACTS (Mode: 'shower_ledge') */}
      {mode === 'shower_ledge' && (
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', top: 0, left: 0 }}
        >
          <g id="close-up-shelf">
            {/* Grimy Green Tile Wall */}
            <rect x="0" y="0" width="1080" height="1920" fill="url(#greenTiles)" />

            {/* Mildew mold streaks */}
            <path
              d="M 220,300 Q 280,650 240,1050 Q 210,1300 250,1650"
              stroke="#064E3B"
              strokeWidth="75"
              strokeLinecap="round"
              fill="none"
              opacity="0.5"
            />
            <path
              d="M 760,180 Q 820,580 790,950 Q 830,1200 800,1550"
              stroke="#14532D"
              strokeWidth="60"
              strokeLinecap="round"
              fill="none"
              opacity="0.4"
            />

            {/* Rusty Wire Caddy Shelf */}
            <rect x="60" y="1080" width="960" height="48" rx="12" fill="#78350F" stroke="#1C1917" strokeWidth="8" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((i) => (
              <line
                key={i}
                x1={100 + i * 54}
                y1={1080}
                x2={100 + i * 54}
                y2={1250}
                stroke="#572207"
                strokeWidth="7"
              />
            ))}
            <line x1="60" y1="1250" x2="1020" y2="1250" stroke="#78350F" strokeWidth="8" />

            {/* ========================================================= */}
            {/* ARTIFACT 1: ULTRA-BOLD 18-IN-1 MOTOR OIL SOAP BOTTLE */}
            {/* ========================================================= */}
            <g id="motor-oil-bottle" transform="translate(130, 480)">
              {/* Bottle Shadow */}
              <rect x="15" y="195" width="250" height="420" rx="32" fill="rgba(0,0,0,0.4)" />
              {/* Main Heavy Duty Plastic Jug Body */}
              <rect x="0" y="180" width="250" height="420" rx="32" fill="url(#motorOilRed)" stroke="#0F172A" strokeWidth="9" />
              {/* Side Molded Grip Handle */}
              <path
                d="M 250,230
                   C 295,240 295,440 250,450
                   C 265,410 265,270 250,230
                   Z"
                fill="#DC2626"
                stroke="#0F172A"
                strokeWidth="8"
              />
              {/* Bottle Neck & Industrial Spout Cap */}
              <rect x="75" y="85" width="100" height="95" fill="#B91C1C" stroke="#0F172A" strokeWidth="8" />
              <rect x="55" y="35" width="140" height="52" rx="14" fill="#0F172A" stroke="#334155" strokeWidth="7" />
              {/* Dripping Black Engine Oil Sludge from Nozzle */}
              <path d="M 68,87 Q 60,130 65,160 Q 75,175 85,160 Z" fill="#18181B" stroke="#09090B" strokeWidth="3" />

              {/* Bold High-Contrast Industrial Label */}
              <rect x="22" y="235" width="206" height="320" rx="18" fill="#F8FAFC" stroke="#0F172A" strokeWidth="6" />
              {/* Hazard Yellow Warning Header */}
              <rect x="22" y="235" width="206" height="54" rx="16" fill="#FACC15" />
              <text x="125" y="272" textAnchor="middle" fontWeight="900" fontSize="24" fill="#000000" letterSpacing="1">
                ULTRA-MAX
              </text>

              {/* Main Title */}
              <text x="125" y="325" textAnchor="middle" fontWeight="900" fontSize="32" fill="#B91C1C">
                18-IN-1
              </text>
              <text x="125" y="355" textAnchor="middle" fontWeight="800" fontSize="17" fill="#0F172A">
                BODY WASH & DEGREASER
              </text>

              {/* Ingredient Bullet Points */}
              <g fontSize="14" fontWeight="800" fill="#334155" transform="translate(36, 385)">
                <text x="0" y="0">✓ SHAMPOO & SOAP</text>
                <text x="0" y="22">✓ 5W-30 MOTOR OIL</text>
                <text x="0" y="44">✓ BRAKE FLUID</text>
                <text x="0" y="66">✓ TOOTH DE-SCALER</text>
              </g>

              {/* Skull & Crossbones Hazard Symbol */}
              <g transform="translate(125, 490)">
                <circle cx="0" cy="0" r="18" fill="#EF4444" />
                <text x="0" y="8" textAnchor="middle" fontSize="22">☠️</text>
              </g>
              <text x="125" y="535" textAnchor="middle" fontWeight="900" fontSize="13" fill="#DC2626">
                EXP: MAY 2017
              </text>
            </g>

            {/* ========================================================= */}
            {/* ARTIFACT 2: THE RECOGNIZABLE FOSSILIZED IRISH SPRING SOAP */}
            {/* ========================================================= */}
            <g id="irish-spring-soap" transform="translate(620, 680)">
              {/* Soap Shadow */}
              <rect x="25" y="195" width="340" height="200" rx="36" fill="rgba(0,0,0,0.45)" />

              {/* Classic Emerald Green Irish Spring Rectangular Bar */}
              <rect
                x="15"
                y="180"
                width="340"
                height="200"
                rx="38"
                fill="url(#irishSpringGrad)"
                stroke="#022C22"
                strokeWidth="9"
              />

              {/* Distinctive White Swirl Wave across Irish Spring bar */}
              <path
                d="M 25,230
                   C 100,200 220,330 345,260
                   L 345,290
                   C 220,360 100,230 25,260
                   Z"
                fill="#E6FFFA"
                opacity="0.75"
              />

              {/* EMBOSSED BOLD "IRISH SPRING" BRAND LOGO */}
              <text
                x="185"
                y="300"
                textAnchor="middle"
                fontWeight="900"
                fontSize="40"
                fill="#FFFFFF"
                letterSpacing="2"
                stroke="#064E3B"
                strokeWidth="4"
                paintOrder="stroke fill"
              >
                IRISH SPRING
              </text>

              {/* Deep dry desert-like fracture cracks across the fossil soap */}
              <g stroke="#022C22" strokeWidth="5" strokeLinecap="round" fill="none">
                <path d="M 60,210 L 110,255 L 90,290 L 140,320" />
                <path d="M 120,230 L 155,270 L 145,305" />
                <path d="M 250,210 L 220,260 L 260,310" strokeWidth="4.5" />
                <path d="M 290,270 L 330,320" strokeWidth="4" />
              </g>

              {/* White chalky mineral crust deposits */}
              <path d="M 30,195 Q 80,185 130,195" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.65" />
              <path d="M 220,190 Q 280,185 330,195" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.65" />

              {/* The Infamous Coarse Mystery Stray Hair embedded in soap */}
              <path
                d="M 110,250
                   Q 170,190 200,270
                   Q 230,340 270,290"
                stroke="#0F172A"
                strokeWidth="6.5"
                strokeLinecap="round"
                fill="none"
              />

              {/* Golden Museum Exhibit Plaque attached to rack */}
              <rect x="25" y="415" width="320" height="75" rx="14" fill="#0F172A" stroke="#F59E0B" strokeWidth="4" />
              <text x="185" y="447" textAnchor="middle" fontWeight="900" fontSize="18" fill="#FDE047">
                SPECIMEN: FOSSILIZED BAR
              </text>
              <text x="185" y="473" textAnchor="middle" fontWeight="800" fontSize="15" fill="#94A3B8">
                EST. 2014 • LATHER RATING: 0%
              </text>
            </g>

            {/* Screeching Rusty Faucet Handle */}
            <g id="faucet-knob" transform="translate(860, 420)">
              <circle cx="0" cy="0" r="65" fill="#94A3B8" stroke="#0F172A" strokeWidth="9" />
              <rect x="-20" y="-80" width="40" height="160" rx="12" fill="#CBD5E1" stroke="#0F172A" strokeWidth="7" />
              <rect x="-80" y="-20" width="160" height="40" rx="12" fill="#CBD5E1" stroke="#0F172A" strokeWidth="7" />
              <circle cx="0" cy="0" r="24" fill="#DC2626" />
              <text x="0" y="125" textAnchor="middle" fontWeight="900" fontSize="28" fill="#EF4444">
                *SCREEECH*
              </text>
            </g>
          </g>
        </svg>
      )}

      {/* C. SHOWER STREAM & SEDIMENT DRAIN EXORCISM (Mode: 'shower_stream') */}
      {mode === 'shower_stream' && (
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', top: 0, left: 0 }}
        >
          {/* Tile Wall in background */}
          <rect x="0" y="0" width="1080" height="1520" fill="url(#greenTiles)" />

          {/* Steamy Vapor Mist Clouds Rising */}
          {[0, 1, 2, 3].map((s) => (
            <ellipse
              key={s}
              cx={300 + s * 160 + Math.sin(frame * 0.05 + s) * 30}
              cy={600 + Math.cos(frame * 0.04 + s) * 40}
              rx={180 + s * 20}
              ry={100 + s * 15}
              fill="#E0F2FE"
              opacity="0.14"
            />
          ))}

          {/* Giant Polished Chrome Shower Head (Top Center) */}
          <g id="shower-head-top">
            {/* Chrome Supply Pipe from Ceiling */}
            <path d="M 540,0 L 540,160 L 540,210" stroke="#94A3B8" strokeWidth="28" strokeLinecap="round" />
            <path d="M 536,0 L 536,210" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
            {/* Sunflower Spray Bell Housing */}
            <polygon points="440,210 640,210 600,270 480,270" fill="#CBD5E1" stroke="#334155" strokeWidth="8" />
            {/* Perforated Spray Faceplate */}
            <ellipse cx="540" cy="270" rx="65" ry="16" fill="#475569" stroke="#1E293B" strokeWidth="3" />
          </g>

          {/* High-Velocity Cascading Water Streams */}
          <g id="cascading-water-streams">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((i) => {
              const xStart = 480 + i * 9;
              const xEnd = 340 + i * 32;
              const yOffset = (frame * 38 + i * 45) % 950;
              return (
                <g key={i}>
                  <line
                    x1={xStart}
                    y1={270}
                    x2={xEnd}
                    y2={1650}
                    stroke="#38BDF8"
                    strokeWidth={5 + (i % 3)}
                    strokeDasharray="45 25"
                    strokeDashoffset={-frame * 35}
                    opacity="0.85"
                  />
                  {/* Floating bouncing water droplets */}
                  <circle
                    cx={xEnd + Math.sin(frame * 0.4 + i) * 22}
                    cy={650 + yOffset}
                    r={4}
                    fill="#F0F9FF"
                  />
                </g>
              );
            })}
          </g>

          {/* Bottom Tub Surface & Chrome Drain */}
          <g id="bottom-drain-vortex" transform="translate(540, 1680)">
            {/* Tub Basin */}
            <ellipse cx="0" cy="0" rx="480" ry="145" fill="#F8FAFC" stroke="#0F172A" strokeWidth="9" />

            {/* Circular Chrome Drain Ring */}
            <circle cx="0" cy="0" r="105" fill="#334155" stroke="#0F172A" strokeWidth="8" />
            <circle cx="0" cy="0" r="82" fill="#0F172A" />
            {/* Crossbar Grill */}
            <line x1="-76" y1="0" x2="76" y2="0" stroke="#94A3B8" strokeWidth="9" />
            <line x1="0" y1="-76" x2="0" y2="76" stroke="#94A3B8" strokeWidth="9" />
            <circle cx="0" cy="0" r="18" fill="#CBD5E1" />

            {/* Swirling Sediment Spiral */}
            <g transform={`rotate(${-frame * 12})`}>
              <path
                d="M 0,0
                   Q 80,40 180,0
                   Q 260,-60 320,40
                   Q 340,110 240,130
                   Q 120,130 50,70
                   Z"
                fill="#451A03"
                opacity="0.85"
              />
              <path
                d="M 0,0
                   Q -90,-40 -190,0
                   Q -270,60 -300,-30
                   Q -280,-110 -180,-110
                   Q -80,-80 0,0
                   Z"
                fill="#14532D"
                opacity="0.75"
              />
              {/* Soap Foam Bubbles in Vortex */}
              {[0, 1, 2, 3, 4, 5, 6].map((b) => {
                const angle = (b * 51 + frame * 8) * (Math.PI / 180);
                const radius = 115 + Math.sin(frame * 0.2 + b) * 40;
                const bx = Math.cos(angle) * radius;
                const by = Math.sin(angle) * (radius * 0.4);
                return (
                  <circle
                    key={b}
                    cx={bx}
                    cy={by}
                    r={14 + (b % 4) * 4}
                    fill="#FFFFFF"
                    stroke="#94A3B8"
                    strokeWidth="3.5"
                    opacity="0.9"
                  />
                );
              })}
            </g>
          </g>
        </svg>
      )}

      {/* D. STEAMY MIRROR WIPE MODE (Mode: 'mirror_wipe') */}
      {mode === 'mirror_wipe' && (
        <div style={{ position: 'absolute', inset: 0 }}>
          {/* Bathroom Wall Background (Always visible, never a plain white box!) */}
          <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', top: 0, left: 0 }}>
            <rect x="0" y="0" width="1080" height="1920" fill="url(#greenTiles)" />
          </svg>

          {/* Large Bathroom Mirror Wooden Vanity Frame */}
          <div
            style={{
              position: 'absolute',
              top: 240,
              left: 100,
              right: 100,
              bottom: 400,
              borderRadius: 36,
              border: '18px solid #78350F',
              boxShadow: '0 30px 80px rgba(0,0,0,0.8), inset 0 0 40px rgba(0,0,0,0.5)',
              overflow: 'hidden',
              backgroundColor: '#0F4C47',
            }}
          >
            {/* Mirror Glass Reflection Surface (Rich reflection of tiles & bathroom) */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg, #134E4A 0%, #042F2E 100%)',
              }}
            />

            {/* Steamy Condensation Layer on Glass with Wipe */}
            <div
              style={{
                position: 'absolute',
                inset: 0,
                backgroundColor: 'rgba(240, 253, 250, 0.45)',
                backdropFilter: 'blur(12px)',
                zIndex: 10,
                opacity: 1 - wipeProgress * 0.95,
                transition: 'opacity 0.2s linear',
              }}
            >
              {/* Dripping Condensation Streaks */}
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((d) => (
                <div
                  key={d}
                  style={{
                    position: 'absolute',
                    top: 50 + d * 85,
                    left: 50 + d * 95,
                    width: 7,
                    height: 50 + ((frame * 3 + d * 18) % 70),
                    backgroundColor: 'rgba(255, 255, 255, 0.55)',
                    borderRadius: 4,
                  }}
                />
              ))}
            </div>

            {/* Clean Wiped Area with Sparkles */}
            {wipeProgress > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: '40%',
                  left: '50%',
                  width: interpolate(wipeProgress, [0, 1], [0, 720]),
                  height: interpolate(wipeProgress, [0, 1], [0, 720]),
                  transform: 'translate(-50%, -50%)',
                  borderRadius: '50%',
                  border: '4px solid rgba(255, 255, 255, 0.6)',
                  boxShadow: '0 0 50px rgba(255, 255, 255, 0.3)',
                  zIndex: 12,
                  pointerEvents: 'none',
                }}
              />
            )}
          </div>
        </div>
      )}

      {/* E. CLOSE-UP EXHAUST FAN WHEEZING & DYING (Mode: 'fan_closeup') */}
      {mode === 'fan_closeup' && (
        <svg width="1080" height="1920" viewBox="0 0 1080 1920" style={{ position: 'absolute', top: 0, left: 0 }}>
          <rect x="0" y="0" width="1080" height="1920" fill="url(#greenTiles)" />

          <g transform={`translate(${540 + fanVibe * 2}, 960) scale(3.2)`}>
            <rect x="-85" y="-85" width="170" height="170" rx="20" fill="#475569" stroke="#0F172A" strokeWidth="7" />
            <rect x="-72" y="-72" width="144" height="144" rx="14" fill="#334155" stroke="#1E293B" strokeWidth="4" />
            <circle cx="0" cy="0" r="62" fill="#0F172A" stroke="#475569" strokeWidth="4" />

            <g transform={`rotate(${fanRotation})`}>
              <path d="M0,0 Q-28,-50 0,-60 Q28,-50 0,0" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
              <path d="M0,0 Q50,-28 60,0 Q50,28 0,0" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
              <path d="M0,0 Q28,50 0,60 Q-28,50 0,0" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
              <path d="M0,0 Q-50,28 -60,0 Q-50,-28 0,0" fill="#94A3B8" stroke="#1E293B" strokeWidth="2" />
              <circle cx="0" cy="0" r="18" fill="#1E293B" stroke="#64748B" strokeWidth="3" />
            </g>

            {/* Sputtering Sparks & Smoke when wheezing */}
            {isFanWheezing && (
              <>
                <circle cx={Math.sin(frame) * 40} cy={Math.cos(frame) * 40} r="6" fill="#FACC15" />
                <path d="M -30,-20 L -10,-40 L 0,-15 L 20,-35" stroke="#EF4444" strokeWidth="4" fill="none" />
              </>
            )}

            {isFanDead && (
              <g transform="translate(0, -90)">
                <ellipse cx="0" cy="0" rx="35" ry="18" fill="#1E293B" opacity="0.8" />
                <ellipse cx="20" cy="-25" rx="45" ry="24" fill="#334155" opacity="0.7" />
                <ellipse cx="-15" cy="-50" rx="55" ry="28" fill="#475569" opacity="0.6" />
              </g>
            )}
          </g>

          <g transform="translate(540, 1420)">
            <rect x="-240" y="-40" width="480" height="80" rx="20" fill="#0F172A" stroke="#EF4444" strokeWidth="5" />
            <text x="0" y="14" textAnchor="middle" fill="#EF4444" fontSize="34" fontWeight="900">
              {isFanDead ? 'EXHAUST FAN: DECEASED 💀' : 'FAN WHEEZING FOR MERCY...'}
            </text>
          </g>
        </svg>
      )}
    </div>
  );
};
