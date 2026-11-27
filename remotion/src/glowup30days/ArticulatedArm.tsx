import React from 'react';

export interface ArticulatedArmProps {
  side: 'left' | 'right';
  shoulderPivot: { x: number; y: number };
  shoulderAngle: number; // degrees (positive = clockwise, negative = counter-clockwise)
  elbowAngle: number;    // degrees (positive = clockwise, negative = counter-clockwise)
  wristAngle: number;    // degrees
  handPose?: 'fist' | 'point' | 'hold_deodorant' | 'pinch' | 'open' | 'scratch' | 'reach' | 'hold_tweezers' | 'touch_brow' | 'hold_brush' | 'thumbs_up';
  skinTone?: string;
  skinShadow?: string;
  outlineColor?: string;
  strokeWidth?: number;
  opacity?: number;
  chalkTrails?: boolean;
  frostSparkles?: boolean;
  frame?: number;
}

/**
 * Articulated 3-Joint Hierarchical Kinematic Limb Rigging:
 * Joint 1: Glenohumeral Shoulder Pivot -> Deltoid & Bicep (Organic low-profile anatomical shoulder)
 * Joint 2: Cubital Elbow Joint -> Forearm (Seamless volumetric elbow blend)
 * Joint 3: Radiocarpal Wrist Joint -> Hand (Expressive Volumetric Cartoon Hands, NO FLOATING CUBES)
 */
export const ArticulatedArm: React.FC<ArticulatedArmProps> = ({
  side,
  shoulderPivot,
  shoulderAngle,
  elbowAngle,
  wristAngle,
  handPose = 'fist',
  skinTone = '#F5CCA6',
  skinShadow = '#DEAA7E',
  outlineColor = '#221C16',
  strokeWidth = 5.2,
  opacity = 1,
  chalkTrails = false,
  frostSparkles = false,
  frame = 0,
}) => {
  const isLeft = side === 'left';

  // Proportional cartoon segment lengths
  const upperArmLength = 114;
  const forearmLength = 104;

  // Animated sparkle cycle for deodorant effect
  const sparkleRot = (frame * 6) % 360;
  const sparklePulse = 0.8 + Math.sin(frame * 0.3) * 0.25;

  return (
    <g
      id={`${side}-articulated-arm-system`}
      opacity={opacity}
      style={{ transformOrigin: `${shoulderPivot.x}px ${shoulderPivot.y}px` }}
    >
      {/* ========================================================= */}
      {/* JOINT 1: SHOULDER PIVOT & UPPER ARM SEGMENT               */}
      {/* ========================================================= */}
      <g transform={`translate(${shoulderPivot.x}, ${shoulderPivot.y}) rotate(${shoulderAngle})`}>
        {/* Low-profile deltoid cap that conforms to the torso slope without poking up */}
        <ellipse cx="0" cy="8" rx="36" ry="24" fill={skinTone} />

        {/* Upper Arm Organic Fleshy Body: Width 72px bicep tapering to 66px elbow */}
        <path
          d="M -36,8
             C -38,38 -36,75 -32,114
             C -32,122 32,122 32,114
             C 36,75 38,38 36,8
             C 24,-2 -24,-2 -36,8
             Z"
          fill={skinTone}
        />

        {/* Deltoid & Bicep Outer Contour Outline (Smooth gentle curvature) */}
        <path
          d={
            isLeft
              ? "M -12,-1 C -26,1 -36,8 -36,20 C -38,50 -36,82 -32,114"
              : "M 12,-1 C 26,1 36,8 36,20 C 38,50 36,82 32,114"
          }
          fill="none"
          stroke={outlineColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        {/* Inner Arm Contour Outline */}
        <path
          d={
            isLeft
              ? "M 34,16 C 36,52 35,84 32,114"
              : "M -34,16 C -36,52 -35,84 -32,114"
          }
          fill="none"
          stroke={outlineColor}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />

        {/* Bicep Inner Depth Shadow */}
        <path
          d={`M ${isLeft ? -18 : 18},24 C ${isLeft ? -16 : 16},58 ${isLeft ? -20 : 20},88 ${isLeft ? -22 : 22},108`}
          stroke={skinShadow}
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />

        {/* Soft, natural comic arm hairs (subtle angled tufts, NOT harsh spikes) */}
        <g stroke="#785338" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.75">
          <path d={isLeft ? "M -34,42 Q -38,40 -40,43" : "M 34,42 Q 38,40 40,43"} />
          <path d={isLeft ? "M -35,68 Q -40,66 -42,70" : "M 35,68 Q 40,66 42,70"} />
          <path d={isLeft ? "M -33,94 Q -37,92 -39,96" : "M 33,94 Q 37,92 39,96"} />
        </g>

        {/* ========================================================= */}
        {/* JOINT 2: ELBOW JOINT & FOREARM SEGMENT                     */}
        {/* ========================================================= */}
        <g transform={`translate(0, ${upperArmLength}) rotate(${elbowAngle})`}>
          {/* Seamless Elbow Overlap Disc */}
          <circle cx="0" cy="0" r="33" fill={skinTone} />

          {/* Forearm Organic Fleshy Body: 66px at elbow, bulges to 68px, tapers to 54px wrist */}
          <path
            d="M -33,0
               C -36,32 -33,68 -27,104
               C -27,110 27,110 27,104
               C 33,68 36,32 33,0
               Z"
            fill={skinTone}
          />

          {/* Lateral Forearm Outlines */}
          <path
            d="M -33,0 C -36,32 -33,68 -27,104"
            fill="none"
            stroke={outlineColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />
          <path
            d="M 33,0 C 36,32 33,68 27,104"
            fill="none"
            stroke={outlineColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
          />

          {/* Natural Inner Elbow Crease (Warm skin shadow tone) */}
          <path d="M -14,2 Q 0,8 14,2" stroke={skinShadow} strokeWidth="3" fill="none" strokeLinecap="round" />

          {/* Forearm Muscle Highlight */}
          <path
            d={`M ${isLeft ? 16 : -16},12 C ${isLeft ? 20 : -20},40 ${isLeft ? 18 : -18},72 ${isLeft ? 14 : -14},92`}
            stroke="rgba(255, 255, 255, 0.28)"
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />

          {/* Subtle Forearm Hairs */}
          <g stroke="#785338" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.75">
            <path d={isLeft ? "M -32,30 Q -36,28 -38,32" : "M 32,30 Q 36,28 38,32"} />
            <path d={isLeft ? "M -30,60 Q -34,58 -36,62" : "M 30,60 Q 34,58 36,62"} />
            <path d={isLeft ? "M -27,86 Q -31,84 -33,88" : "M 27,86 Q 31,84 33,88"} />
          </g>

          {/* ========================================================= */}
          {/* JOINT 3: WRIST JOINT & AUTHENTIC CARTOON HAND POSES        */}
          {/* ========================================================= */}
          <g transform={`translate(0, ${forearmLength}) rotate(${wristAngle})`}>
            {/* Seamless Wrist Overlap Disc */}
            <circle cx="0" cy="0" r="27" fill={skinTone} />

            {/* Subtle Wrist Crease in skin shadow */}
            <path d="M -15,-2 Q 0,3 15,-2" stroke={skinShadow} strokeWidth="2.5" fill="none" strokeLinecap="round" />

            {/* ------------------------------------------------------- */}
            {/* POSE A: 'fist' (Volumetric Cartoon Fist - Natural Hands)*/}
            {/* ------------------------------------------------------- */}
            {handPose === 'fist' && (
              <g id={`${side}-hand-fist`}>
                {/* Main Palm Silhouette with organic knuckles */}
                <path
                  d="M -24,8
                     C -27,18 -26,34 -18,38
                     C -10,42 10,42 18,38
                     C 26,34 27,18 24,8
                     C 16,3 -16,3 -24,8
                     Z"
                  fill={skinTone}
                  stroke={outlineColor}
                  strokeWidth={strokeWidth}
                  strokeLinejoin="round"
                />

                {/* 4 Folded Finger Knuckles with Natural Skin Shadow Lines */}
                {/* Index finger */}
                <path
                  d="M -19,16 C -19,30 -9,32 -8,18"
                  fill="none"
                  stroke={outlineColor}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {/* Middle finger */}
                <path
                  d="M -8,18 C -8,33 5,33 5,18"
                  fill="none"
                  stroke={outlineColor}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                {/* Ring finger */}
                <path
                  d="M 5,18 C 5,32 18,30 18,16"
                  fill="none"
                  stroke={outlineColor}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />

                {/* Knuckle highlight cushions */}
                <ellipse cx="-13" cy="30" rx="3.5" ry="2" fill="rgba(255, 255, 255, 0.3)" />
                <ellipse cx="-1" cy="31" rx="4" ry="2" fill="rgba(255, 255, 255, 0.3)" />
                <ellipse cx="11" cy="29" rx="3.5" ry="2" fill="rgba(255, 255, 255, 0.3)" />

                {/* Tucked Fleshy Thumb Folding Over Index */}
                <path
                  d={
                    isLeft
                      ? "M -20,10 C -30,14 -26,28 -14,26 C -8,25 -7,16 -12,11 Z"
                      : "M 20,10 C 30,14 26,28 14,26 C 8,25 7,16 12,11 Z"
                  }
                  fill={skinTone}
                  stroke={outlineColor}
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                {/* Thumb knuckle crease */}
                <path
                  d={isLeft ? "M -20,17 Q -15,19 -11,17" : "M 20,17 Q 15,19 11,17"}
                  stroke={skinShadow}
                  strokeWidth="2.2"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* ------------------------------------------------------- */}
            {/* POSE B: 'point' (Expressive Pointing Hand)              */}
            {/* ------------------------------------------------------- */}
            {handPose === 'point' && (
              <g id={`${side}-hand-point`}>
                {/* Palm Base */}
                <ellipse cx="0" cy="16" rx="24" ry="18" fill={skinTone} stroke={outlineColor} strokeWidth={strokeWidth} />

                {/* Extended Cartoon Index Finger Along +Y */}
                <rect
                  x="-9"
                  y="14"
                  width="18"
                  height="64"
                  rx="9"
                  fill={skinTone}
                  stroke={outlineColor}
                  strokeWidth={strokeWidth}
                />
                {/* Knuckle Crease Lines */}
                <line x1="-7" y1="38" x2="7" y2="38" stroke={skinShadow} strokeWidth="2.8" strokeLinecap="round" />
                <line x1="-6" y1="56" x2="6" y2="56" stroke={skinShadow} strokeWidth="2.8" strokeLinecap="round" />
                {/* Fingernail Highlight at Tip */}
                <path d="M -5,70 Q 0,74 5,70" stroke="#FFFFFF" strokeWidth="2.2" fill="none" opacity="0.85" />

                {/* Curled Middle, Ring, Pinky Fingers */}
                <ellipse cx={isLeft ? 12 : -12} cy="22" rx="10" ry="14" fill={skinTone} stroke={outlineColor} strokeWidth="3.2" />
                <ellipse cx={isLeft ? 14 : -14} cy="28" rx="8" ry="11" fill={skinTone} stroke={outlineColor} strokeWidth="3" />

                {/* Tucked Thumb */}
                <path
                  d={`M ${isLeft ? -14 : 14},6 C ${isLeft ? -24 : 24},12 ${isLeft ? -18 : 18},24 ${isLeft ? -5 : 5},22 Z`}
                  fill={skinTone}
                  stroke={outlineColor}
                  strokeWidth="3.2"
                />
              </g>
            )}

            {/* ------------------------------------------------------- */}
            {/* POSE C: 'touch_brow' (DELICATE BROW TUGGING FROM SIDE)  */}
            {/* ------------------------------------------------------- */}
            {handPose === 'touch_brow' && (
              <g id={`${side}-hand-touch-brow`}>
                {/* Palm Base */}
                <ellipse cx="0" cy="14" rx="22" ry="16" fill={skinTone} stroke={outlineColor} strokeWidth={strokeWidth} />

                {/* Curled back fingers (middle, ring, pinky) */}
                <ellipse cx={isLeft ? 12 : -12} cy="20" rx="9" ry="12" fill={skinTone} stroke={outlineColor} strokeWidth="3" />
                <ellipse cx={isLeft ? 15 : -15} cy="28" rx="7" ry="10" fill={skinTone} stroke={outlineColor} strokeWidth="2.8" />

                {/* Extended Index Finger reaching toward unibrow bridge */}
                <path
                  d="M -7,10
                     C -10,25 -6,52 0,60
                     C 6,56 8,30 5,10
                     Z"
                  fill={skinTone}
                  stroke={outlineColor}
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                {/* Knuckle creases */}
                <line x1="-4" y1="32" x2="4" y2="32" stroke={skinShadow} strokeWidth="2.2" strokeLinecap="round" />
                <line x1="-3" y1="46" x2="3" y2="46" stroke={skinShadow} strokeWidth="2.2" strokeLinecap="round" />

                {/* Thumb clamping against index tip */}
                <path
                  d={
                    isLeft
                      ? "M -14,8 C -22,18 -16,40 -2,46 C 0,42 -4,26 -6,14 Z"
                      : "M 14,8 C 22,18 16,40 2,46 C 0,42 4,26 6,14 Z"
                  }
                  fill={skinTone}
                  stroke={outlineColor}
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
                {/* Contact pinch point */}
                <circle cx="0" cy="56" r="3" fill="#EF4444" opacity="0.6" />
              </g>
            )}

            {/* ------------------------------------------------------- */}
            {/* POSE D: 'reach' (REACHING DOWN INTO VANITY DRAWER)      */}
            {/* ------------------------------------------------------- */}
            {handPose === 'reach' && (
              <g id={`${side}-hand-reach`}>
                <ellipse cx="0" cy="14" rx="24" ry="18" fill={skinTone} stroke={outlineColor} strokeWidth={strokeWidth} />

                {/* 4 Extended Reaching Fingers in Perspective (Longest in middle) */}
                {/* Index Finger */}
                <rect x="-16" y="14" width="9.5" height="38" rx="4.8" fill={skinTone} stroke={outlineColor} strokeWidth="3.2" />
                {/* Middle Finger */}
                <rect x="-5" y="16" width="10.5" height="46" rx="5.2" fill={skinTone} stroke={outlineColor} strokeWidth="3.2" />
                {/* Ring Finger */}
                <rect x="6.5" y="14" width="9.5" height="40" rx="4.8" fill={skinTone} stroke={outlineColor} strokeWidth="3.2" />
                {/* Pinky Finger */}
                <rect x="17.5" y="12" width="8" height="30" rx="4" fill={skinTone} stroke={outlineColor} strokeWidth="2.8" />

                {/* Fingernail Highlights */}
                <path d="M -14,48 Q -11.2,50 -8.5,48" stroke="#FFFFFF" strokeWidth="1.8" fill="none" opacity="0.8" />
                <path d="M -3,58 Q 0.2,60 3.5,58" stroke="#FFFFFF" strokeWidth="1.8" fill="none" opacity="0.8" />
                <path d="M 8.5,50 Q 11.2,52 14,50" stroke="#FFFFFF" strokeWidth="1.8" fill="none" opacity="0.8" />

                {/* Splayed Thumb Reaching Outward */}
                <path
                  d={
                    isLeft
                      ? "M -18,8 C -30,12 -28,26 -16,24 Z"
                      : "M 18,8 C 30,12 28,26 16,24 Z"
                  }
                  fill={skinTone}
                  stroke={outlineColor}
                  strokeWidth="3.2"
                />
              </g>
            )}

            {/* ------------------------------------------------------- */}
            {/* POSE E: 'hold_tweezers' (PRECISION GRIP ON RUSTY TWEEZERS)*/}
            {/* ------------------------------------------------------- */}
            {handPose === 'hold_tweezers' && (
              <g id={`${side}-hand-tweezers`}>
                {/* Palm Base */}
                <ellipse cx="0" cy="16" rx="24" ry="18" fill={skinTone} stroke={outlineColor} strokeWidth={strokeWidth} />

                {/* Curled back fingers (middle, ring, pinky) */}
                <ellipse cx={isLeft ? 12 : -12} cy="22" rx="11" ry="14" fill={skinTone} stroke={outlineColor} strokeWidth="3.2" />
                <ellipse cx={isLeft ? 14 : -14} cy="30" rx="9" ry="12" fill={skinTone} stroke={outlineColor} strokeWidth="3" />

                {/* THE RUSTY CLINTON-ERA TWEEZERS (Held firmly in hand, pointing forward) */}
                <g id="held-tweezers" transform="translate(0, 10)">
                  {/* Steel Tweezer Shank with Rust Patina */}
                  <path
                    d="M -7,0 L -5,40 Q -4,65 -1,78 L 1,78 Q 4,65 5,40 L 7,0 Z"
                    fill="#94A3B8"
                    stroke="#1E293B"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                  {/* Grip Ribs */}
                  <line x1="-6" y1="20" x2="-2" y2="20" stroke="#1E293B" strokeWidth="2" />
                  <line x1="2" y1="20" x2="6" y2="20" stroke="#1E293B" strokeWidth="2" />
                  <line x1="-5.5" y1="28" x2="-1.5" y2="28" stroke="#1E293B" strokeWidth="2" />
                  <line x1="1.5" y1="28" x2="5.5" y2="28" stroke="#1E293B" strokeWidth="2" />

                  {/* Rust Patches */}
                  <ellipse cx="-3" cy="24" rx="2.5" ry="6" fill="#B45309" opacity="0.9" />
                  <ellipse cx="3" cy="34" rx="2" ry="5" fill="#9A3412" opacity="0.9" />
                  <circle cx="0" cy="52" r="2.2" fill="#78350F" opacity="0.95" />

                  {/* Specular Steel Shine */}
                  <line x1="-2" y1="4" x2="-1" y2="38" stroke="#FFFFFF" strokeWidth="1.6" opacity="0.85" />

                  {/* Clamped Unibrow Hair at Tip */}
                  <line x1="0" y1="76" x2="3" y2="90" stroke="#1C140E" strokeWidth="3" strokeLinecap="round" />
                  <circle cx="3" cy="90" r="1.8" fill="#451A0A" />
                </g>

                {/* Forefinger Clamping Over Top of Tweezers */}
                <path
                  d={
                    isLeft
                      ? "M -14,8 C -20,20 -10,32 -2,28 C 4,24 0,16 -6,10 Z"
                      : "M 14,8 C 20,20 10,32 2,28 C -4,24 0,16 6,10 Z"
                  }
                  fill={skinTone}
                  stroke={outlineColor}
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />

                {/* Opposing Thumb Clamping Bottom of Tweezers */}
                <path
                  d={
                    isLeft
                      ? "M 10,6 C 18,14 14,28 4,26 C 0,22 2,14 6,8 Z"
                      : "M -10,6 C -18,14 -14,28 -4,26 C 0,22 -2,14 -6,8 Z"
                  }
                  fill={skinTone}
                  stroke={outlineColor}
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />
              </g>
            )}

            {/* ------------------------------------------------------- */}
            {/* POSE F: 'pinch' (NOSE PINCH FOR STINK RECOIL)           */}
            {/* ------------------------------------------------------- */}
            {handPose === 'pinch' && (
              <g id={`${side}-hand-pinch`}>
                <ellipse cx="4" cy="14" rx="20" ry="16" fill={skinTone} stroke={outlineColor} strokeWidth={strokeWidth} />

                {/* Curled back fingers */}
                <ellipse cx="14" cy="16" rx="8" ry="12" fill={skinTone} stroke={outlineColor} strokeWidth="3" />
                <ellipse cx="16" cy="24" rx="7" ry="10" fill={skinTone} stroke={outlineColor} strokeWidth="2.8" />

                {/* Forefinger Arching to Pinch Point */}
                <path
                  d="M -8,4
                     C -18,8 -18,22 -8,30
                     C -3,34 0,34 2,30
                     C 0,24 -4,16 -4,10
                     Z"
                  fill={skinTone}
                  stroke={outlineColor}
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />

                {/* Thumb Clamping Against Forefinger */}
                <path
                  d="M 4,20
                     C 4,30 -2,36 0,30
                     C 2,24 8,18 10,14
                     Z"
                  fill={skinTone}
                  stroke={outlineColor}
                  strokeWidth="3.5"
                  strokeLinejoin="round"
                />

                {/* Pinched contact point */}
                <ellipse cx="0" cy="30" rx="3" ry="2" fill="#EF4444" opacity="0.65" />
              </g>
            )}

            {/* ------------------------------------------------------- */}
            {/* POSE G: 'open' (NATURAL 5-FINGER CARTOON OPEN PALM)     */}
            {/* ------------------------------------------------------- */}
            {handPose === 'open' && (
              <g id={`${side}-hand-open`}>
                <ellipse cx="0" cy="16" rx="26" ry="19" fill={skinTone} stroke={outlineColor} strokeWidth={strokeWidth} />

                {/* 4 Spread Fingers */}
                {[-17, -6, 6, 17].map((fx, idx) => (
                  <rect
                    key={`finger-${idx}`}
                    x={fx - 4.5}
                    y={18}
                    width="9.5"
                    height={22 + (idx === 1 || idx === 2 ? 6 : 0)}
                    rx="4.8"
                    fill={skinTone}
                    stroke={outlineColor}
                    strokeWidth="3.2"
                  />
                ))}

                {/* Thumb */}
                <path
                  d={
                    isLeft
                      ? "M -20,10 C -30,14 -26,26 -16,22 Z"
                      : "M 20,10 C 30,14 26,26 16,22 Z"
                  }
                  fill={skinTone}
                  stroke={outlineColor}
                  strokeWidth="3.2"
                />
              </g>
            )}

            {/* ------------------------------------------------------- */}
            {/* POSE H: 'hold_deodorant' (OLD SPICE STICK IN HAND)      */}
            {/* ------------------------------------------------------- */}
            {handPose === 'hold_deodorant' && (
              <g id={`${side}-hand-hold-deodorant`}>
                {/* Deodorant Stick */}
                <g transform="translate(0, 20)">
                  {/* Blue Body */}
                  <rect x="-22" y="-30" width="44" height="70" rx="8" fill="#1D4ED8" stroke="#0F172A" strokeWidth="3.5" />
                  {/* Red Bottom Dial */}
                  <rect x="-18" y="-42" width="36" height="12" rx="3" fill="#DC2626" stroke="#7F1D1D" strokeWidth="2.5" />

                  {/* White Petrified Chalk Dome */}
                  <path d="M -18,40 C -18,62 18,62 18,40 Z" fill="#F8FAFC" stroke="#0F172A" strokeWidth="3.5" />
                  {/* Chalk surface crack */}
                  <line x1="-8" y1="46" x2="-2" y2="52" stroke="#CBD5E1" strokeWidth="2" />

                  {/* Old Spice Yacht Sail */}
                  <polygon points="-7,16 5,6 5,26" fill="#FFFFFF" opacity="0.9" />

                  {/* Chalk Dust Trails */}
                  {chalkTrails && (
                    <g id="chalk-dust-tip" opacity="0.95">
                      <circle cx="-14" cy="58" r="4.5" fill="#FFFFFF" />
                      <circle cx="14" cy="60" r="5" fill="#FFFFFF" />
                      <circle cx="0" cy="68" r="4" fill="#FFFFFF" />
                    </g>
                  )}

                  {/* Frost Sparkles */}
                  {frostSparkles && (
                    <g id="frost-sparkle-tip" transform={`translate(0, 64) scale(${sparklePulse}) rotate(${sparkleRot})`}>
                      <path
                        d="M 0,-16 Q 0,0 16,0 Q 0,0 0,16 Q 0,0 -16,0 Q 0,0 0,-16 Z"
                        fill="#FFFFFF"
                        stroke="#93C5FD"
                        strokeWidth="1.8"
                      />
                    </g>
                  )}
                </g>

                {/* Hand Palm Wrapped Around Stick */}
                <ellipse cx="0" cy="16" rx="26" ry="18" fill={skinTone} stroke={outlineColor} strokeWidth={strokeWidth} />
                {/* 3 Wrapped fingers */}
                <rect x="-18" y="10" width="12" height="20" rx="6" fill={skinTone} stroke={outlineColor} strokeWidth="3" />
                <rect x="-5" y="11" width="12" height="22" rx="6" fill={skinTone} stroke={outlineColor} strokeWidth="3" />
                <rect x="8" y="10" width="12" height="20" rx="6" fill={skinTone} stroke={outlineColor} strokeWidth="3" />
              </g>
            )}

            {/* ------------------------------------------------------- */}
            {/* POSE I: 'scratch'                                       */}
            {/* ------------------------------------------------------- */}
            {handPose === 'scratch' && (
              <g id={`${side}-hand-scratch`}>
                <ellipse cx="0" cy="14" rx="24" ry="18" fill={skinTone} stroke={outlineColor} strokeWidth={strokeWidth} />
                <path d="M -15,8 C -13,-4 -6,-5 -4,5" stroke={outlineColor} strokeWidth="3.5" fill="none" />
                <path d="M -5,8 C -3,-5 4,-6 6,5" stroke={outlineColor} strokeWidth="3.5" fill="none" />
                <path d="M 5,8 C 7,-4 14,-5 16,6" stroke={outlineColor} strokeWidth="3.5" fill="none" />
              </g>
            )}

            {/* ------------------------------------------------------- */}
            {/* POSE J: 'hold_brush' (HOLDING SPLAYED TOOTHBRUSH)       */}
            {/* ------------------------------------------------------- */}
            {handPose === 'hold_brush' && (
              <g id={`${side}-hand-hold-brush`}>
                {/* Toothbrush Handle & Splayed Bristle Head extending forward from fingers */}
                <g transform="translate(0, 10)">
                  {/* Blue Handle Shaft extending back into grip and forward */}
                  <rect x="-6" y="-35" width="12" height="115" rx="5" fill="#0284C7" stroke="#0C4A6E" strokeWidth="2.5" />
                  <rect x="-4" y="-15" width="8" height="40" rx="3" fill="#38BDF8" opacity="0.8" />

                  {/* Splayed Bristle Head at Forward Tip */}
                  <rect x="-8" y="75" width="16" height="35" rx="4" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.5" />
                  {/* Splayed wild bristles */}
                  <path d="M -8,82 Q -20,84 -24,90" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
                  <path d="M -8,92 Q -18,94 -22,100" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 8,82 Q 20,84 24,90" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
                  <path d="M 8,92 Q 18,94 22,100" stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" />
                  {/* Yellow Tartar residue */}
                  <ellipse cx="0" cy="85" rx="6" ry="3" fill="#FDE047" opacity="0.8" />
                  {/* Active Foaming lather on head */}
                  <circle cx="-4" cy="98" r="8" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="1.8" />
                  <circle cx="5" cy="96" r="6.5" fill="#FFFFFF" stroke="#38BDF8" strokeWidth="1.8" />
                </g>

                {/* Hand Palm Wrapped Around Handle */}
                <ellipse cx="0" cy="16" rx="24" ry="18" fill={skinTone} stroke={outlineColor} strokeWidth={strokeWidth} />
                {/* 3 Wrapped cartoon fingers */}
                <rect x="-16" y="10" width="10" height="20" rx="5" fill={skinTone} stroke={outlineColor} strokeWidth="3" />
                <rect x="-4" y="11" width="11" height="22" rx="5.5" fill={skinTone} stroke={outlineColor} strokeWidth="3" />
                <rect x="8" y="10" width="10" height="20" rx="5" fill={skinTone} stroke={outlineColor} strokeWidth="3" />
                {/* Thumb clamped over front */}
                <path
                  d={isLeft ? "M -16,6 C -24,12 -20,24 -8,22 Z" : "M 16,6 C 24,12 20,24 8,22 Z"}
                  fill={skinTone}
                  stroke={outlineColor}
                  strokeWidth="3.2"
                />
              </g>
            )}

            {/* ------------------------------------------------------- */}
            {/* POSE K: 'thumbs_up' (CARTOON CELEBRATION THUMBS UP)     */}
            {/* ------------------------------------------------------- */}
            {handPose === 'thumbs_up' && (
              <g id={`${side}-hand-thumbs-up`}>
                {/* Palm Base with 4 folded fingers */}
                <ellipse cx="0" cy="18" rx="24" ry="18" fill={skinTone} stroke={outlineColor} strokeWidth={strokeWidth} />
                <rect x="-18" y="16" width="10" height="18" rx="5" fill={skinTone} stroke={outlineColor} strokeWidth="3" />
                <rect x="-6" y="17" width="11" height="20" rx="5.5" fill={skinTone} stroke={outlineColor} strokeWidth="3" />
                <rect x="6" y="16" width="10" height="18" rx="5" fill={skinTone} stroke={outlineColor} strokeWidth="3" />

                {/* Vertical Thumbs-Up Pointing Upward */}
                <rect
                  x={isLeft ? "-22" : "10"}
                  y="-18"
                  width="14"
                  height="38"
                  rx="7"
                  fill={skinTone}
                  stroke={outlineColor}
                  strokeWidth="3.5"
                />
                <circle cx={isLeft ? "-15" : "17"} cy="-12" r="3" fill="#FFFFFF" opacity="0.6" />
                {/* Knuckle crease */}
                <line x1={isLeft ? "-20" : "12"} y1="2" x2={isLeft ? "-10" : "22"} y2="2" stroke={skinShadow} strokeWidth="2" />
              </g>
            )}
          </g>
        </g>
      </g>
    </g>
  );
};
