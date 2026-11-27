import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { BedroomScene } from './BedroomScene';
import { CharacterDale } from './CharacterDale';
import { GlowUpHUD } from './GlowUpHUD';

export interface GlowUpDay30SceneProps {
  daysLeft?: number;
  glowUpPercent?: number;
  captionText?: string;
  expression?: 'neutral' | 'blush' | 'shocked' | 'smile' | 'awkward';
  showStink?: boolean;
  showFlies?: boolean;
  showPhone?: boolean;
  isWaving?: boolean;
}

export const GlowUpDay30Scene: React.FC<GlowUpDay30SceneProps> = ({
  daysLeft = 30,
  glowUpPercent = 0,
  captionText = "HI! I'M DALE.",
  expression = 'smile',
  showStink = true,
  showFlies = true,
  showPhone = false,
  isWaving = true,
}) => {
  const frame = useCurrentFrame();

  // Gentle breathing motion
  const breathe = Math.sin(frame * 0.08) * 3;

  return (
    <div
      style={{
        position: 'relative',
        width: 1080,
        height: 1920,
        backgroundColor: '#0B1120',
        overflow: 'hidden',
      }}
    >
      {/* 1. Bedroom Background Scene */}
      <BedroomScene />

      {/* 2. Top HUD Badges */}
      <GlowUpHUD
        daysLeft={daysLeft}
        glowUpPercent={glowUpPercent}
        eventBannerText="30 DAYS TO THE WEDDING"
      />

      {/* 3. Dale Character */}
      <div
        style={{
          position: 'absolute',
          top: 380 + breathe,
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 20,
        }}
      >
        <CharacterDale
          glowUpPercent={glowUpPercent}
          expression={expression}
          showStink={showStink}
          showFlies={showFlies}
          showPhone={showPhone}
          isWaving={isWaving}
          width={860}
          height={1260}
        />
      </div>

      {/* 4. Subtitle / Dialogue Caption (Placed cleanly on floor below Dale's shoes so entire body is 100% visible) */}
      <div
        style={{
          position: 'absolute',
          bottom: 120,
          left: 40,
          right: 40,
          textAlign: 'center',
          zIndex: 60,
        }}
      >
        <span
          style={{
            fontFamily: "'Montserrat', 'Arial Black', Impact, sans-serif",
            fontSize: 58,
            fontWeight: 900,
            color: '#FFFFFF',
            textTransform: 'uppercase',
            letterSpacing: '1.5px',
            textShadow: `
              -4px -4px 0 #000,
               4px -4px 0 #000,
              -4px  4px 0 #000,
               4px  4px 0 #000,
               0px  6px 14px rgba(0,0,0,0.85)
            `,
            lineHeight: 1.2,
          }}
        >
          {captionText}
        </span>
      </div>
    </div>
  );
};
