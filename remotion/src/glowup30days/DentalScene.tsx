import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BathroomEnvironment } from './BathroomEnvironment';
import {
  SplayedToothbrush,
  PetrifiedToothpaste,
  DentalFoamEruption,
  HotelSoapBar,
} from './GroomingProps';

export interface DentalSceneProps {
  mode?:
    | 'vanity_main'
    | 'lip_inspection'
    | 'countertop_macro'
    | 'sonic_scrub'
    | 'mirror_revelation';
  relativeFrame?: number;
}

export const DentalScene: React.FC<DentalSceneProps> = ({
  mode = 'vanity_main',
  relativeFrame,
}) => {
  const frame = useCurrentFrame();
  const curFrame = relativeFrame !== undefined ? relativeFrame : frame;

  // Mirror level-up sparkle rotation
  const sparkleRot = (curFrame * 4) % 360;
  const sparkleScale = 0.8 + Math.sin(curFrame * 0.25) * 0.25;

  // Mirror breath condensation & crack growth (Beat 2)
  const breathFogOpacity = interpolate(
    curFrame,
    [700, 750, 790, 820],
    [0, 0.75, 0.7, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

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
      {/* 1. Grounded Modular Bathroom Environment */}
      <BathroomEnvironment
        theme="sage_green"
        showMirror={true}
        showMirrorAura={mode === 'mirror_revelation'}
        auraRotation={sparkleRot}
        showVanitySink={true}
        showUnderSinkCabinet={true}
        drawerOpenProgress={0}
        showBathMat={true}
        frame={curFrame}
      />

      {/* 2. Countertop Props (Tumbler, Splayed Toothbrush, Petrified Paste) */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: 1080,
          height: 1920,
          pointerEvents: 'none',
          zIndex: 35,
        }}
      >
        <svg
          width="1080"
          height="1920"
          viewBox="0 0 1080 1920"
          style={{ position: 'absolute', top: 0, left: 0 }}
        >
          {/* Ceramic Tumbler on Marble Countertop (Surface at y=820) */}
          <g id="countertop-dental-suite">
            {/* Ceramic Tumbler resting on marble countertop */}
            <ellipse cx="880" cy="822" rx="35" ry="10" fill="#020617" opacity="0.45" />
            <path
              d="M 855,750 L 860,820 Q 880,828 900,820 L 905,750 Z"
              fill="#F8FAFC"
              stroke="#64748B"
              strokeWidth="2.5"
            />
            <ellipse cx="880" cy="750" rx="25" ry="8" fill="#E2E8F0" stroke="#64748B" strokeWidth="2.5" />
            <ellipse cx="880" cy="751" rx="20" ry="6" fill="#0F172A" opacity="0.6" />

            {/* Splayed Toothbrush Resting in Tumbler */}
            <g transform="translate(855, 670) rotate(-18) scale(0.65)">
              <rect x="42" y="30" width="16" height="150" rx="8" fill="#0284C7" stroke="#0C4A6E" strokeWidth="3" />
              <rect x="36" y="10" width="28" height="30" rx="6" fill="#F8FAFC" stroke="#0284C7" strokeWidth="2.5" />
              <path d="M 37,20 Q 15,16 10,26" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
              <path d="M 63,20 Q 85,16 90,26" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
              <ellipse cx="50" cy="14" rx="10" ry="3" fill="#FDE047" opacity="0.75" />
            </g>

            {/* Soap Dish with Bar of Soap on Countertop (Left of Basin) */}
            <ellipse cx="580" cy="820" rx="45" ry="12" fill="#020617" opacity="0.4" />
            <g transform="translate(535, 785) scale(0.8)">
              <HotelSoapBar width={110} height={70} />
            </g>

            {/* Petrified Toothpaste Tube Lying on Marble (Right of Tumbler) */}
            <ellipse cx="970" cy="820" rx="45" ry="10" fill="#020617" opacity="0.4" />
            <g transform="translate(930, 785) rotate(78) scale(0.42)">
              <PetrifiedToothpaste width={120} height={240} hasPellet={curFrame < 1300} />
            </g>
          </g>

          {/* BEAT 2: MIRROR BREATH CONDENSATION & GLASS CRACK */}
          {mode === 'lip_inspection' && (
            <g id="mirror-breath-fog" opacity={breathFogOpacity}>
              {/* Foggy milky breath smudge on mirror */}
              <ellipse cx="540" cy="620" rx="220" ry="140" fill="#FFFFFF" opacity="0.4" filter="blur(18px)" />
              <ellipse cx="540" cy="620" rx="140" ry="80" fill="#FFFFFF" opacity="0.6" filter="blur(10px)" />

              {/* Dynamic Hairline Fracture / Cracking in Mirror */}
              <g stroke="#F8FAFC" strokeWidth="2.5" strokeLinecap="round" opacity="0.85">
                <path d="M 540,620 L 510,580 L 485,595 L 460,560" />
                <path d="M 540,620 L 575,600 L 610,615 L 640,585" />
                <path d="M 510,580 L 515,540 L 495,510" />
                <path d="M 575,600 L 590,650 L 620,680" />
              </g>

              {/* Comedic badge: Mirror giving up */}
              <g transform="translate(540, 720)">
                <rect x="-150" y="-20" width="300" height="40" rx="12" fill="#0F172A" stroke="#EF4444" strokeWidth="2.5" />
                <text x="0" y="6" textAnchor="middle" fill="#FCA5A5" fontSize="16" fontWeight="900" fontFamily="sans-serif">
                  ⚠️ MIRROR IN DENTAL SHOCK
                </text>
              </g>
            </g>
          )}

          {/* BEAT 4: SONIC VIOLENCE ERUPTION & SHRAPNEL */}
          {mode === 'sonic_scrub' && (
            <g id="sonic-scrub-fx">
              {/* Comic Action Radiating Speed Lines */}
              <g opacity={0.65}>
                {Array.from({ length: 12 }).map((_, i) => {
                  const angle = (i * 30 + (curFrame * 9)) % 360;
                  const len = 35 + Math.sin(curFrame * 0.8 + i) * 20;
                  const rad = (angle * Math.PI) / 180;
                  return (
                    <line
                      key={`speedline-${i}`}
                      x1={540 + Math.cos(rad) * 110}
                      y1={760 + Math.sin(rad) * 110}
                      x2={540 + Math.cos(rad) * (110 + len)}
                      y2={760 + Math.sin(rad) * (110 + len)}
                      stroke="#38BDF8"
                      strokeWidth={3}
                      strokeLinecap="round"
                    />
                  );
                })}
              </g>

              {/* Radial shockwave pulse rings centered on mouth */}
              <circle
                cx="540"
                cy="760"
                r={(curFrame * 14) % 240}
                stroke="#38BDF8"
                strokeWidth="4"
                fill="none"
                opacity={Math.max(0, 1 - ((curFrame * 14) % 240) / 240)}
              />
              <circle
                cx="540"
                cy="760"
                r={((curFrame * 14 + 120) % 240)}
                stroke="#FACC15"
                strokeWidth="3.5"
                fill="none"
                opacity={Math.max(0, 1 - ((curFrame * 14 + 120) % 240) / 240)}
              />

              {/* Flying Yellow Tartar Shrapnel Chunks */}
              <DentalFoamEruption mouthX={540} mouthY={760} intensity={0.9} frame={curFrame} />
            </g>
          )}

          {/* BEAT 5: MIRROR REVELATION (+14% GLOW-UP BADGE & GOLD TOOTH GLEAM) */}
          {mode === 'mirror_revelation' && (
            <g id="mirror-level-up-fx" transform="translate(540, 440)">
              {/* Rotating Celestial Rays */}
              <g transform={`rotate(${sparkleRot})`} opacity="0.45">
                {Array.from({ length: 16 }).map((_, i) => (
                  <polygon
                    key={`ray-${i}`}
                    points="0,0 -20,-450 20,-450"
                    transform={`rotate(${(i * 360) / 16})`}
                    fill="#FEF08A"
                  />
                ))}
              </g>

              {/* Glowing Level-Up Badge */}
              <g transform={`scale(${sparkleScale})`}>
                <circle cx="0" cy="0" r="95" fill="#047857" stroke="#34D399" strokeWidth="5" />
                <circle cx="0" cy="0" r="82" fill="#065F46" />
                <text x="0" y="-12" textAnchor="middle" fill="#FEF08A" fontSize="28" fontWeight="900" fontFamily="Impact">
                  GLOW-UP
                </text>
                <text x="0" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="46" fontWeight="900" fontFamily="Impact">
                  14%
                </text>
              </g>

              {/* +4% GAIN PILL */}
              <g transform="translate(0, 125)">
                <rect x="-85" y="-18" width="170" height="36" rx="10" fill="#064E3B" stroke="#34D399" strokeWidth="2.5" />
                <text x="0" y="6" textAnchor="middle" fill="#A7F3D0" fontSize="16" fontWeight="900" fontFamily="Impact">
                  ✨ +4% DENTAL ASCENT!
                </text>
              </g>

              {/* Dynamic Enamel Glint Streak (Wipes across smile) */}
              {(() => {
                const gleamX = interpolate(curFrame, [2220, 2260], [-180, 180], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                const gleamOpacity = interpolate(curFrame, [2220, 2240, 2260], [0, 0.9, 0], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
                return (
                  <g transform={`translate(${gleamX}, 240)`} opacity={gleamOpacity}>
                    <line x1="-30" y1="40" x2="30" y2="-40" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
                    <line x1="-15" y1="20" x2="15" y2="-20" stroke="#38BDF8" strokeWidth="8" opacity="0.6" strokeLinecap="round" />
                  </g>
                );
              })()}

              {/* Rising Ascension Sparkle Particles */}
              <g id="ascension-sparkles">
                {Array.from({ length: 8 }).map((_, i) => {
                  const pFrame = (curFrame * 2 + i * 45) % 180;
                  const py = 180 - pFrame * 2.2;
                  const px = Math.sin(curFrame * 0.1 + i) * 160 + (i - 4) * 35;
                  const pOpacity = Math.sin((pFrame / 180) * Math.PI) * 0.85;
                  return (
                    <circle
                      key={`sparkle-${i}`}
                      cx={px}
                      cy={py}
                      r={3.5 + (i % 3)}
                      fill="#34D399"
                      opacity={pOpacity}
                    />
                  );
                })}
              </g>
            </g>
          )}
        </svg>
      </div>
    </div>
  );
};
