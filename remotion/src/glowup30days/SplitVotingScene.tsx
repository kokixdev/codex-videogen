import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CharacterDale } from './CharacterDale';

export const SplitVotingScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Pulsing glow for Vote button
  const glow = interpolate(Math.sin(frame * 0.15), [-1, 1], [0.4, 0.9]);

  // VOTE NOW button and bottom choice prompt appear when narrator says "Top word wins" / "Day two"
  // At frame >= 2335 (matches insp_027.png)
  const showVoteNow = frame >= 2335;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: 1080,
        height: 1920,
        display: 'flex',
        flexDirection: 'row',
        zIndex: 50,
        overflow: 'hidden',
      }}
    >
      {/* 1. TOP HEADER BANNER: COMMENT ONE WORD (insp_025.png, insp_026.png, insp_027.png) */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          gap: 14,
          zIndex: 80,
        }}
      >
        <span
          style={{
            fontFamily: "'Montserrat', Impact, sans-serif",
            fontSize: 52,
            fontWeight: 900,
            color: '#FFFFFF',
            letterSpacing: '2px',
            textShadow: '-4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000, 4px 4px 0 #000',
          }}
        >
          COMMENT
        </span>
        <span
          style={{
            fontFamily: "'Montserrat', Impact, sans-serif",
            fontSize: 52,
            fontWeight: 900,
            color: '#FACC15',
            letterSpacing: '2px',
            textShadow: '-4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000, 4px 4px 0 #000',
          }}
        >
          ONE WORD
        </span>
      </div>

      {/* 2. LEFT HALF: SHOWER (Blue theme, insp_025.png) */}
      <div
        style={{
          flex: 1,
          height: '100%',
          backgroundColor: '#1E40AF',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          borderRight: '5px solid #FACC15',
          overflow: 'hidden',
        }}
      >
        {/* Option Header */}
        <div style={{ marginTop: 250, textAlign: 'center', zIndex: 10, padding: '0 20px' }}>
          <div
            style={{
              fontFamily: "'Montserrat', Impact, sans-serif",
              fontSize: 66,
              fontWeight: 900,
              color: '#60A5FA',
              letterSpacing: '2px',
              textShadow: '-4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000, 4px 4px 0 #000, 0 6px 16px rgba(0,0,0,0.8)',
            }}
          >
            SHOWER
          </div>
          <div
            style={{
              fontSize: 16,
              fontWeight: 900,
              color: '#FFFFFF',
              marginTop: 6,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              textShadow: '-2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000',
              lineHeight: 1.3,
            }}
          >
            WITH SOAP. FIRST TIME<br />SINCE MARCH.
          </div>
        </div>

        {/* Shower head spraying water droplets (insp_025.png) */}
        <div style={{ position: 'absolute', top: 580, left: 0, zIndex: 30 }}>
          <svg width="180" height="180" viewBox="0 0 180 180">
            {/* Pipe */}
            <path d="M 0,20 L 70,20 L 110,60" stroke="#94A3B8" strokeWidth="12" fill="none" strokeLinecap="round" />
            {/* Shower head disk */}
            <ellipse cx="118" cy="68" rx="28" ry="12" fill="#CBD5E1" stroke="#64748B" strokeWidth="4" transform="rotate(35 118 68)" />
            {/* Water spray droplets */}
            <line x1="120" y1="80" x2="135" y2="150" stroke="#60A5FA" strokeWidth="3" strokeDasharray="8 6" opacity="0.8" />
            <line x1="130" y1="75" x2="155" y2="145" stroke="#60A5FA" strokeWidth="3" strokeDasharray="8 6" opacity="0.8" />
            <line x1="110" y1="85" x2="115" y2="155" stroke="#60A5FA" strokeWidth="3" strokeDasharray="8 6" opacity="0.8" />
          </svg>
        </div>

        {/* Dale in Shower Cap & Holding Soap */}
        <div style={{ position: 'absolute', top: 480, transform: 'scale(0.85)' }}>
          <CharacterDale
            showShowerCap={true}
            showSoap={true}
            expression="awkward"
            showStink={false}
            showFlies={false}
            isWaving={false}
            width={720}
            height={1100}
          />
        </div>
      </div>

      {/* 3. RIGHT HALF: BRACES (Green theme, insp_025.png) */}
      <div
        style={{
          flex: 1,
          height: '100%',
          backgroundColor: '#15803D',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          overflow: 'hidden',
        }}
      >
        {/* Option Header */}
        <div style={{ marginTop: 250, textAlign: 'center', zIndex: 10, padding: '0 20px' }}>
          <div
            style={{
              fontFamily: "'Montserrat', Impact, sans-serif",
              fontSize: 66,
              fontWeight: 900,
              color: '#FACC15',
              letterSpacing: '2px',
              textShadow: '-4px -4px 0 #000, 4px -4px 0 #000, -4px 4px 0 #000, 4px 4px 0 #000, 0 6px 16px rgba(0,0,0,0.8)',
            }}
          >
            BRACES
          </div>
          <div
            style={{
              fontSize: 16,
              fontWeight: 900,
              color: '#FFFFFF',
              marginTop: 6,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              textShadow: '-2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000',
              lineHeight: 1.3,
            }}
          >
            STRAIGHTEN<br />THE CHAOS.
          </div>
        </div>

        {/* Dale with Metal Braces */}
        <div style={{ position: 'absolute', top: 480, transform: 'scale(0.85)' }}>
          <CharacterDale
            showBraces={true}
            expression="smile"
            showStink={true}
            showFlies={true}
            isWaving={false}
            width={720}
            height={1100}
          />
        </div>
      </div>

      {/* 4. VOTE NOW Button & Subtitle (insp_027.png) */}
      {showVoteNow && (
        <div
          style={{
            position: 'absolute',
            bottom: 390,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 14,
            zIndex: 80,
          }}
        >
          <div
            style={{
              backgroundColor: '#FACC15',
              border: '4.5px solid #000000',
              borderRadius: 24,
              padding: '14px 48px',
              boxShadow: `0 8px 24px rgba(0,0,0,0.7), 0 0 25px rgba(250, 204, 21, ${glow})`,
            }}
          >
            <div
              style={{
                fontFamily: "'Montserrat', Impact, sans-serif",
                fontSize: 44,
                fontWeight: 900,
                color: '#000000',
                letterSpacing: '2px',
                textTransform: 'uppercase',
              }}
            >
              VOTE NOW
            </div>
          </div>

          <div
            style={{
              fontFamily: "'Montserrat', sans-serif",
              fontSize: 22,
              fontWeight: 900,
              color: '#FFFFFF',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              textShadow: '-2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000',
            }}
          >
            DAY TWO STARTS WITH YOUR CHOICE &rarr;
          </div>
        </div>
      )}
    </div>
  );
};
