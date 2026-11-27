import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const SplitVotingSceneDay27: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance slam animation
  const slamProgress = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 160 },
  });

  // Razor vibration and toothbrush vibration
  const razorVibeX = Math.sin(frame * 2.2) * 3;
  const razorVibeY = Math.cos(frame * 2.5) * 3;
  const brushVibeY = Math.sin(frame * 1.8) * 4;

  // Pulse for CTA
  const ctaScale = Math.sin(frame * 0.18) * 0.04 + 1.0;

  return (
    <div
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: 1080,
        height: 1920,
        backgroundColor: '#0A0F1D',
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
          height: 180,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0F172A',
          borderBottom: '4px solid #334155',
          zIndex: 10,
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
          Day 27 Complete • Glow-Up: 10%
        </span>
        <h1
          style={{
            fontSize: 48,
            color: '#FFFFFF',
            fontFamily: 'Impact, Arial Black, sans-serif',
            margin: '4px 0 0 0',
            letterSpacing: 1,
            textShadow: '0 4px 12px rgba(0,0,0,0.8)',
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
        {/* Left Option: SHAVE */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#1E1B4B',
            borderRight: '3px solid #6366F1',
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
              backgroundColor: '#4338CA',
              opacity: 0.25,
              filter: 'blur(50px)',
            }}
          />

          {/* Option Letter Tag */}
          <div
            style={{
              padding: '6px 20px',
              backgroundColor: '#4F46E5',
              borderRadius: 30,
              color: '#FFFFFF',
              fontFamily: 'Impact, sans-serif',
              fontSize: 24,
              letterSpacing: 2,
              marginBottom: 20,
              boxShadow: '0 4px 15px rgba(79, 70, 229, 0.4)',
            }}
          >
            OPTION A
          </div>

          {/* Action Title */}
          <div
            style={{
              fontSize: 76,
              color: '#A5B4FC',
              fontFamily: 'Impact, Arial Black, sans-serif',
              letterSpacing: 3,
              marginBottom: 10,
              textShadow: '0 6px 20px rgba(0,0,0,0.9), 0 0 30px #6366F1',
            }}
          >
            SHAVE
          </div>

          <div
            style={{
              fontSize: 22,
              color: '#C7D2FE',
              fontFamily: 'sans-serif',
              fontWeight: 700,
              marginBottom: 40,
              textAlign: 'center',
            }}
          >
            SCRAGGLY NECKBEARD
          </div>

          {/* Shaver Graphic */}
          <div
            style={{
              transform: `translate(${razorVibeX}px, ${razorVibeY}px)`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <svg width="220" height="260" viewBox="0 0 200 240" fill="none">
              {/* Electric foil shaver */}
              <rect x="55" y="70" width="90" height="150" rx="20" fill="#1E293B" stroke="#6366F1" strokeWidth="5" />
              {/* Shaver head */}
              <path d="M45 70 Q100 40 155 70 L145 90 L55 90 Z" fill="#94A3B8" stroke="#E2E8F0" strokeWidth="4" />
              {/* Foil mesh pattern */}
              <line x1="60" y1="65" x2="140" y2="65" stroke="#475569" strokeWidth="3" strokeDasharray="4 4" />
              <line x1="65" y1="75" x2="135" y2="75" stroke="#475569" strokeWidth="3" strokeDasharray="4 4" />
              {/* Power button */}
              <circle cx="100" cy="130" r="16" fill="#6366F1" stroke="#818CF8" strokeWidth="3" />
              <path d="M100 120 L100 132 M94 125 A8 8 0 1 0 106 125" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
              {/* Shaving foam dollops */}
              <ellipse cx="60" cy="200" rx="18" ry="12" fill="#FFFFFF" opacity="0.9" />
              <ellipse cx="75" cy="195" rx="14" ry="10" fill="#FFFFFF" opacity="0.9" />
              <ellipse cx="140" cy="205" rx="16" ry="11" fill="#FFFFFF" opacity="0.85" />
            </svg>
          </div>

          <div
            style={{
              marginTop: 30,
              fontSize: 18,
              color: '#94A3B8',
              fontFamily: 'sans-serif',
              textAlign: 'center',
              lineHeight: 1.4,
            }}
          >
            Mow down the scraggly neckbeard moss
          </div>
        </div>

        {/* VS Divider Badge */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: '45%',
            transform: 'translate(-50%, -50%)',
            width: 84,
            height: 84,
            borderRadius: '50%',
            backgroundColor: '#EF4444',
            border: '6px solid #FFFFFF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            fontFamily: 'Impact, sans-serif',
            fontSize: 34,
            boxShadow: '0 0 30px rgba(239, 68, 68, 0.8)',
            zIndex: 30,
          }}
        >
          VS
        </div>

        {/* Right Option: BRUSH */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#064E3B',
            borderLeft: '3px solid #10B981',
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
              backgroundColor: '#047857',
              opacity: 0.3,
              filter: 'blur(50px)',
            }}
          />

          {/* Option Letter Tag */}
          <div
            style={{
              padding: '6px 20px',
              backgroundColor: '#059669',
              borderRadius: 30,
              color: '#FFFFFF',
              fontFamily: 'Impact, sans-serif',
              fontSize: 24,
              letterSpacing: 2,
              marginBottom: 20,
              boxShadow: '0 4px 15px rgba(5, 150, 105, 0.4)',
            }}
          >
            OPTION B
          </div>

          {/* Action Title */}
          <div
            style={{
              fontSize: 76,
              color: '#6EE7B7',
              fontFamily: 'Impact, Arial Black, sans-serif',
              letterSpacing: 3,
              marginBottom: 10,
              textShadow: '0 6px 20px rgba(0,0,0,0.9), 0 0 30px #10B981',
            }}
          >
            BRUSH
          </div>

          <div
            style={{
              fontSize: 22,
              color: '#A7F3D0',
              fontFamily: 'sans-serif',
              fontWeight: 700,
              marginBottom: 40,
              textAlign: 'center',
            }}
          >
            YELLOW PLAQUE TEETH
          </div>

          {/* Toothbrush Graphic */}
          <div
            style={{
              transform: `translateY(${brushVibeY}px)`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <svg width="220" height="260" viewBox="0 0 200 240" fill="none">
              {/* Toothbrush handle */}
              <path d="M120 220 L80 100 Q78 80 88 65 L92 40 Q94 28 106 28 Q118 28 120 40 L124 65 Q134 80 132 100 L120 220 Z" fill="#0284C7" stroke="#38BDF8" strokeWidth="4" />
              {/* Bristles */}
              <rect x="85" y="32" width="32" height="22" rx="4" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="2" />
              <line x1="93" y1="32" x2="93" y2="54" stroke="#0284C7" strokeWidth="2" />
              <line x1="101" y1="32" x2="101" y2="54" stroke="#0284C7" strokeWidth="2" />
              <line x1="109" y1="32" x2="109" y2="54" stroke="#0284C7" strokeWidth="2" />
              {/* Mint toothpaste dollop */}
              <path d="M80 30 Q100 15 125 26 Q115 35 80 30 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2" />
              {/* Foam bubbles */}
              <circle cx="75" cy="24" r="6" fill="#FFFFFF" opacity="0.9" />
              <circle cx="130" cy="22" r="5" fill="#FFFFFF" opacity="0.9" />
              <circle cx="120" cy="14" r="4" fill="#FFFFFF" opacity="0.8" />
            </svg>
          </div>

          <div
            style={{
              marginTop: 30,
              fontSize: 18,
              color: '#94A3B8',
              fontFamily: 'sans-serif',
              textAlign: 'center',
              lineHeight: 1.4,
            }}
          >
            Scrub the 4-year fossilized plaque
          </div>
        </div>
      </div>

      {/* Bottom Call To Action Banner */}
      <div
        style={{
          height: 220,
          backgroundColor: '#0F172A',
          borderTop: '4px solid #334155',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 10,
          padding: '0 40px',
        }}
      >
        <div
          style={{
            transform: `scale(${ctaScale})`,
            backgroundColor: '#EF4444',
            color: '#FFFFFF',
            padding: '16px 42px',
            borderRadius: 50,
            fontSize: 34,
            fontFamily: 'Impact, Arial Black, sans-serif',
            letterSpacing: 2,
            boxShadow: '0 8px 25px rgba(239, 68, 68, 0.6)',
            marginBottom: 12,
          }}
        >
          COMMENT ONE WORD BELOW
        </div>
        <div
          style={{
            fontSize: 22,
            color: '#FACC15',
            fontFamily: 'Arial Black, sans-serif',
            letterSpacing: 1,
            textShadow: '0 2px 8px rgba(0,0,0,0.8)',
          }}
        >
          "SHAVE" OR "BRUSH" • TOP VOTED DECIDES DAY 26
        </div>
      </div>
    </div>
  );
};
