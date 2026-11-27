import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export interface StreetSceneProps {
  pigeonProgress?: number; // 0 = offscreen right, 0.35 = on head, 0.7 = leaves, 1.0 = offscreen left
}

export const StreetScene: React.FC<StreetSceneProps> = ({ pigeonProgress = 0 }) => {
  const frame = useCurrentFrame();

  // Pigeon position interpolation:
  // Dale's scalp is at (540, 665)
  // 0 -> fly in from top-right (1150, 160) down to Dale's scalp (540, 665)
  // 0.35 to 0.70 -> perched directly on Dale's head, pecking / sniffing hair
  // 0.70 to 1.0 -> fly away top-left (-140, 160)
  let pX = 1150;
  let pY = 160;
  let pRot = -20;

  if (pigeonProgress > 0 && pigeonProgress < 0.35) {
    const t = pigeonProgress / 0.35;
    pX = interpolate(t, [0, 1], [1150, 540]);
    pY = interpolate(t, [0, 1], [160, 665]);
    pRot = interpolate(t, [0, 1], [-25, 0]);
  } else if (pigeonProgress >= 0.35 && pigeonProgress <= 0.7) {
    pX = 540;
    pY = 665 + Math.sin(frame * 0.4) * 3;
    pRot = Math.sin(frame * 0.3) * 6; // subtle head peck
  } else if (pigeonProgress > 0.7 && pigeonProgress < 1.0) {
    const t = (pigeonProgress - 0.7) / 0.3;
    pX = interpolate(t, [0, 1], [540, -140]);
    pY = interpolate(t, [0, 1], [665, 160]);
    pRot = interpolate(t, [0, 1], [0, 25]);
  } else {
    // 0 or >= 1.0: offscreen
    pX = -500;
    pY = -500;
  }

  // Wing flapping animation during flight
  const isFlying = (pigeonProgress > 0 && pigeonProgress < 0.35) || (pigeonProgress > 0.7 && pigeonProgress < 1.0);
  const wingFlap = Math.sin(frame * 1.1) * 28;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: 1080,
        height: 1920,
        backgroundColor: '#7DD3FC',
        overflow: 'hidden',
      }}
    >
      <svg
        viewBox="0 0 1080 1920"
        width={1080}
        height={1920}
        style={{ position: 'absolute', inset: 0 }}
      >
        <defs>
          <linearGradient id="streetSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="60%" stopColor="#BAE6FD" />
            <stop offset="100%" stopColor="#F0F9FF" />
          </linearGradient>
        </defs>

        {/* 1. Sky */}
        <rect width="1080" height="1350" fill="url(#streetSkyGrad)" />

        {/* Sun shining behind buildings (insp_016.png) */}
        <circle cx="980" cy="180" r="90" fill="#FACC15" opacity="0.9" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => (
          <line
            key={ang}
            x1={980 + Math.cos((ang * Math.PI) / 180) * 105}
            y1={180 + Math.sin((ang * Math.PI) / 180) * 105}
            x2={980 + Math.cos((ang * Math.PI) / 180) * 135}
            y2={180 + Math.sin((ang * Math.PI) / 180) * 135}
            stroke="#F59E0B"
            strokeWidth="8"
            strokeLinecap="round"
          />
        ))}

        {/* 2. City Skyline Buildings (insp_016.png, insp_017.png) */}
        <g id="skyline" opacity="0.95">
          {/* Building 1 (Left Cyan/Teal) */}
          <rect x="0" y="240" width="220" height="1110" fill="#38BDF8" stroke="#0284C7" strokeWidth="6" />
          {[0, 1, 2, 3, 4, 5, 6].map((row) => (
            <g key={row} transform={`translate(35, ${290 + row * 115})`}>
              <rect width="60" height="75" rx="3" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
              <rect x="85" width="60" height="75" rx="3" fill="#FFFFFF" stroke="#0284C7" strokeWidth="4" />
            </g>
          ))}

          {/* Building 2 (Purple) */}
          <rect x="220" y="320" width="180" height="1030" fill="#A855F7" stroke="#7E22CE" strokeWidth="6" />
          {[0, 1, 2, 3, 4, 5].map((row) => (
            <g key={row} transform={`translate(250, ${370 + row * 115})`}>
              <rect width="55" height="70" rx="3" fill="#FFFFFF" stroke="#7E22CE" strokeWidth="4" />
              <rect x="75" width="55" height="70" rx="3" fill="#FFFFFF" stroke="#7E22CE" strokeWidth="4" />
            </g>
          ))}

          {/* Building 3 (Greenish/Mint) */}
          <rect x="400" y="200" width="220" height="1150" fill="#34D399" stroke="#059669" strokeWidth="6" />
          {[0, 1, 2, 3, 4, 5, 6].map((row) => (
            <g key={row} transform={`translate(435, ${250 + row * 115})`}>
              <rect width="65" height="75" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="4" />
              <rect x="90" width="65" height="75" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="4" />
            </g>
          ))}

          {/* Building 4 (Orange Tower matching insp_017.png) */}
          <rect x="620" y="160" width="250" height="1190" fill="#FB923C" stroke="#EA580C" strokeWidth="6" />
          {[0, 1, 2, 3, 4, 5, 6].map((row) => (
            <g key={row} transform={`translate(660, ${220 + row * 115})`}>
              <rect width="70" height="75" rx="3" fill="#FFFFFF" stroke="#EA580C" strokeWidth="4" />
              <rect x="95" width="70" height="75" rx="3" fill="#FFFFFF" stroke="#EA580C" strokeWidth="4" />
            </g>
          ))}

          {/* Building 5 (Right Blue) */}
          <rect x="870" y="280" width="210" height="1070" fill="#60A5FA" stroke="#2563EB" strokeWidth="6" />
          {[0, 1, 2, 3, 4, 5].map((row) => (
            <g key={row} transform={`translate(910, ${340 + row * 115})`}>
              <rect width="65" height="75" rx="3" fill="#FFFFFF" stroke="#2563EB" strokeWidth="4" />
              <rect x="90" width="65" height="75" rx="3" fill="#FFFFFF" stroke="#2563EB" strokeWidth="4" />
            </g>
          ))}
        </g>

        {/* 3. Sidewalk & Road */}
        <g id="ground">
          {/* Concrete Sidewalk Wall / Curb (insp_017.png) */}
          <rect x="0" y="1230" width="1080" height="230" fill="#CBD5E1" stroke="#334155" strokeWidth="7" />
          <line x1="0" y1="1230" x2="1080" y2="1230" stroke="#0F172A" strokeWidth="7" />

          {/* Asphalt Street */}
          <rect x="0" y="1460" width="1080" height="460" fill="#334155" />
          {/* Pedestrian Sidewalk Texture line */}
          <line x1="0" y1="1460" x2="1080" y2="1460" stroke="#1E293B" strokeWidth="8" />
        </g>

        {/* 4. CARTOON CITY PIGEON (insp_016.png) */}
        {pigeonProgress > 0 && pigeonProgress < 1.0 && (
          <g id="pigeon" transform={`translate(${pX}, ${pY}) rotate(${pRot})`} style={{ zIndex: 60 }}>
            {/* Body */}
            <ellipse cx="0" cy="0" rx="34" ry="26" fill="#64748B" stroke="#0F172A" strokeWidth="4.5" />
            {/* Iridescent Neck Ring */}
            <path d="M -16,-6 Q 0,-2 16,-6" stroke="#10B981" strokeWidth="5.5" fill="none" />
            <path d="M -16,-2 Q 0,2 16,-2" stroke="#8B5CF6" strokeWidth="4.5" fill="none" />
            {/* Head */}
            <circle cx="30" cy="-18" r="17" fill="#64748B" stroke="#0F172A" strokeWidth="4.5" />
            {/* Orange Eye */}
            <circle cx="36" cy="-20" r="5" fill="#F97316" />
            <circle cx="37" cy="-20" r="2.2" fill="#000000" />
            {/* Beak */}
            <path d="M 46,-18 L 60,-14 L 46,-10 Z" fill="#FDE047" stroke="#0F172A" strokeWidth="3" />
            {/* Wing with Flap */}
            <g transform={`rotate(${isFlying ? wingFlap : 0})`}>
              <ellipse cx="-8" cy="-4" rx="28" ry="16" fill="#475569" stroke="#0F172A" strokeWidth="4" />
            </g>
            {/* Tail Feathers */}
            <path d="M -32,-8 L -56,-14 L -50,8 L -30,10 Z" fill="#334155" stroke="#0F172A" strokeWidth="4" />
            {/* Pink Feet */}
            <line x1="-6" y1="24" x2="-6" y2="36" stroke="#FB7185" strokeWidth="4.5" strokeLinecap="round" />
            <line x1="8" y1="24" x2="8" y2="36" stroke="#FB7185" strokeWidth="4.5" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
};
