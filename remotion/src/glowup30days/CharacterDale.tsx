import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export interface CharacterDaleProps {
  glowUpPercent?: number; // 0 to 100
  expression?: 'neutral' | 'blush' | 'shocked' | 'smile' | 'awkward' | 'drinking';
  showStink?: boolean;
  showFlies?: boolean;
  showPhone?: boolean;
  isWaving?: boolean;
  isTalking?: boolean;
  showShowerCap?: boolean;
  showBraces?: boolean;
  showSoap?: boolean;
  frameOverride?: number;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

export const CharacterDale: React.FC<CharacterDaleProps> = ({
  glowUpPercent = 0,
  expression = 'smile',
  showStink = true,
  showFlies = true,
  showPhone = false,
  isWaving = true,
  isTalking = false,
  showShowerCap = false,
  showBraces = false,
  showSoap = false,
  frameOverride,
  width = 860,
  height = 1260,
  style,
}) => {
  // Safe frame retrieval (handles both Remotion composition & external render)
  let frame = frameOverride ?? 0;
  try {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const cf = useCurrentFrame();
    if (frameOverride === undefined) {
      frame = cf;
    }
  } catch {
    frame = frameOverride ?? 0;
  }

  // 1. Natural Eye Blinking (blink lasts ~4 frames every ~85 frames)
  const blinkCycle = frame % 85;
  const blinkScaleY = interpolate(blinkCycle, [0, 80, 82, 84, 85], [1, 1, 0.08, 1, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // 2. Deadpan Direct Eye Gaze (steady stare matching reference frame_001.png)
  const gazeShiftX = 0;
  const gazeShiftY = 0;

  // 3. Steady Iconic Mouth & Syllable Talking (ZERO jitter, ZERO jaw vibration)
  const mouthOpen = isTalking ? Math.max(0, Math.sin(frame * 0.2)) * 3 : 0;
  const jawDrop = 0; // Jaw is rock-solid locked to skull

  // 4. Subtle Natural Breathing (stable, no weird pulsing)
  const bellyBreathe = Math.sin(frame * 0.04) * 0.4;

  // 5. Hand Waving Oscillation (smooth natural cartoon wave)
  const waveAngle = isWaving ? Math.sin(frame * 0.2) * 10 : 0;

  // 6. Flies Organic Lissajous Flight
  const fly1X = 405 + Math.sin(frame * 0.25) * 16 + Math.cos(frame * 0.11) * 8;
  const fly1Y = 210 + Math.cos(frame * 0.3) * 14;
  const fly1Wing = Math.sin(frame * 1.8) * 18;

  const fly2X = 495 + Math.sin(frame * 0.28 + 1) * 20;
  const fly2Y = 430 + Math.cos(frame * 0.22 + 2) * 16;
  const fly2Wing = Math.sin(frame * 1.8 + 1) * 18;

  const fly3X = 165 + Math.cos(frame * 0.26 + 3) * 18;
  const fly3Y = 550 + Math.sin(frame * 0.2 + 1) * 15;
  const fly3Wing = Math.sin(frame * 1.8 + 2) * 18;

  // 7. Stink Aura Floating Drift
  const stinkFloat1 = Math.sin(frame * 0.07) * 5;
  const stinkFloat2 = Math.cos(frame * 0.08 + 1) * 6;
  const stinkFloat3 = Math.sin(frame * 0.09 + 2) * 5;

  // Cohesive warm cartoon color palette matching reference frame_001.png
  const skin = '#F5CCA6';
  const skinShadow = '#DEAA7E';
  const skinDeepShadow = '#C58F63';
  const hair = '#3E2A1B';
  const shirt = '#AEA696';
  const shirtShadow = '#918979';
  const shorts = '#837764';
  const sock = '#E4DFD6';
  const shoe = '#634E3B';
  const shoeSole = '#322318';

  return (
    <div
      style={{
        position: 'relative',
        width,
        height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
    >
      <svg
        viewBox="0 0 640 920"
        width={width}
        height={height}
        style={{ overflow: 'visible' }}
      >
        <defs>
          {/* Natural soft belly lighting */}
          <linearGradient id="softBellyGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FDE1CA" />
            <stop offset="50%" stopColor="#F5CCA6" />
            <stop offset="100%" stopColor="#E0AA7C" />
          </linearGradient>

          {/* Stink Puff Gradient */}
          <radialGradient id="stinkAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#84CC16" stopOpacity="0.55" />
            <stop offset="65%" stopColor="#65A30D" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#4D7C0F" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* SOLID CONTACT SHADOWS & AMBIENT FLOOR SHADOW (Puts Dale 100% on the ground, zero floating) */}
        {/* Broad soft ambient room floor shadow */}
        <ellipse cx="320" cy="855" rx="175" ry="16" fill="#000000" opacity="0.40" />
        {/* Direct dark contact shadows touching under each flat Croc sole */}
        <ellipse cx="236" cy="853" rx="58" ry="7" fill="#120D08" opacity="0.85" />
        <ellipse cx="404" cy="853" rx="58" ry="7" fill="#120D08" opacity="0.85" />

        {/* 1. TOXIC STINK AURA (Layered Behind Character, gently floating) */}
        {showStink && (
          <g id="stink-aura" opacity="0.85">
            {/* Left side puffs */}
            <circle cx={150 + stinkFloat1} cy={430 + stinkFloat2} r="48" fill="url(#stinkAura)" />
            <circle cx={190 + stinkFloat2} cy={400 - stinkFloat1} r="56" fill="url(#stinkAura)" />
            <circle cx={135 - stinkFloat3} cy={370 + stinkFloat1} r="38" fill="url(#stinkAura)" />
            <circle cx={160 + stinkFloat1} cy={490 + stinkFloat3} r="44" fill="url(#stinkAura)" />

            {/* Right side puffs */}
            <circle cx={490 - stinkFloat2} cy={430 + stinkFloat1} r="48" fill="url(#stinkAura)" />
            <circle cx={450 + stinkFloat3} cy={400 + stinkFloat2} r="56" fill="url(#stinkAura)" />
            <circle cx={505 + stinkFloat1} cy={370 - stinkFloat3} r="38" fill="url(#stinkAura)" />
            <circle cx={480 - stinkFloat1} cy={490 - stinkFloat2} r="44" fill="url(#stinkAura)" />

            {/* Head halo clouds */}
            <circle cx={320 + stinkFloat1} cy={190 + stinkFloat2} r="52" fill="url(#stinkAura)" />
            <circle cx={270 - stinkFloat2} cy={175 - stinkFloat1} r="40" fill="url(#stinkAura)" />
            <circle cx={370 + stinkFloat3} cy={175 + stinkFloat1} r="40" fill="url(#stinkAura)" />
          </g>
        )}

        {/* 2. AUTHENTIC PROPORTIONED LEGS & SOCKS & CROCS (Matching reference frame_001.png) */}
        <g id="legs-group">
          {/* Left Leg: sturdy rectangular cartoon pillar (centered under left shorts opening at x: 236) */}
          <path
            d="M 205,650
               C 202,680 204,715 208,745
               L 264,745
               C 268,715 270,680 267,650
               Z"
            fill={skin}
            stroke="#221C16"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Left Knee double horizontal crease lines (matching reference frame_001.png) */}
          <path d="M 218,695 Q 236,700 254,695" stroke="#B88258" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M 220,705 Q 236,710 252,705" stroke="#B88258" strokeWidth="3.2" strokeLinecap="round" fill="none" />

          {/* Right Leg: sturdy rectangular cartoon pillar (centered under right shorts opening at x: 404) */}
          <path
            d="M 373,650
               C 370,680 372,715 376,745
               L 432,745
               C 436,715 438,680 435,650
               Z"
            fill={skin}
            stroke="#221C16"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Right Knee double horizontal crease lines (matching reference frame_001.png) */}
          <path d="M 386,695 Q 404,700 422,695" stroke="#B88258" strokeWidth="4" strokeLinecap="round" fill="none" />
          <path d="M 388,705 Q 404,710 420,705" stroke="#B88258" strokeWidth="3.2" strokeLinecap="round" fill="none" />

          {/* Leg hair carets (authentic caret ^ marks) */}
          <g stroke="#543A26" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {/* Left shin hairs */}
            <path d="M 220,680 L 223,674 L 226,680" />
            <path d="M 246,682 L 249,676 L 252,682" />
            <path d="M 222,725 L 225,719 L 228,725" />
            <path d="M 242,728 L 245,722 L 248,728" />

            {/* Right shin hairs */}
            <path d="M 388,680 L 391,674 L 394,680" />
            <path d="M 414,682 L 417,676 L 420,682" />
            <path d="M 390,725 L 393,719 L 396,725" />
            <path d="M 410,728 L 413,722 L 416,728" />
          </g>

          {/* Tube Socks: white/cream rectangles with horizontal stripes and dirt smudges */}
          <g id="socks">
            {/* Left Sock */}
            <path
              d="M 207,742
                 L 209,812
                 L 263,812
                 L 265,742
                 Z"
              fill={sock}
              stroke="#221C16"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            {/* Athletic stripes */}
            <line x1="208" y1="755" x2="264" y2="755" stroke="#9A9284" strokeWidth="4" />
            <line x1="209" y1="763" x2="263" y2="763" stroke="#DC2626" strokeWidth="2.5" />
            {/* Dirt/grime smudge */}
            <ellipse cx="236" cy="782" rx="15" ry="9" fill="#8A6E50" opacity="0.85" />
            <circle cx="225" cy="794" r="4.5" fill="#755B3F" opacity="0.75" />

            {/* Right Sock */}
            <path
              d="M 375,742
                 L 377,812
                 L 431,812
                 L 433,742
                 Z"
              fill={sock}
              stroke="#221C16"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            {/* Athletic stripes */}
            <line x1="376" y1="755" x2="432" y2="755" stroke="#9A9284" strokeWidth="4" />
            <line x1="377" y1="763" x2="431" y2="763" stroke="#DC2626" strokeWidth="2.5" />
            {/* Dirt/grime smudge */}
            <ellipse cx="404" cy="782" rx="15" ry="9" fill="#8A6E50" opacity="0.85" />
            <circle cx="415" cy="794" r="4.5" fill="#755B3F" opacity="0.75" />
          </g>

          {/* AUTHENTIC FLAT-PLANTED CROCS (Solid ground contact, flat soles, ventilation holes, pivot rivets) */}
          <g id="crocs-group">
            {/* --- LEFT CROC (Planted flat on y: 852) --- */}
            <g id="left-croc">
              {/* Main Clog Body */}
              <path
                d="M 184,834
                   C 183,812 202,804 236,804
                   C 264,804 286,812 290,828
                   C 292,838 290,848 286,852
                   L 188,852
                   C 184,848 184,840 184,834
                   Z"
                fill="#5E5343"
                stroke="#221C16"
                strokeWidth="5.5"
                strokeLinejoin="round"
              />
              {/* Flat dark rubber outsole with grip treads */}
              <rect x="186" y="844" width="102" height="8" rx="2" fill="#201710" stroke="#150E09" strokeWidth="1.5" />
              <line x1="206" y1="845" x2="206" y2="852" stroke="#120D08" strokeWidth="3" strokeLinecap="round" />
              <line x1="226" y1="845" x2="226" y2="852" stroke="#120D08" strokeWidth="3" strokeLinecap="round" />
              <line x1="246" y1="845" x2="246" y2="852" stroke="#120D08" strokeWidth="3" strokeLinecap="round" />
              <line x1="266" y1="845" x2="266" y2="852" stroke="#120D08" strokeWidth="3" strokeLinecap="round" />

              {/* Pivoting Heel Strap around back of ankle */}
              <path
                d="M 186,820
                   C 188,832 196,838 214,838
                   L 238,827"
                stroke="#3D3628"
                strokeWidth="4.5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Circular strap rivet button */}
              <circle cx="238" cy="825" r="5.5" fill="#2E2419" stroke="#1A130C" strokeWidth="1.5" />
              <circle cx="238" cy="825" r="2" fill="#E2E8F0" />

              {/* Iconic circular ventilation holes across toe vamp */}
              <ellipse cx="258" cy="822" rx="4" ry="3" fill="#261E16" />
              <ellipse cx="272" cy="825" rx="4.5" ry="3.2" fill="#261E16" />
              <ellipse cx="252" cy="831" rx="4" ry="2.8" fill="#261E16" />
              <ellipse cx="266" cy="834" rx="4.5" ry="3" fill="#261E16" />
              <ellipse cx="280" cy="836" rx="4" ry="2.8" fill="#261E16" />

              {/* Mud / festival wear smudges */}
              <ellipse cx="274" cy="841" rx="7" ry="4" fill="#3D2B1D" opacity="0.8" />
              <circle cx="218" cy="830" r="3.5" fill="#3D2B1D" opacity="0.75" />
            </g>

            {/* --- RIGHT CROC (Planted flat on y: 852) --- */}
            <g id="right-croc">
              {/* Main Clog Body */}
              <path
                d="M 456,834
                   C 457,812 438,804 404,804
                   C 376,804 354,812 350,828
                   C 348,838 350,848 354,852
                   L 452,852
                   C 456,848 456,840 456,834
                   Z"
                fill="#5E5343"
                stroke="#221C16"
                strokeWidth="5.5"
                strokeLinejoin="round"
              />
              {/* Flat dark rubber outsole with grip treads */}
              <rect x="352" y="844" width="102" height="8" rx="2" fill="#201710" stroke="#150E09" strokeWidth="1.5" />
              <line x1="374" y1="845" x2="374" y2="852" stroke="#120D08" strokeWidth="3" strokeLinecap="round" />
              <line x1="394" y1="845" x2="394" y2="852" stroke="#120D08" strokeWidth="3" strokeLinecap="round" />
              <line x1="414" y1="845" x2="414" y2="852" stroke="#120D08" strokeWidth="3" strokeLinecap="round" />
              <line x1="434" y1="845" x2="434" y2="852" stroke="#120D08" strokeWidth="3" strokeLinecap="round" />

              {/* Pivoting Heel Strap around back of ankle */}
              <path
                d="M 454,820
                   C 452,832 444,838 426,838
                   L 402,827"
                stroke="#3D3628"
                strokeWidth="4.5"
                strokeLinecap="round"
                fill="none"
              />
              {/* Circular strap rivet button */}
              <circle cx="402" cy="825" r="5.5" fill="#2E2419" stroke="#1A130C" strokeWidth="1.5" />
              <circle cx="402" cy="825" r="2" fill="#E2E8F0" />

              {/* Iconic circular ventilation holes across toe vamp */}
              <ellipse cx="382" cy="822" rx="4" ry="3" fill="#261E16" />
              <ellipse cx="368" cy="825" rx="4.5" ry="3.2" fill="#261E16" />
              <ellipse cx="388" cy="831" rx="4" ry="2.8" fill="#261E16" />
              <ellipse cx="374" cy="834" rx="4.5" ry="3.2" fill="#261E16" />
              <ellipse cx="360" cy="836" rx="4" ry="2.8" fill="#261E16" />

              {/* Mud / festival wear smudges */}
              <ellipse cx="366" cy="841" rx="7" ry="4" fill="#3D2B1D" opacity="0.8" />
              <circle cx="422" cy="830" r="3.5" fill="#3D2B1D" opacity="0.75" />
            </g>
          </g>
        </g>

        {/* 3. ORGANIC CARTOON CARGO SHORTS (Smooth rounded curves matching reference frame_001.png) */}
        <g id="shorts-group">
          {/* Main curved shorts body */}
          <path
            d="M 186,564
               C 230,588 410,588 454,564
               C 466,600 464,635 458,665
               C 426,666 384,666 364,665
               C 346,620 294,620 276,665
               C 256,666 214,666 182,665
               C 176,635 174,600 186,564
               Z"
            fill={shorts}
            stroke="#221C16"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />

          {/* Cargo pocket seams (rounded soft corners) */}
          <path d="M 198,595 C 216,595 234,595 236,595 L 236,645 L 198,645 Z" stroke="#685B4A" strokeWidth="3" fill="none" />
          <path d="M 404,595 C 422,595 440,595 442,595 L 442,645 L 404,645 Z" stroke="#685B4A" strokeWidth="3" fill="none" />

          {/* Stains on shorts */}
          <circle cx="224" cy="625" r="16" fill="#45382B" opacity="0.75" />
          <circle cx="365" cy="635" r="12" fill="#DC2626" opacity="0.75" />
          <ellipse cx="405" cy="645" rx="16" ry="10" fill="#65A30D" opacity="0.75" />
        </g>

        {/* 4. ICONIC LATERAL MUFFIN-TOP BELLY (Exact 1:1 match to reference frame_001.png / frame_002.png) */}
        <g id="belly-group" transform={`translate(0, ${bellyBreathe})`}>
          {/* Fleshy shadow cast by drooping belly onto cargo shorts */}
          <path
            d="M 195,595
               C 245,622 395,622 445,595
               L 440,606
               C 390,634 250,634 200,606
               Z"
            fill="#5E5343"
            opacity="0.6"
          />

          {/* Horizontal pill/loaf belly that bulges WIDER than the t-shirt laterally */}
          <path
            d="M 215,482
               C 168,502 165,562 195,592
               C 225,616 270,620 320,620
               C 370,620 415,616 445,592
               C 475,562 472,502 425,482
               Z"
            fill="url(#softBellyGradient)"
            stroke="#221C16"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />

          {/* Soft horizontal belly roll fold line */}
          <path
            d="M 215,584
               C 255,604 385,604 425,584"
            stroke={skinDeepShadow}
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
          />

          {/* Navel (belly button): authentic smile crease with depth */}
          <path d="M 312,564 Q 320,572 328,564" stroke="#8A5835" strokeWidth="4.2" strokeLinecap="round" fill="none" />

          {/* Authentic upward caret ^ belly hair rows (matching reference frame_002.png) */}
          <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none">
            {/* Row 1 */}
            <path d="M 300,518 L 304,510 L 308,518" />
            <path d="M 332,518 L 336,510 L 340,518" />

            {/* Row 2 */}
            <path d="M 268,538 L 272,530 L 276,538" />
            <path d="M 318,536 L 322,528 L 326,536" />
            <path d="M 364,538 L 368,530 L 372,538" />

            {/* Row 3 */}
            <path d="M 240,558 L 244,550 L 248,558" />
            <path d="M 288,556 L 292,548 L 296,556" />
            <path d="M 344,556 L 348,548 L 352,556" />
            <path d="M 392,558 L 396,550 L 400,558" />

            {/* Row 4 (flanking navel) */}
            <path d="M 266,578 L 270,570 L 274,578" />
            <path d="M 366,578 L 370,570 L 374,578" />
          </g>
        </g>

        {/* 5. OVERSIZED T-SHIRT (Soft drooping cartoon fabric, curved shoulders & sleeves) */}
        <g id="shirt-group">
          {/* Main torso body */}
          <path
            d="M 188,416
               C 182,450 178,480 184,496
               C 230,508 410,508 456,496
               C 462,480 458,450 452,416
               C 418,396 368,382 320,382
               C 272,382 222,396 188,416
               Z"
            fill={shirt}
            stroke="#221C16"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />

          {/* Shadow cast by shirt hem onto exposed belly */}
          <path
            d="M 185,496
               C 230,510 410,510 455,496"
            stroke="#2B2219"
            strokeWidth="5"
            opacity="0.35"
            fill="none"
            strokeLinecap="round"
          />

          {/* Ribbed crewneck collar */}
          <path d="M276 388 Q320 406 364 388" stroke="#221C16" strokeWidth="5.5" fill="none" />
          <path d="M278 393 Q320 410 362 393" stroke="#8E8575" strokeWidth="3" fill="none" />

          {/* Left sleeve (Soft curved drape over upper arm) */}
          <path
            d="M 188,416
               C 158,432 134,450 124,470
               C 140,484 170,486 188,482
               C 192,460 192,438 188,416
               Z"
            fill={shirt}
            stroke="#221C16"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />

          {/* Right sleeve (adapts if waving or resting) */}
          {isWaving ? (
            <path
              d="M 452,416
                 C 480,424 508,428 522,414
                 C 506,448 482,472 458,476
                 C 454,456 452,436 452,416
                 Z"
              fill={shirt}
              stroke="#221C16"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
          ) : expression === 'drinking' ? null : (
            <path
              d="M 452,416
                 C 482,432 506,450 516,470
                 C 500,484 470,486 452,482
                 C 448,460 448,438 452,416
                 Z"
              fill={shirt}
              stroke="#221C16"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
          )}

          {/* Armpit sweat stains */}
          <ellipse cx="178" cy="466" rx="18" ry="22" fill={shirtShadow} opacity="0.85" />
          <ellipse cx={isWaving ? 468 : 462} cy={466} rx="18" ry="22" fill={shirtShadow} opacity="0.85" />

          {/* Moth-eaten holes in shirt showing belly skin underneath (reference frame_002.png) */}
          <ellipse cx="230" cy="462" rx="13" ry="9" fill={skin} stroke="#684D35" strokeWidth="2.5" />
          <ellipse cx="414" cy="472" rx="12" ry="8" fill={skin} stroke="#684D35" strokeWidth="2.5" />

          {/* White dandruff flakes on collar and shoulders */}
          <circle cx="218" cy="405" r="2.2" fill="#FFFFFF" opacity="0.9" />
          <circle cx="235" cy="410" r="1.8" fill="#FFFFFF" opacity="0.9" />
          <circle cx="270" cy="398" r="1.8" fill="#FFFFFF" opacity="0.9" />
          <circle cx="368" cy="398" r="1.8" fill="#FFFFFF" opacity="0.9" />
          <circle cx="405" cy="408" r="2.2" fill="#FFFFFF" opacity="0.9" />
          <circle cx="422" cy="412" r="1.8" fill="#FFFFFF" opacity="0.9" />

          {/* Food Stains & Mess */}
          {/* Large ketchup drip running down left chest */}
          <path d="M265 435 Q258 475 252 498 Q270 482 276 460 Z" fill="#DC2626" />
          <circle cx="252" cy="504" r="5.5" fill="#DC2626" />

          {/* Mustard spot with grease halo */}
          <ellipse cx="320" cy="480" rx="22" ry="14" fill="#D97706" opacity="0.35" />
          <ellipse cx="320" cy="480" rx="16" ry="10" fill="#F59E0B" />
          <circle cx="360" cy="492" r="5" fill="#F59E0B" />

          {/* Dark greasy blotches */}
          <circle cx="375" cy="458" r="22" fill="#4B4134" opacity="0.75" />
          <circle cx="230" cy="478" r="14" fill="#4B4134" opacity="0.6" />
          <circle cx="410" cy="495" r="16" fill="#4B4134" opacity="0.5" />

          {/* Food crumbs on shoulder */}
          <circle cx="215" cy="415" r="2.5" fill="#FDE047" />
          <circle cx="226" cy="422" r="2" fill="#DC2626" />
          <circle cx="425" cy="415" r="2.5" fill="#FDE047" />
        </g>

        {/* 6. ARTICULATED CARTOON HANDS & ARMS (Flanking belly with 3 gold rings per hand, frame_001.png - frame_003.png) */}
        <g id="arms-group">
          {/* Left Arm: Extended holding soap if showSoap, otherwise resting naturally at side */}
          {showSoap ? (
            <g id="left-arm-soap">
              <path
                d="M 148,465
                   C 120,490 95,512 80,535
                   C 76,548 90,556 104,548
                   C 125,532 152,505 174,480
                   Z"
                fill={skin}
                stroke="#221C16"
                strokeWidth="5.5"
                strokeLinejoin="round"
              />
              <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                <path d="M 115,505 L 118,498 L 122,505" />
                <path d="M 140,488 L 143,481 L 147,488" />
              </g>
              <g transform="translate(74, 532)">
                <ellipse cx="6" cy="6" rx="14" ry="12" fill={skin} stroke="#221C16" strokeWidth="4.5" />
                <rect x="-26" y="-8" width="34" height="22" rx="7" fill="#F472B6" stroke="#BE185D" strokeWidth="3" />
                <path d="M-18 2 Q-9 6 0 2" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8" />
              </g>
            </g>
          ) : (
            <g id="left-arm-resting">
              {/* Contoured fleshy cartoon arm emerging from sleeve, curving around outside of belly */}
              <path
                d="M 126,470
                   C 108,505 106,540 128,575
                   L 164,575
                   C 178,540 178,500 186,480
                   Z"
                fill={skin}
                stroke="#221C16"
                strokeWidth="5.5"
                strokeLinejoin="round"
              />
              {/* Elbow crease line */}
              <path d="M 120,526 Q 134,530 144,522" stroke={skinShadow} strokeWidth="3.5" fill="none" strokeLinecap="round" />

              {/* Forearm hairs along outer contour */}
              <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                <path d="M 114,505 L 106,502" />
                <path d="M 111,525 L 103,522" />
                <path d="M 114,545 L 106,542" />
                <path d="M 120,565 L 112,562" />
              </g>

              {/* Left Hand: Chunky cartoon fist resting beside hip with 3 iconic gold knuckle rings */}
              <g id="left-hand">
                {/* Main fist palm/knuckles */}
                <path
                  d="M 128,575
                     C 110,578 104,592 106,606
                     C 108,620 124,624 138,624
                     C 152,624 162,616 162,598
                     C 162,580 150,574 128,575
                     Z"
                  fill={skin}
                  stroke="#221C16"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                {/* Curled finger division creases */}
                <path d="M 120,605 L 120,620" stroke="#221C16" strokeWidth="3" strokeLinecap="round" />
                <path d="M 132,605 L 132,620" stroke="#221C16" strokeWidth="3" strokeLinecap="round" />
                <path d="M 144,603 L 144,618" stroke="#221C16" strokeWidth="3" strokeLinecap="round" />

                {/* Thumb tucked inward */}
                <path d="M 148,582 C 158,586 160,596 152,604" fill={skin} stroke="#221C16" strokeWidth="4" strokeLinecap="round" />

                {/* 3 Gold Knuckle Rings (Exact match to reference frame_001.png - frame_003.png) */}
                <rect x="110" y="605" width="8" height="6.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                <rect x="122" y="607" width="8.5" height="7" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                <rect x="134" y="607" width="8.5" height="7" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
              </g>
            </g>
          )}

          {/* Right Arm: WAVING POSE when isWaving = true, PHONE when showPhone, RESTING when not drinking */}
          {isWaving ? (
            <g id="right-arm-waving">
              {/* Contoured cartoon forearm emerging seamlessly from sleeve */}
              <path
                d="M 456,465
                   C 488,446 512,434 524,412
                   C 536,388 534,342 532,320
                   L 492,314
                   C 492,350 488,388 474,412
                   C 462,432 445,446 438,460
                   Z"
                fill={skin}
                stroke="#221C16"
                strokeWidth="5.5"
                strokeLinejoin="round"
              />
              {/* Elbow crease fold */}
              <path d="M 500,410 Q 514,418 522,408" stroke={skinShadow} strokeWidth="3.5" strokeLinecap="round" fill="none" />

              {/* Forearm hair carets */}
              <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                <path d="M495 375 L498 368 L502 375" />
                <path d="M512 355 L515 348 L519 355" />
              </g>

              {/* Expressive cartoon waving hand with fanned fingers & gold rings */}
              <g id="waving-hand" transform={`translate(512, 312) rotate(${-6 + waveAngle})`}>
                <path
                  d="M -16,-2
                     C -18,-14 -10,-24 2,-26
                     C 16,-28 24,-16 22,0
                     C 20,14 14,18 4,18
                     C -6,18 -14,10 -16,-2
                     Z"
                  fill={skin}
                  stroke="#221C16"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />

                {/* Plump Thumb on inner side */}
                <path
                  d="M -12,-6
                     C -22,-10 -26,-2 -20,6
                     C -14,12 -8,8 -4,10"
                  fill={skin}
                  stroke="#221C16"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* 4 Expressive waving fingers */}
                <path d="M -8,-22 L -10,-42 C -10,-47 -2,-47 -2,-42 L -1,-24" fill={skin} stroke="#221C16" strokeWidth="4.5" strokeLinejoin="round" />
                <path d="M 0,-24 L 1,-46 C 1,-51 9,-51 9,-46 L 7,-24" fill={skin} stroke="#221C16" strokeWidth="4.5" strokeLinejoin="round" />
                <path d="M 8,-23 L 11,-43 C 11,-48 19,-48 19,-43 L 15,-20" fill={skin} stroke="#221C16" strokeWidth="4.5" strokeLinejoin="round" />
                <path d="M 16,-16 L 21,-36 C 21,-41 28,-40 27,-35 L 20,-12" fill={skin} stroke="#221C16" strokeWidth="4.5" strokeLinejoin="round" />

                {/* Gold knuckle rings */}
                <rect x="1" y="-33" width="8" height="6" rx="1.5" fill="#FACC15" stroke="#92400E" strokeWidth="1.2" />
                <rect x="10" y="-30" width="8" height="6" rx="1.5" fill="#FACC15" stroke="#92400E" strokeWidth="1.2" />

                {/* Wave arcs */}
                <path d="M 34,-40 Q 44,-30 36,-20" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" fill="none" />
                <path d="M 42,-46 Q 54,-30 44,-14" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" fill="none" />
              </g>
            </g>
          ) : showPhone ? (
            /* Articulated cartoon arm & hand holding smartphone to ear */
            <g id="arm-phone">
              {/* Solid fleshy cartoon arm bent at elbow holding phone */}
              <path
                d="M 514,470
                   C 530,495 532,525 515,538
                   C 498,548 468,535 442,485
                   C 430,460 418,435 408,405
                   L 392,390
                   C 406,420 422,450 442,475
                   C 458,495 474,500 484,490
                   C 488,475 470,470 454,480
                   Z"
                fill={skin}
                stroke="#221C16"
                strokeWidth="5.5"
                strokeLinejoin="round"
              />
              {/* Elbow crease fold */}
              <path d="M 495,510 Q 480,505 472,488" stroke={skinShadow} strokeWidth="3.5" strokeLinecap="round" fill="none" />
              {/* Forearm hair carets along elbow / forearm curve */}
              <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                <path d="M 522,505 L 530,502" />
                <path d="M 516,525 L 524,522" />
                <path d="M 475,532 L 478,540" />
                <path d="M 445,502 L 442,510" />
              </g>

              {/* Smartphone held in hand next to ear */}
              <g transform="translate(378, 335) rotate(-12)">
                {/* Phone shadow */}
                <rect x="2" y="4" width="46" height="82" rx="10" fill="rgba(0,0,0,0.25)" />
                {/* Phone body chassis */}
                <rect x="0" y="0" width="46" height="82" rx="10" fill="#0F172A" stroke="#334155" strokeWidth="2" />
                {/* Glowing screen */}
                <rect x="3" y="4" width="40" height="74" rx="7" fill="#60A5FA" />
                {/* Screen UI: mini status bar + mini chat bubbles */}
                <rect x="8" y="10" width="24" height="8" rx="4" fill="#E2E8F0" />
                <rect x="14" y="24" width="24" height="8" rx="4" fill="#2563EB" />
                <rect x="8" y="38" width="20" height="8" rx="4" fill="#E2E8F0" />
                {/* Glass specular glare reflection */}
                <path d="M 3,4 L 43,44 L 43,24 L 23,4 Z" fill="rgba(255,255,255,0.25)" />
              </g>

              {/* Hand cupping and gripping smartphone with 3 gold rings */}
              <g id="hand-holding-phone">
                {/* Palm base */}
                <ellipse cx="408" cy="396" rx="16" ry="14" fill={skin} stroke="#221C16" strokeWidth="5" />
                {/* Plump thumb on front/side */}
                <path
                  d="M 396,388 C 390,380 394,370 404,368 C 412,366 416,374 412,384"
                  fill={skin}
                  stroke="#221C16"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
                {/* 3 Fingers curled around edge of phone with gold rings */}
                {/* Finger 1 */}
                <path d="M 404,376 C 396,376 392,372 392,368 C 392,364 396,362 404,362" fill={skin} stroke="#221C16" strokeWidth="3.5" />
                <rect x="396" y="363" width="5" height="7" rx="1" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
                {/* Finger 2 */}
                <path d="M 408,386 C 398,386 394,382 394,378 C 394,374 398,372 408,372" fill={skin} stroke="#221C16" strokeWidth="3.5" />
                <rect x="398" y="373" width="5" height="7" rx="1" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
                {/* Finger 3 */}
                <path d="M 410,396 C 400,396 396,392 396,388 C 396,384 400,382 410,382" fill={skin} stroke="#221C16" strokeWidth="3.5" />
                <rect x="400" y="383" width="5" height="7" rx="1" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
              </g>
            </g>
          ) : expression === 'drinking' ? null : (
            <g id="right-arm-resting">
              {/* Contoured fleshy cartoon arm emerging from sleeve, curving around outside of belly */}
              <path
                d="M 514,470
                   C 532,505 534,540 512,575
                   L 476,575
                   C 462,540 462,500 454,480
                   Z"
                fill={skin}
                stroke="#221C16"
                strokeWidth="5.5"
                strokeLinejoin="round"
              />
              {/* Elbow crease line */}
              <path d="M 520,526 Q 506,530 496,522" stroke={skinShadow} strokeWidth="3.5" fill="none" strokeLinecap="round" />

              {/* Forearm hairs along outer contour */}
              <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
                <path d="M 526,505 L 534,502" />
                <path d="M 529,525 L 537,522" />
                <path d="M 526,545 L 534,542" />
                <path d="M 520,565 L 528,562" />
              </g>

              {/* Right Hand: Chunky cartoon fist resting beside hip with 3 iconic gold knuckle rings */}
              <g id="right-hand">
                {/* Main fist palm/knuckles */}
                <path
                  d="M 512,575
                     C 530,578 536,592 534,606
                     C 532,620 516,624 502,624
                     C 488,624 478,616 478,598
                     C 478,580 490,574 512,575
                     Z"
                  fill={skin}
                  stroke="#221C16"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                {/* Curled finger division creases */}
                <path d="M 520,605 L 520,620" stroke="#221C16" strokeWidth="3" strokeLinecap="round" />
                <path d="M 508,605 L 508,620" stroke="#221C16" strokeWidth="3" strokeLinecap="round" />
                <path d="M 496,603 L 496,618" stroke="#221C16" strokeWidth="3" strokeLinecap="round" />

                {/* Thumb tucked inward */}
                <path d="M 492,582 C 482,586 480,596 488,604" fill={skin} stroke="#221C16" strokeWidth="4" strokeLinecap="round" />

                {/* 3 Gold Knuckle Rings (Exact match to reference frame_001.png - frame_003.png) */}
                <rect x="522" y="605" width="8" height="6.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                <rect x="510" y="607" width="8.5" height="7" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
                <rect x="498" y="607" width="8.5" height="7" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.5" />
              </g>
            </g>
          )}
        </g>

        {/* 7. SHORT WIDE NECK & DOUBLE CHIN */}
        <g id="neck-group">
          {/* Thick sloped neck connecting head smoothly into torso */}
          <path
            d="M 270,360
               C 266,390 250,405 235,412
               C 275,425 365,425 405,412
               C 390,405 374,390 370,360
               Z"
            fill={skinShadow}
            stroke="#221C16"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          {/* Double chin crease folds */}
          <path d="M266 384 Q320 408 374 384" stroke="#9A623E" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M276 398 Q320 420 364 398" stroke="#9A623E" strokeWidth="4" strokeLinecap="round" fill="none" />
        </g>

        {/* 8. ICONIC HEAD & EXPRESSIVE FACE (Smiling Goofy 'HI!' Expression) */}
        <g id="head-group">
          {/* Head Shape: soft chubby pear shape with round cheeks and gentle chin */}
          <path
            d="M 246,300
               C 216,348 240,402 320,402
               C 400,402 424,348 394,300
               C 406,230 370,190 320,190
               C 270,190 234,230 246,300
               Z"
            fill={skin}
            stroke="#221C16"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />

          {/* Ears with yellow earring/earwax dot */}
          <ellipse cx="240" cy="316" rx="15" ry="22" fill={skin} stroke="#221C16" strokeWidth="5" />
          <circle cx="238" cy="328" r="3.5" fill="#FACC15" stroke="#854D0E" strokeWidth="1.2" />

          <ellipse cx="400" cy="316" rx="15" ry="22" fill={skin} stroke="#221C16" strokeWidth="5" />
          <circle cx="402" cy="328" r="3.5" fill="#FACC15" stroke="#854D0E" strokeWidth="1.2" />

          {/* Hair (Receding messy brown with cowlicks) or Shower Cap */}
          {!showShowerCap ? (
            <g id="hair">
              {/* Receding hairline shape */}
              <path
                d="M 240,300
                   C 230,225 275,188 320,188
                   C 365,188 410,225 400,300
                   C 392,266 374,242 355,246
                   C 336,250 326,228 312,232
                   C 296,236 285,250 268,246
                   C 252,242 242,266 240,300
                   Z"
                fill={hair}
                stroke="#221C16"
                strokeWidth="4.5"
              />
              {/* Stray antenna cowlicks on top */}
              <path d="M314 188 Q306 165 298 172" stroke={hair} strokeWidth="4.5" strokeLinecap="round" fill="none" />
              <path d="M326 188 Q338 162 346 168" stroke={hair} strokeWidth="4.5" strokeLinecap="round" fill="none" />
            </g>
          ) : (
            /* Pink shower cap with white polka dots */
            <g id="shower-cap">
              <ellipse cx="320" cy="215" rx="84" ry="58" fill="#F472B6" stroke="#221C16" strokeWidth="5.5" />
              <path
                d="M238 250 Q255 264 272 250 Q289 264 306 250 Q323 264 340 250 Q357 264 374 250 Q391 264 402 250"
                stroke="#BE185D"
                strokeWidth="5.5"
                fill="none"
              />
              <circle cx="280" cy="205" r="5.5" fill="#FFFFFF" opacity="0.9" />
              <circle cx="320" cy="190" r="6.5" fill="#FFFFFF" opacity="0.9" />
              <circle cx="360" cy="205" r="5.5" fill="#FFFFFF" opacity="0.9" />
              <circle cx="300" cy="228" r="5.5" fill="#FFFFFF" opacity="0.9" />
              <circle cx="340" cy="228" r="5.5" fill="#FFFFFF" opacity="0.9" />
              {/* Shower head spraying water on Dale's shower cap */}
              <g id="shower-fixture">
                <path d="M 120,130 L 220,130 L 250,155" stroke="#94A3B8" strokeWidth="8" strokeLinecap="round" fill="none" />
                <polygon points="242,142 272,166 250,188" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
                {[0, 1, 2, 3, 4].map((i) => (
                  <line
                    key={i}
                    x1={265 + i * 4}
                    y1={172 + i * 3}
                    x2={280 + i * 16}
                    y2={220 + ((frame * 12 + i * 20) % 45)}
                    stroke="#60A5FA"
                    strokeWidth="3"
                    strokeDasharray="6 4"
                    opacity="0.85"
                  />
                ))}
              </g>
            </g>
          )}

          {/* Heavy Unibrow with texture (Dynamic Arching based on expression) */}
          <g
            id="unibrow"
            transform={
              expression === 'shocked'
                ? 'translate(0, -12)'
                : expression === 'awkward'
                ? 'rotate(-2.5 320 270) translate(0, -3)'
                : undefined
            }
          >
            <path
              d="M 258,275
                 Q 290,265 320,272
                 Q 350,265 382,275
                 Q 360,260 320,262
                 Q 280,260 258,275
                 Z"
              fill="#23170E"
              stroke="#120B06"
              strokeWidth="4"
            />
          </g>

          {/* Cheerful/Goofy Pink Blush on cheeks */}
          <ellipse cx="260" cy="336" rx="18" ry="10" fill="#F43F5E" opacity={expression === 'blush' ? 0.65 : 0.38} />
          <ellipse cx="380" cy="336" rx="18" ry="10" fill="#F43F5E" opacity={expression === 'blush' ? 0.65 : 0.38} />

          {/* Floating pink heart for blushing daydream */}
          {expression === 'blush' && (
            <g transform={`translate(${375 + Math.sin(frame * 0.1) * 4}, ${168 + Math.cos(frame * 0.1) * 3})`}>
              <path
                d="M 12,21.35 l -1.45,-1.32 C 5.4,15.36 2,12.28 2,8.5 C 2,5.42 4.42,3 7.5,3 c 1.74,0 3.41,0.81 4.5,2.09 C 13.09,3.81 14.76,3 16.5,3 C 19.58,3 22,5.42 22,8.5 c 0,3.78 -3.4,6.86 -8.55,11.54 L 12,21.35 z"
                fill="#F43F5E"
                stroke="#BE123C"
                strokeWidth="1.5"
              />
            </g>
          )}

          {/* Nervous Cold Sweat Drop on temple for awkward roast moments */}
          {expression === 'awkward' && (
            <g id="awkward-sweat" transform={`translate(386, ${256 + Math.sin(frame * 0.15) * 2.5})`}>
              <path d="M 0,0 C -6,9 -6,15 0,20 C 6,15 6,9 0,0 Z" fill="#60A5FA" stroke="#1D4ED8" strokeWidth="1.8" />
              <circle cx="-1.5" cy="11" r="1.8" fill="#FFFFFF" opacity="0.85" />
            </g>
          )}

          {/* Tired Eye Bags (Purple crescents) */}
          <path d="M262 312 Q288 330 314 312" stroke="#9333EA" strokeWidth="4" opacity="0.5" fill="none" />
          <path d="M326 312 Q352 330 378 312" stroke="#9333EA" strokeWidth="4" opacity="0.5" fill="none" />

          {/* Sclera & Pupils with Blink & Live Gaze */}
          {(() => {
            const isDrinking = expression === 'drinking';
            const curGazeX = isDrinking ? -3 : gazeShiftX;
            const curGazeY = isDrinking ? 4.5 : gazeShiftY;
            const curScaleY = expression === 'blush' ? 0.08 : isDrinking ? 0.65 : blinkScaleY;
            return (
              <>
                <g transform={`scale(1, ${curScaleY})`} style={{ transformOrigin: '288px 296px' }}>
                  <ellipse cx="288" cy="296" rx="19" ry="16" fill="#FFFFFF" stroke="#221C16" strokeWidth="3.8" />
                  <circle cx={290 + curGazeX} cy={294 + curGazeY} r={expression === 'shocked' ? 4.5 : 6.5} fill="#3B2616" />
                  <circle cx={293 + curGazeX} cy={291 + curGazeY} r={expression === 'shocked' ? 1.5 : 2.2} fill="#FFFFFF" />
                </g>

                <g transform={`scale(1, ${curScaleY})`} style={{ transformOrigin: '352px 296px' }}>
                  <ellipse cx="352" cy="296" rx="19" ry="16" fill="#FFFFFF" stroke="#221C16" strokeWidth="3.8" />
                  <circle cx={350 + curGazeX} cy={294 + curGazeY} r={expression === 'shocked' ? 4.5 : 6.5} fill="#3B2616" />
                  <circle cx={353 + curGazeX} cy={291 + curGazeY} r={expression === 'shocked' ? 1.5 : 2.2} fill="#FFFFFF" />
                </g>
              </>
            );
          })()}

          {/* Upward curved smiling eyelids (or blushing eye arcs) */}
          {expression === 'blush' ? (
            <g stroke="#221C16" strokeWidth="4.5" strokeLinecap="round" fill="none">
              <path d="M 272,298 Q 288,284 304,298" />
              <path d="M 336,298 Q 352,284 368,298" />
            </g>
          ) : (
            <>
              <path d="M269 292 Q288 284 307 292" stroke="#221C16" strokeWidth="4" fill="none" />
              <path d="M333 292 Q352 284 371 292" stroke="#221C16" strokeWidth="4" fill="none" />
            </>
          )}

          {/* Big Square Glasses (Black frames, tape bridge, cracked lens) */}
          <g id="glasses">
            <rect x="260" y="276" width="52" height="44" rx="10" fill="rgba(255,255,255,0.22)" stroke="#171717" strokeWidth="6" />
            <path d="M270 280 L292 300 L284 316" stroke="#171717" strokeWidth="2.8" fill="none" />

            <rect x="328" y="276" width="52" height="44" rx="10" fill="rgba(255,255,255,0.22)" stroke="#171717" strokeWidth="6" />

            <line x1="312" y1="296" x2="328" y2="296" stroke="#171717" strokeWidth="6" />
            <rect x="312" y="286" width="16" height="20" rx="3" fill="#F8FAFC" stroke="#64748B" strokeWidth="2" />
            <line x1="320" y1="288" x2="320" y2="304" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="3 2" />

            <line x1="260" y1="294" x2="240" y2="312" stroke="#171717" strokeWidth="5" />
            <line x1="380" y1="294" x2="400" y2="312" stroke="#171717" strokeWidth="5" />
          </g>

          {/* Bulbous Nose with Nostrils */}
          <g id="nose">
            <path
              d="M310 304 C308 332 294 340 308 350 C316 355 324 355 332 350 C346 340 332 332 330 304 Z"
              fill={skin}
              stroke="#221C16"
              strokeWidth="5"
            />
            <circle cx="312" cy="344" r="3.2" fill="#784B2B" />
            <circle cx="328" cy="344" r="3.2" fill="#784B2B" />
          </g>

          {/* 5-O'Clock Shadow */}
          <g id="stubble">
            <path
              d="M265 345 Q320 358 375 345 C380 385 365 402 320 402 C275 402 260 385 265 345 Z"
              fill="#9A6E4F"
              opacity="0.32"
            />
            <g fill="#432E1E" opacity="0.8">
              <circle cx="285" cy="366" r="2" />
              <circle cx="296" cy="370" r="2" />
              <circle cx="306" cy="366" r="2" />
              <circle cx="334" cy="366" r="2" />
              <circle cx="344" cy="370" r="2" />
              <circle cx="355" cy="366" r="2" />
              <circle cx="295" cy="386" r="2" />
              <circle cx="308" cy="392" r="2" />
              <circle cx="320" cy="394" r="2" />
              <circle cx="332" cy="392" r="2" />
              <circle cx="345" cy="386" r="2" />
            </g>
          </g>

          {/* Concentric Target Pimples */}
          <g id="acne-zits">
            <g transform="translate(300, 230)">
              <circle cx="0" cy="0" r="7.5" fill="#EF4444" opacity="0.3" />
              <circle cx="0" cy="0" r="5.5" fill="#DC2626" />
              <circle cx="0" cy="0" r="2.8" fill="#FEF08A" />
              <circle cx="0" cy="0" r="1.2" fill="#FFFFFF" />
            </g>
            <g transform="translate(340, 226)">
              <circle cx="0" cy="0" r="8" fill="#EF4444" opacity="0.3" />
              <circle cx="0" cy="0" r="6" fill="#DC2626" />
              <circle cx="0" cy="0" r="3" fill="#FEF08A" />
              <circle cx="0" cy="0" r="1.3" fill="#FFFFFF" />
            </g>
            <circle cx="320" cy="216" r="4" fill="#DC2626" />

            <g transform="translate(256, 332)">
              <circle cx="0" cy="0" r="8" fill="#EF4444" opacity="0.3" />
              <circle cx="0" cy="0" r="6" fill="#DC2626" />
              <circle cx="0" cy="0" r="3" fill="#FEF08A" />
              <circle cx="0" cy="0" r="1.3" fill="#FFFFFF" />
            </g>
            <circle cx="272" cy="348" r="4.5" fill="#DC2626" />
            <circle cx="260" cy="362" r="4" fill="#B91C1C" />

            <g transform="translate(384, 332)">
              <circle cx="0" cy="0" r="8" fill="#EF4444" opacity="0.3" />
              <circle cx="0" cy="0" r="6" fill="#DC2626" />
              <circle cx="0" cy="0" r="3" fill="#FEF08A" />
              <circle cx="0" cy="0" r="1.3" fill="#FFFFFF" />
            </g>
            <circle cx="368" cy="348" r="4.5" fill="#DC2626" />
            <circle cx="380" cy="362" r="4" fill="#B91C1C" />

            <g transform="translate(320, 382)">
              <circle cx="0" cy="0" r="6" fill="#DC2626" />
              <circle cx="0" cy="0" r="2.6" fill="#FEF08A" />
            </g>
          </g>

          {/* Mouth: Wide Goofy "HI!" Smile showing crooked yellow teeth with dynamic talking */}
          <g id="mouth" transform={`translate(0, ${jawDrop})`}>
            {expression === 'drinking' ? (
              <g id="drinking-mouth">
                {/* Natural compact mouth cavity with crooked yellow teeth matching frame_009.png */}
                <path
                  d="M 292,364
                     C 305,360 322,360 334,365
                     C 336,378 326,388 312,388
                     C 298,388 290,378 292,364
                     Z"
                  fill="#3B1D16"
                  stroke="#221C16"
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                {/* Tongue inside cavity */}
                <ellipse cx="313" cy="382" rx="12" ry="5" fill="#DC2626" />

                {/* Crooked yellow teeth on lower jaw visible below milk spout */}
                <rect x="296" y="372" width="7" height="9" rx="1.5" fill="#FDE047" stroke="#78350F" strokeWidth="1" transform="rotate(-6 299 376)" />
                <rect x="304" y="373" width="7.5" height="9.5" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1" />
                <rect x="312" y="373" width="7" height="9" rx="1.5" fill="#EAB308" stroke="#78350F" strokeWidth="1" transform="rotate(4 315 377)" />
                <rect x="320" y="371" width="6.5" height="8.5" rx="1.5" fill="#FDE047" stroke="#78350F" strokeWidth="1" transform="rotate(8 323 375)" />

                {/* Curdled white Greek yogurt / expired milk drop dripping on chin */}
                <path
                  d="M 310,386
                     Q 312,398 310,405
                     Q 308,398 310,386
                     Z"
                  fill="#FFFFFF"
                  stroke="#E2E8F0"
                  strokeWidth="0.8"
                />
                <circle cx="310" cy="407" r="2.8" fill="#FFFFFF" />
              </g>
            ) : expression === 'awkward' ? (
              <g id="awkward-mouth">
                {/* Nervous wavy clenched mouth cavity */}
                <path
                  d="M 286,366
                     C 302,362 338,362 354,366
                     C 356,380 342,386 320,386
                     C 298,386 284,380 286,366
                     Z"
                  fill="#4E1515"
                  stroke="#221C16"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                {/* Clenched yellow teeth grid */}
                <rect x="290" y="364" width="8" height="12" rx="1.5" fill="#FDE047" stroke="#221C16" strokeWidth="1" />
                <rect x="299" y="364" width="9" height="12" rx="1.5" fill="#FACC15" stroke="#221C16" strokeWidth="1" />
                <rect x="309" y="364" width="9" height="12" rx="1.5" fill="#EAB308" stroke="#221C16" strokeWidth="1" />
                <rect x="319" y="364" width="9" height="12" rx="1.5" fill="#FDE047" stroke="#221C16" strokeWidth="1" />
                <rect x="329" y="364" width="9" height="12" rx="1.5" fill="#FACC15" stroke="#221C16" strokeWidth="1" />
                <rect x="339" y="364" width="8" height="12" rx="1.5" fill="#EAB308" stroke="#221C16" strokeWidth="1" />
                {/* Horizontal tooth separation line */}
                <line x1="288" y1="370" x2="352" y2="370" stroke="#221C16" strokeWidth="1.5" />
                {/* Nervous squiggly lip contour */}
                <path d="M 282,366 Q 300,360 320,366 Q 340,372 358,366" stroke="#221C16" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              </g>
            ) : expression === 'shocked' ? (
              <g id="shocked-mouth">
                {/* Wide circular agape 'O' gasp mouth */}
                <ellipse cx="320" cy="378" rx="20" ry="24" fill="#3B1010" stroke="#221C16" strokeWidth="5" />
                {/* 3 Yellow teeth at top rim */}
                <rect x="310" y="356" width="7" height="8" rx="1" fill="#FDE047" stroke="#221C16" strokeWidth="1" />
                <rect x="318" y="355" width="8" height="9" rx="1" fill="#FACC15" stroke="#221C16" strokeWidth="1" />
                <rect x="327" y="356" width="7" height="8" rx="1" fill="#EAB308" stroke="#221C16" strokeWidth="1" />
                {/* Red tongue inside throat */}
                <ellipse cx="320" cy="394" rx="12" ry="6" fill="#DC2626" />
              </g>
            ) : expression === 'neutral' ? (
              <g id="neutral-mouth">
                {/* Deadpan droopy straight mouth line */}
                <path d="M 292,374 Q 320,370 348,374" stroke="#221C16" strokeWidth="5" strokeLinecap="round" fill="none" />
                <path d="M 290,372 L 293,377" stroke="#221C16" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M 350,372 L 347,377" stroke="#221C16" strokeWidth="3.5" strokeLinecap="round" />
              </g>
            ) : expression === 'blush' ? (
              <g id="blush-mouth">
                {/* Cute small shy smile */}
                <path d="M 302,366 Q 320,378 338,366" stroke="#221C16" strokeWidth="4.5" strokeLinecap="round" fill="none" />
              </g>
            ) : (
              <>
                <path
                  d={`M 284,360
                     Q 320,${352 - mouthOpen * 0.25} 356,360
                     C 358,${388 + mouthOpen} 344,${395 + mouthOpen} 320,${395 + mouthOpen}
                     C 296,${395 + mouthOpen} 282,${388 + mouthOpen} 284,360
                     Z`}
                  fill="#4E1515"
                  stroke="#221C16"
                  strokeWidth="5"
                  strokeLinejoin="round"
                />
                {/* Teeth */}
                {!showBraces ? (
                  <g id="yellow-teeth">
                    <rect x="294" y="358" width="9" height="11" rx="1.5" fill="#FDE047" stroke="#221C16" strokeWidth="1.2" />
                    <rect x="306" y="357" width="10" height="13" rx="1.5" fill="#FACC15" stroke="#221C16" strokeWidth="1.2" transform="rotate(7 311 363)" />
                    <rect x="322" y="358" width="9" height="12" rx="1.5" fill="#EAB308" stroke="#221C16" strokeWidth="1.2" transform="rotate(-7 326 364)" />
                    <rect x="334" y="359" width="8" height="10" rx="1.5" fill="#FDE047" stroke="#221C16" strokeWidth="1.2" />
                    <rect x="314" y={380 + mouthOpen * 0.8} width="10" height="8" rx="1.5" fill="#FACC15" stroke="#221C16" strokeWidth="1.2" />
                  </g>
                ) : (
                  <g id="braces">
                    <rect x="292" y="358" width="56" height="10" rx="1.5" fill="#FFFFFF" stroke="#221C16" strokeWidth="1.2" />
                    <line x1="290" y1="363" x2="350" y2="363" stroke="#0284C7" strokeWidth="3.2" />
                    <rect x="296" y="361" width="4.5" height="4.5" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
                    <rect x="308" y="361" width="4.5" height="4.5" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
                    <rect x="320" y="361" width="4.5" height="4.5" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
                    <rect x="332" y="361" width="4.5" height="4.5" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
                    <rect x="344" y="361" width="4.5" height="4.5" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
                  </g>
                )}
              </>
            )}
          </g>
        </g>

        {/* FOREGROUND ACTION: DRINKING EXPIRED MILK / YOGURT CARTON (Matching frame_009.png 1:1) */}
        {expression === 'drinking' && (
          <g id="drinking-action-foreground">
            {/* 1. Forearm: Chunky fleshy cartoon arm matching Dale's left arm proportions */}
            <path
              d="M 486,470
                 L 354,394
                 C 342,388 330,400 338,414
                 C 358,446 410,488 450,512
                 C 472,514 482,492 486,470
                 Z"
              fill={skin}
              stroke="#221C16"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />

            {/* 4 Forearm hair carets along top edge matching frame_009.png */}
            <g stroke="#543A26" strokeWidth="2.8" strokeLinecap="round" fill="none">
              <path d="M 466,457 L 473,444" />
              <path d="M 436,440 L 443,427" />
              <path d="M 406,423 L 413,410" />
              <path d="M 376,406 L 383,393" />
            </g>

            {/* 2. Sleeve Drape Over Arm (Exact standard right sleeve covering shoulder and arm root) */}
            <path
              d="M 452,416
                 C 482,432 506,450 516,470
                 C 500,484 470,486 452,482
                 C 448,460 448,438 452,416
                 Z"
              fill={shirt}
              stroke="#221C16"
              strokeWidth="5.5"
              strokeLinejoin="round"
            />
            {/* Sleeve armpit shadow */}
            <ellipse cx="462" cy="466" rx="18" ry="22" fill={shirtShadow} opacity="0.85" />
            {/* Sleeve wrinkle crease */}
            <path d="M 488,446 Q 476,460 468,472" stroke={shirtShadow} strokeWidth="3" fill="none" strokeLinecap="round" />

            {/* 3. Authentic Milk Carton Tipped into Mouth (Under nose, matching frame_009.png) */}
            <g transform="translate(322, 356) rotate(-38)">
              {/* Drop shadow */}
              <path d="M -14,4 L 36,-4 L 36,54 L -14,64 Z" fill="rgba(0,0,0,0.18)" />

              {/* Front Face (White panel facing left) */}
              <polygon
                points="-14,4 0,11 0,58 -14,51"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="4"
                strokeLinejoin="round"
              />

              {/* Side Face (Vibrant Blue panel facing right) */}
              <polygon
                points="0,11 36,-3 36,47 0,58"
                fill="#2563EB"
                stroke="#1E293B"
                strokeWidth="4"
                strokeLinejoin="round"
              />

              {/* Expiration date / nutrition green dots on front face */}
              <circle cx="-7" cy="45" r="2.8" fill="#84CC16" />
              <circle cx="-7" cy="36" r="2.8" fill="#84CC16" />

              {/* Gable Top - Front Slant (White) */}
              <polygon
                points="-14,4 0,11 0,0 -14,-7"
                fill="#F1F5F9"
                stroke="#1E293B"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />

              {/* Gable Top - Side Slant (Light Blue) */}
              <polygon
                points="0,11 36,-3 36,-15 0,0"
                fill="#60A5FA"
                stroke="#1E293B"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />

              {/* Gable Ridge / Fin Peak */}
              <polygon
                points="-14,-7 0,0 36,-15 22,-19"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />

              {/* Open Spout Peak (Tipped right into Dale's mouth) */}
              <polygon
                points="-14,4 -21,-3 -14,-7 -7,-4"
                fill="#FFFFFF"
                stroke="#1E293B"
                strokeWidth="3.5"
                strokeLinejoin="round"
              />
              <polygon
                points="-21,-3 -14,4 -10,0"
                fill="#93C5FD"
                stroke="#1E293B"
                strokeWidth="2.8"
                strokeLinejoin="round"
              />

              {/* Bold White "MILK" text on blue side */}
              <text
                x="5"
                y="32"
                fontSize="13"
                fontWeight="900"
                fontFamily="Impact, Arial Black, sans-serif"
                fill="#FFFFFF"
                letterSpacing="1"
                transform="skewY(-20)"
              >
                MILK
              </text>
            </g>

            {/* 4. Chunky Cartoon Hand Cupping the Carton (Matching frame_009.png) */}
            <g id="hand-holding-carton">
              {/* Palm / Fist Base cupping carton bottom corner */}
              <ellipse cx="348" cy="404" rx="16" ry="14" fill={skin} stroke="#221C16" strokeWidth="4.5" />
              {/* Rounded thumb holding front of carton */}
              <circle cx="334" cy="392" r="8.5" fill={skin} stroke="#221C16" strokeWidth="4" />
              {/* Knuckle curve creases */}
              <path d="M 354,396 Q 350,404 352,412" stroke="#221C16" strokeWidth="2.8" fill="none" strokeLinecap="round" />
            </g>
          </g>
        )}

        {/* 9. BUZZING FLIES (Foreground with Lissajous organic flight) */}
        {showFlies && (
          <g id="flies">
            <g transform={`translate(${fly1X}, ${fly1Y})`}>
              <ellipse cx="0" cy="0" rx="5" ry="4" fill="#18181B" />
              <ellipse cx="-3" cy="-5" rx="4" ry="2" fill="#FFFFFF" opacity="0.9" transform={`rotate(${-30 + fly1Wing})`} />
              <ellipse cx="3" cy="-5" rx="4" ry="2" fill="#FFFFFF" opacity="0.9" transform={`rotate(${30 - fly1Wing})`} />
              <path d="M-8 8 Q-12 2 -4 -4" stroke="#71717A" strokeWidth="1.5" strokeDasharray="2 2" fill="none" />
            </g>

            <g transform={`translate(${fly2X}, ${fly2Y})`}>
              <ellipse cx="0" cy="0" rx="5" ry="4" fill="#18181B" />
              <ellipse cx="-3" cy="-5" rx="4" ry="2" fill="#FFFFFF" opacity="0.9" transform={`rotate(${-30 + fly2Wing})`} />
              <ellipse cx="3" cy="-5" rx="4" ry="2" fill="#FFFFFF" opacity="0.9" transform={`rotate(${30 - fly2Wing})`} />
              <path d="M-8 8 Q-14 4 -6 -6" stroke="#71717A" strokeWidth="1.5" strokeDasharray="2 2" fill="none" />
            </g>

            <g transform={`translate(${fly3X}, ${fly3Y})`}>
              <ellipse cx="0" cy="0" rx="5" ry="4" fill="#18181B" />
              <ellipse cx="-3" cy="-5" rx="4" ry="2" fill="#FFFFFF" opacity="0.9" transform={`rotate(${-30 + fly3Wing})`} />
              <ellipse cx="3" cy="-5" rx="4" ry="2" fill="#FFFFFF" opacity="0.9" transform={`rotate(${30 - fly3Wing})`} />
              <path d="M8 8 Q14 4 6 -6" stroke="#71717A" strokeWidth="1.5" strokeDasharray="2 2" fill="none" />
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};
