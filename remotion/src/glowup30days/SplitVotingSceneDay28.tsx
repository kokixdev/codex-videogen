import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const SplitVotingSceneDay28: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance slam animation
  const slamProgress = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 160 },
  });

  // Tweezer vibration and electric clipper vibration
  const tweezerVibeY = Math.sin(frame * 1.5) * 4;
  const buzzerVibeX = Math.sin(frame * 2.2) * 3;
  const buzzerVibeY = Math.cos(frame * 2.5) * 3;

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
          DAY 27 CLIFFHANGER DILEMMA
        </span>
        <span
          style={{
            fontSize: 42,
            color: '#FFFFFF',
            fontFamily: 'Impact, Arial Black, sans-serif',
            letterSpacing: 1,
            textShadow: '0 4px 12px rgba(0,0,0,0.8)',
          }}
        >
          WHAT DOES MARLON FIX NEXT?
        </span>
      </div>

      {/* Main Split Body (Left vs Right) */}
      <div style={{ flex: 1, display: 'flex', position: 'relative' }}>
        {/* ================= OPTION A: PLUCK (LEFT) ================= */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#1E1B4B',
            borderRight: '4px solid #38BDF8',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle background glow */}
          <div
            style={{
              position: 'absolute',
              width: 400,
              height: 400,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(234, 179, 8, 0.25) 0%, transparent 70%)',
            }}
          />

          <svg width="460" height="600" viewBox="0 0 460 600">
            {/* Monolithic Unibrow Close-Up */}
            <g transform="translate(230, 260)">
              {/* Forehead Skin */}
              <ellipse cx="0" cy="0" rx="190" ry="110" fill="#F5CCA6" stroke="#221C16" strokeWidth="6" />

              {/* Bushy Monolithic Unibrow bridging everything */}
              <path
                d="M -150,-10 Q 0,-35 150,-10 Q 140,-50 0,-45 Q -140,-50 -150,-10 Z"
                fill="#2E180A"
                stroke="#170F0A"
                strokeWidth="5"
              />
              {/* Stray wild hairs sticking straight up */}
              {[-120, -90, -60, -30, 0, 30, 60, 90, 120].map((hx, idx) => (
                <line
                  key={idx}
                  x1={hx}
                  y1="-35"
                  x2={hx + (idx % 2 === 0 ? -12 : 12)}
                  y2="-65"
                  stroke="#2E180A"
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              ))}

              {/* Rusty Tweezers hovering ready to strike */}
              <g transform={`translate(20, ${-80 + tweezerVibeY}) rotate(-35)`}>
                {/* Tweezer prongs */}
                <path d="M 0,-140 L -12,0 L -4,15 L -2,0 L 0,-140" fill="#94A3B8" stroke="#475569" strokeWidth="3" />
                <path d="M 0,-140 L 12,0 L 4,15 L 2,0 L 0,-140" fill="#CBD5E1" stroke="#475569" strokeWidth="3" />
                {/* Rust patches */}
                <circle cx="2" cy="-40" r="5" fill="#B45309" />
                <circle cx="-3" cy="-70" r="6" fill="#B45309" />
                {/* Warning spark */}
                <polygon points="0,20 6,10 16,16 8,24" fill="#FACC15" />
              </g>
            </g>
          </svg>

          {/* Option Label */}
          <div
            style={{
              position: 'absolute',
              bottom: 60,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontSize: 64,
                fontWeight: 900,
                color: '#FACC15',
                fontFamily: 'Impact, Arial Black, sans-serif',
                letterSpacing: 3,
                textShadow: '0 6px 16px rgba(0,0,0,0.9), 0 0 24px rgba(250, 204, 21, 0.6)',
              }}
            >
              PLUCK
            </span>
            <span
              style={{
                fontSize: 20,
                color: '#CBD5E1',
                fontFamily: 'sans-serif',
                fontWeight: 800,
                letterSpacing: 1,
              }}
            >
              THE MONOLITHIC UNIBROW
            </span>
          </div>
        </div>

        {/* Center High-Voltage Divider Line */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            bottom: 0,
            left: '50%',
            width: 8,
            backgroundColor: '#FACC15',
            boxShadow: '0 0 20px #FACC15, 0 0 40px #38BDF8',
            transform: 'translateX(-50%)',
            zIndex: 20,
          }}
        />

        {/* Center "VS" Badge */}
        <div
          style={{
            position: 'absolute',
            top: '44%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: 90,
            height: 90,
            borderRadius: '50%',
            backgroundColor: '#0F172A',
            border: '5px solid #FACC15',
            boxShadow: '0 0 30px rgba(250, 204, 21, 0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            fontSize: 34,
            fontWeight: 900,
            fontFamily: 'Impact, Arial Black',
            zIndex: 30,
          }}
        >
          VS
        </div>

        {/* ================= OPTION B: TRIM (RIGHT) ================= */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#31102A',
            borderLeft: '4px solid #F97316',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle background glow */}
          <div
            style={{
              position: 'absolute',
              width: 400,
              height: 400,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(249, 115, 22, 0.25) 0%, transparent 70%)',
            }}
          />

          <svg width="460" height="600" viewBox="0 0 460 600">
            {/* Patchy Neckbeard Close-Up */}
            <g transform="translate(230, 260)">
              {/* Double Chin & Neck */}
              <ellipse cx="0" cy="-20" rx="160" ry="80" fill="#F5CCA6" stroke="#221C16" strokeWidth="6" />
              <path d="M -160,-20 C -160,80 -100,140 0,140 C 100,140 160,80 160,-20 Z" fill="#E2AC7E" stroke="#221C16" strokeWidth="6" />

              {/* Patchy Scraggly Neckbeard Stubble */}
              {[-120, -90, -60, -30, 0, 30, 60, 90, 120].map((bx, idx) => (
                <g key={idx}>
                  <path d={`M ${bx},40 L ${bx - 6},65`} stroke="#2E180A" strokeWidth="4.5" strokeLinecap="round" />
                  <path d={`M ${bx + 14},70 L ${bx + 8},95`} stroke="#2E180A" strokeWidth="4" strokeLinecap="round" />
                  <path d={`M ${bx - 10},90 L ${bx - 16},115`} stroke="#2E180A" strokeWidth="4.5" strokeLinecap="round" />
                </g>
              ))}

              {/* Electric Beard Trimmer / Buzzer vibrating */}
              <g transform={`translate(${60 + buzzerVibeX}, ${20 + buzzerVibeY}) rotate(25)`}>
                {/* Trimmer Body */}
                <rect x="-35" y="-120" width="70" height="150" rx="16" fill="#1E293B" stroke="#0F172A" strokeWidth="4" />
                <rect x="-25" y="-90" width="50" height="20" rx="4" fill="#3B82F6" />
                {/* Steel Blade Teeth */}
                <path d="M -30,30 L 30,30 L 25,48 L -25,48 Z" fill="#CBD5E1" stroke="#475569" strokeWidth="2.5" />
                {[-20, -12, -4, 4, 12, 20].map((tx) => (
                  <line key={tx} x1={tx} y1="32" x2={tx} y2="48" stroke="#334155" strokeWidth="2.5" />
                ))}
                {/* Buzz vibrations */}
                <path d="M -45,35 Q -55,42 -45,50" stroke="#F97316" strokeWidth="3" fill="none" />
                <path d="M 45,35 Q 55,42 45,50" stroke="#F97316" strokeWidth="3" fill="none" />
              </g>
            </g>
          </svg>

          {/* Option Label */}
          <div
            style={{
              position: 'absolute',
              bottom: 60,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontSize: 64,
                fontWeight: 900,
                color: '#F97316',
                fontFamily: 'Impact, Arial Black, sans-serif',
                letterSpacing: 3,
                textShadow: '0 6px 16px rgba(0,0,0,0.9), 0 0 24px rgba(249, 115, 22, 0.6)',
              }}
            >
              TRIM
            </span>
            <span
              style={{
                fontSize: 20,
                color: '#CBD5E1',
                fontFamily: 'sans-serif',
                fontWeight: 800,
                letterSpacing: 1,
              }}
            >
              THE SCRAGGLY NECKBEARD
            </span>
          </div>
        </div>
      </div>

      {/* Bottom CTA Banner */}
      <div
        style={{
          height: 180,
          backgroundColor: '#0F172A',
          borderTop: '4px solid #334155',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${ctaScale})`,
          zIndex: 10,
        }}
      >
        <span
          style={{
            fontSize: 34,
            fontWeight: 900,
            color: '#FFFFFF',
            fontFamily: 'Impact, Arial Black, sans-serif',
            letterSpacing: 1.5,
          }}
        >
          COMMENT ONE WORD BELOW:
        </span>
        <div style={{ display: 'flex', gap: 24, marginTop: 4 }}>
          <span style={{ fontSize: 38, fontWeight: 900, color: '#FACC15', fontFamily: 'Impact, Arial Black' }}>
            "PLUCK"
          </span>
          <span style={{ fontSize: 32, fontWeight: 800, color: '#94A3B8', fontFamily: 'Arial Black' }}>
            OR
          </span>
          <span style={{ fontSize: 38, fontWeight: 900, color: '#F97316', fontFamily: 'Impact, Arial Black' }}>
            "TRIM"
          </span>
        </div>
      </div>
    </div>
  );
};
