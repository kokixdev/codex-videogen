import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const SplitVotingSceneDay26: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance slam animation
  const slamProgress = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 160 },
  });

  // Dynamic prop vibrations & hovering
  const razorVibeX = Math.sin(frame * 2.2) * 3;
  const razorVibeY = Math.cos(frame * 2.5) * 3;
  const combVibeY = Math.sin(frame * 1.8) * 4;
  const sparkRot = (frame * 6) % 360;

  // Pulse for CTA
  const ctaScale = Math.sin(frame * 0.18) * 0.04 + 1.0;

  // Countdown timer bar (0% to 100% full)
  const timerProgress = interpolate(frame, [0, 420], [0, 100], {
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        backgroundColor: '#070D18',
        display: 'flex',
        flexDirection: 'column',
        transform: `scale(${slamProgress})`,
        transformOrigin: 'center center',
        zIndex: 60,
        overflow: 'hidden',
      }}
    >
      {/* Top Header Banner */}
      <div
        style={{
          height: 190,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0F172A',
          borderBottom: '4px solid #334155',
          zIndex: 10,
          padding: '10px 20px',
        }}
      >
        <span
          style={{
            fontSize: 22,
            color: '#38BDF8',
            fontFamily: 'Arial Black, Impact, sans-serif',
            letterSpacing: 2,
            textTransform: 'uppercase',
          }}
        >
          Day 26 Complete • Glow-Up: 14%
        </span>
        <h1
          style={{
            fontSize: 46,
            color: '#FFFFFF',
            fontFamily: 'Impact, Arial Black, sans-serif',
            margin: '4px 0 0 0',
            letterSpacing: 1,
            textShadow: '0 4px 14px rgba(0,0,0,0.85)',
            textAlign: 'center',
          }}
        >
          WHAT DOES MARLON ATTACK NEXT?
        </h1>
      </div>

      {/* Split Dilemma Body */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          position: 'relative',
        }}
      >
        {/* Left Option: SHAVE NECKBEARD */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#1C1917',
            borderRight: '3px solid #F59E0B',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 30,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle background glow */}
          <div
            style={{
              position: 'absolute',
              width: 320,
              height: 320,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(245, 158, 11, 0.18) 0%, transparent 70%)',
              top: '25%',
            }}
          />

          {/* Option A Tag */}
          <div
            style={{
              background: '#F59E0B',
              color: '#000000',
              fontFamily: 'Impact, Arial Black, sans-serif',
              fontSize: 26,
              padding: '6px 20px',
              borderRadius: 12,
              letterSpacing: 1,
              marginBottom: 24,
              boxShadow: '0 4px 15px rgba(245, 158, 11, 0.4)',
            }}
          >
            OPTION A
          </div>

          {/* Razor Illustration */}
          <div
            style={{
              transform: `translate(${razorVibeX}px, ${razorVibeY}px)`,
              marginBottom: 30,
            }}
          >
            <svg width="220" height="280" viewBox="0 0 220 280">
              {/* Razor Handle */}
              <defs>
                <linearGradient id="razorChrome" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#64748B" />
                  <stop offset="40%" stopColor="#FFFFFF" />
                  <stop offset="70%" stopColor="#94A3B8" />
                  <stop offset="100%" stopColor="#334155" />
                </linearGradient>
                <linearGradient id="shaveCream" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#FFFFFF" />
                  <stop offset="100%" stopColor="#E2E8F0" />
                </linearGradient>
              </defs>

              {/* Shaving foam puff */}
              <circle cx="110" cy="80" r="42" fill="url(#shaveCream)" opacity="0.9" />
              <circle cx="80" cy="90" r="32" fill="url(#shaveCream)" opacity="0.85" />
              <circle cx="140" cy="90" r="32" fill="url(#shaveCream)" opacity="0.85" />

              {/* Razor head */}
              <rect x="50" y="70" width="120" height="32" rx="8" fill="#1E293B" stroke="#F59E0B" strokeWidth="3" />
              <line x1="60" y1="80" x2="160" y2="80" stroke="#CBD5E1" strokeWidth="2.5" />
              <line x1="60" y1="88" x2="160" y2="88" stroke="#CBD5E1" strokeWidth="2.5" />
              <rect x="58" y="72" width="104" height="4" fill="#38BDF8" rx="2" />

              {/* Pivot neck */}
              <path d="M 95,102 L 110,125 L 125,102 Z" fill="#475569" stroke="#334155" strokeWidth="2" />

              {/* Metal Handle */}
              <rect x="100" y="125" width="20" height="130" rx="8" fill="url(#razorChrome)" stroke="#1E293B" strokeWidth="3" />
              {/* Knurled grip grooves */}
              {Array.from({ length: 8 }).map((_, i) => (
                <line key={`groove-${i}`} x1="102" y1={145 + i * 12} x2="118" y2={145 + i * 12} stroke="#334155" strokeWidth="2" />
              ))}
              <circle cx="110" cy="260" r="14" fill="#F59E0B" stroke="#B45309" strokeWidth="2.5" />

              {/* Cut stubble particles */}
              <line x1="45" y1="65" x2="35" y2="55" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
              <line x1="175" y1="65" x2="185" y2="55" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>

          {/* Action Title */}
          <h2
            style={{
              fontSize: 36,
              color: '#FFFFFF',
              fontFamily: 'Impact, Arial Black, sans-serif',
              margin: '0 0 10px 0',
              textAlign: 'center',
              letterSpacing: 1,
            }}
          >
            SHAVE NECKBEARD
          </h2>
          <p
            style={{
              fontSize: 20,
              color: '#FCD34D',
              textAlign: 'center',
              fontFamily: 'Arial, sans-serif',
              fontWeight: 700,
              margin: '0 0 24px 0',
              lineHeight: 1.3,
            }}
          >
            Eliminate the patch of scraggly throat bristles
          </p>

          {/* Voting Command Box */}
          <div
            style={{
              background: 'rgba(245, 158, 11, 0.2)',
              border: '2.5px solid #F59E0B',
              borderRadius: 14,
              padding: '12px 24px',
              color: '#FEF08A',
              fontFamily: 'Impact, Arial Black, sans-serif',
              fontSize: 26,
              letterSpacing: 2,
              textAlign: 'center',
            }}
          >
            TYPE: "SHAVE"
          </div>
        </div>

        {/* Right Option: TAME HAIR */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#042F2E',
            borderLeft: '3px solid #14B8A6',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 30,
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle background glow */}
          <div
            style={{
              position: 'absolute',
              width: 320,
              height: 320,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(20, 184, 166, 0.22) 0%, transparent 70%)',
              top: '25%',
            }}
          />

          {/* Option B Tag */}
          <div
            style={{
              background: '#14B8A6',
              color: '#000000',
              fontFamily: 'Impact, Arial Black, sans-serif',
              fontSize: 26,
              padding: '6px 20px',
              borderRadius: 12,
              letterSpacing: 1,
              marginBottom: 24,
              boxShadow: '0 4px 15px rgba(20, 184, 166, 0.4)',
            }}
          >
            OPTION B
          </div>

          {/* Comb & Pomade Illustration */}
          <div
            style={{
              transform: `translateY(${combVibeY}px)`,
              marginBottom: 30,
            }}
          >
            <svg width="220" height="280" viewBox="0 0 220 280">
              <defs>
                <linearGradient id="amberComb" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#D97706" />
                  <stop offset="40%" stopColor="#F59E0B" />
                  <stop offset="80%" stopColor="#78350F" />
                  <stop offset="100%" stopColor="#451A0A" />
                </linearGradient>
                <linearGradient id="pomadeTub" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#0D9488" />
                  <stop offset="100%" stopColor="#115E59" />
                </linearGradient>
              </defs>

              {/* Pomade Jar */}
              <ellipse cx="110" cy="210" rx="65" ry="24" fill="#042F2E" />
              <rect x="45" y="195" width="130" height="45" rx="10" fill="url(#pomadeTub)" stroke="#14B8A6" strokeWidth="3" />
              <ellipse cx="110" cy="195" rx="65" ry="18" fill="#14B8A6" stroke="#0D9488" strokeWidth="2.5" />
              <text x="110" y="224" textAnchor="middle" fill="#CCFBF1" fontSize="14" fontWeight="900" fontFamily="Impact">
                EXTRA HOLD GEL
              </text>

              {/* Tortoiseshell Barber Comb angled across */}
              <g transform="translate(110, 110) rotate(-28)">
                <rect x="-80" y="-18" width="160" height="36" rx="6" fill="url(#amberComb)" stroke="#78350F" strokeWidth="2.5" />
                {/* Comb teeth */}
                {Array.from({ length: 18 }).map((_, i) => (
                  <line
                    key={`tooth-${i}`}
                    x1={-70 + i * 8}
                    y1="18"
                    x2={-70 + i * 8}
                    y2="55"
                    stroke="#F59E0B"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                ))}
                {/* Gold logo on spine */}
                <rect x="-30" y="-8" width="60" height="12" rx="3" fill="#FEF08A" opacity="0.8" />
              </g>

              {/* Sparkle glint on comb */}
              <g transform={`translate(160, 80) rotate(${sparkRot})`}>
                <polygon points="0,-12 3,-3 12,0 3,3 0,12 -3,3 -12,0 -3,-3" fill="#FEF08A" />
              </g>
            </svg>
          </div>

          {/* Action Title */}
          <h2
            style={{
              fontSize: 36,
              color: '#FFFFFF',
              fontFamily: 'Impact, Arial Black, sans-serif',
              margin: '0 0 10px 0',
              textAlign: 'center',
              letterSpacing: 1,
            }}
          >
            TAME ANTENNA HAIR
          </h2>
          <p
            style={{
              fontSize: 20,
              color: '#5EEAD4',
              textAlign: 'center',
              fontFamily: 'Arial, sans-serif',
              fontWeight: 700,
              margin: '0 0 24px 0',
              lineHeight: 1.3,
            }}
          >
            Slick back the greasy receding antennas
          </p>

          {/* Voting Command Box */}
          <div
            style={{
              background: 'rgba(20, 184, 166, 0.2)',
              border: '2.5px solid #14B8A6',
              borderRadius: 14,
              padding: '12px 24px',
              color: '#99F6E4',
              fontFamily: 'Impact, Arial Black, sans-serif',
              fontSize: 26,
              letterSpacing: 2,
              textAlign: 'center',
            }}
          >
            TYPE: "HAIR"
          </div>
        </div>

        {/* Center VS Lightning Badge */}
        <div
          style={{
            position: 'absolute',
            top: '44%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 30,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              width: 90,
              height: 90,
              borderRadius: '50%',
              background: '#0F172A',
              border: '4px solid #F8FAFC',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 30px rgba(0,0,0,0.9), 0 0 20px rgba(56, 189, 248, 0.6)',
            }}
          >
            <span
              style={{
                fontFamily: 'Impact, Arial Black, sans-serif',
                fontSize: 36,
                color: '#F8FAFC',
                fontStyle: 'italic',
                textShadow: '0 2px 8px rgba(0,0,0,0.8)',
              }}
            >
              VS
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Sticky Action / Call-To-Action Footer */}
      <div
        style={{
          height: 250,
          backgroundColor: '#0B1120',
          borderTop: '4px solid #1E293B',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '0 30px',
          zIndex: 20,
        }}
      >
        {/* Pulsing CTA Badge */}
        <div
          style={{
            transform: `scale(${ctaScale})`,
            background: 'linear-gradient(90deg, #F59E0B, #EF4444)',
            color: '#FFFFFF',
            fontFamily: 'Impact, Arial Black, sans-serif',
            fontSize: 34,
            padding: '16px 42px',
            borderRadius: 20,
            letterSpacing: 2,
            boxShadow: '0 10px 28px rgba(239, 68, 68, 0.45)',
            marginBottom: 16,
            textAlign: 'center',
          }}
        >
          💬 COMMENT "SHAVE" OR "HAIR" BELOW
        </div>

        {/* Subtext info */}
        <div
          style={{
            color: '#94A3B8',
            fontSize: 20,
            fontFamily: 'Arial, sans-serif',
            fontWeight: 800,
            letterSpacing: 0.5,
            marginBottom: 14,
          }}
        >
          TOP VOTED COMMENT DECIDES DAY 25!
        </div>

        {/* Voting Countdown Progress Bar */}
        <div
          style={{
            width: '100%',
            maxWidth: 620,
            height: 12,
            backgroundColor: '#1E293B',
            borderRadius: 6,
            overflow: 'hidden',
            border: '1px solid #334155',
          }}
        >
          <div
            style={{
              width: `${timerProgress}%`,
              height: '100%',
              background: 'linear-gradient(90deg, #38BDF8, #F59E0B, #EF4444)',
              borderRadius: 6,
            }}
          />
        </div>
      </div>
    </div>
  );
};
