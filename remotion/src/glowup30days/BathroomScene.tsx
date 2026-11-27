import React from 'react';
import { useCurrentFrame } from 'remotion';

export interface BathroomSceneProps {
  crackProgress?: number; // 0 to 1
  children?: React.ReactNode;
}

export const BathroomScene: React.FC<BathroomSceneProps> = ({
  crackProgress = 0,
  children,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: 1080,
        height: 1920,
        backgroundColor: '#132E2F',
        overflow: 'hidden',
      }}
    >
      {/* 1. Subway Tile Wall */}
      <svg
        viewBox="0 0 1080 1920"
        width={1080}
        height={1920}
        style={{ position: 'absolute', inset: 0, zIndex: 0 }}
      >
        <defs>
          <linearGradient id="mirrorGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#81E6D9" stopOpacity="0.35" />
            <stop offset="50%" stopColor="#319795" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#1D4044" stopOpacity="0.5" />
          </linearGradient>

          <pattern id="tilePattern" width="90" height="45" patternUnits="userSpaceOnUse">
            <rect width="90" height="45" fill="#1D4A4B" stroke="#0E2829" strokeWidth="2.5" />
            <line x1="45" y1="0" x2="45" y2="45" stroke="#0E2829" strokeWidth="1.5" opacity="0.6" />
          </pattern>
        </defs>

        <rect width="1080" height="1520" fill="url(#tilePattern)" />

        {/* Fluorescent Light Fixture at Top */}
        <g id="fluorescent-light" transform="translate(340, 60)">
          <rect x="0" y="0" width="400" height="34" rx="8" fill="#E2E8F0" stroke="#0F172A" strokeWidth="4" />
          <rect x="15" y="8" width="370" height="18" rx="4" fill="#FEF08A" opacity={0.85 + Math.sin(frame * 0.5) * 0.1} />
        </g>
      </svg>

      {/* 2. Bathroom Mirror Frame Base & Glass Surface */}
      <div
        style={{
          position: 'absolute',
          top: 220,
          left: 140,
          width: 800,
          height: 1150,
          borderRadius: 24,
          backgroundColor: '#1E293B',
          border: '12px solid #0F172A',
          boxShadow: '0 25px 60px rgba(0,0,0,0.6)',
          overflow: 'hidden',
          zIndex: 10,
        }}
      >
        {/* Glass tint background */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(135deg, rgba(129, 230, 217, 0.25) 0%, rgba(49, 151, 149, 0.12) 50%, rgba(29, 64, 68, 0.45) 100%)',
            zIndex: 1,
          }}
        />

        {/* 3. DALE'S REFLECTION (Clipped inside the mirror glass!) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 5,
            overflow: 'hidden',
          }}
        >
          {children}
        </div>

        {/* 4. SPIDERWEB MIRROR CRACKS (Snaps directly across the glass!) */}
        {crackProgress > 0 && (
          <svg
            viewBox="0 0 800 1150"
            width="800"
            height="1150"
            style={{ position: 'absolute', inset: 0, zIndex: 20, pointerEvents: 'none' }}
          >
            <g stroke="#FFFFFF" strokeWidth="4.5" strokeLinecap="round" fill="none" opacity={crackProgress}>
              {/* Impact point */}
              <circle cx="400" cy="460" r="6" fill="#FFFFFF" />
              {/* Radiating cracks */}
              <path d="M 400,460 L 480,390 L 580,360 L 660,280 L 740,240" />
              <path d="M 400,460 L 440,540 L 510,620 L 590,740 L 680,880" />
              <path d="M 400,460 L 330,420 L 240,380 L 160,320 L 80,300" />
              <path d="M 400,460 L 350,560 L 290,660 L 220,780 L 140,940" />
              <path d="M 400,460 L 410,340 L 390,220 L 430,120 L 420,40" />
              <path d="M 400,460 L 380,590 L 420,720 L 390,880 L 410,1050" />

              {/* Connecting web lines */}
              <path d="M 440,420 Q 450,450 420,500" strokeWidth="3" />
              <path d="M 370,440 Q 360,470 380,510" strokeWidth="3" />
              <path d="M 520,380 Q 540,480 470,580" strokeWidth="3" />
              <path d="M 290,400 Q 270,500 320,610" strokeWidth="3" />
            </g>
          </svg>
        )}

        {/* Diagonal Glass Sheen */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(115deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.02) 40%, transparent 60%)',
            pointerEvents: 'none',
            zIndex: 25,
          }}
        />
      </div>

      {/* 5. Sink Basin & Chrome Faucet in Foreground (insp_010.png) */}
      <svg
        viewBox="0 0 1080 1920"
        width={1080}
        height={1920}
        style={{ position: 'absolute', inset: 0, zIndex: 30, pointerEvents: 'none' }}
      >
        {/* Sink Basin & Shelf Rim */}
        <g id="sink-basin" transform="translate(190, 1370)">
          {/* Ceramic Basin Rim */}
          <path
            d="M 50,0
               C 50,140 650,140 650,0
               L 690,0
               C 690,190 10,190 10,0
               Z"
            fill="#E2E8F0"
            stroke="#1E293B"
            strokeWidth="8"
          />
          {/* Chrome Faucet */}
          <path
            d="M 320,-70
               C 320,-140 380,-140 380,-70
               L 380,0
               L 320,0
               Z"
            fill="#94A3B8"
            stroke="#1E293B"
            strokeWidth="6"
          />
          {/* Water Drip Drop */}
          <ellipse cx="350" cy={-40 + ((frame * 6) % 120)} rx="5" ry="8" fill="#38BDF8" opacity="0.8" />
        </g>
      </svg>
    </div>
  );
};
