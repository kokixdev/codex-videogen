import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export const HighSchoolScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Maya's waving hand
  const waveAngle = Math.sin(frame * 0.2) * 14;

  // Dale's floating heart eyes
  const heartFloat = Math.sin(frame * 0.15) * 5;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#EBE2D0',
        overflow: 'hidden',
      }}
    >
      <svg
        viewBox="0 0 1080 1920"
        width={1080}
        height={1920}
        style={{ position: 'absolute', inset: 0 }}
      >
        {/* 1. Classroom / Hallway Upper Wall */}
        <rect width="1080" height="700" fill="#E8DEC8" />

        {/* 2. CLASS OF 2014 Wooden Sign */}
        <g id="class-sign" transform="translate(220, 240)">
          <rect
            width="640"
            height="130"
            rx="16"
            fill="#8B4836"
            stroke="#4A251B"
            strokeWidth="8"
          />
          <text
            x="320"
            y="85"
            fill="#FFFFFF"
            fontSize="52"
            fontWeight="900"
            fontFamily="'Montserrat', Impact, sans-serif"
            textAnchor="middle"
            letterSpacing="4"
          >
            CLASS OF 2014
          </text>
        </g>

        {/* 3. Blue School Lockers (spanning middle 700 to 1420) */}
        <g id="lockers" transform="translate(0, 680)">
          {/* Locker Bank Base */}
          <rect width="1080" height="740" fill="#4B779E" stroke="#1E3A5F" strokeWidth="8" />

          {/* 6 Individual Lockers */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <g key={i} transform={`translate(${i * 180}, 0)`}>
              {/* Locker Divider */}
              <line x1="0" y1="0" x2="0" y2="740" stroke="#1E3A5F" strokeWidth="6" />

              {/* Vents at Top */}
              <line x1="45" y1="35" x2="135" y2="35" stroke="#1E3A5F" strokeWidth="5" strokeLinecap="round" />
              <line x1="45" y1="55" x2="135" y2="55" stroke="#1E3A5F" strokeWidth="5" strokeLinecap="round" />
              <line x1="45" y1="75" x2="135" y2="75" stroke="#1E3A5F" strokeWidth="5" strokeLinecap="round" />

              {/* Locker Handle / Latch */}
              <rect x="145" y="320" width="14" height="60" rx="4" fill="#CBD5E1" stroke="#1E3A5F" strokeWidth="4" />
            </g>
          ))}
          <line x1="1080" y1="0" x2="1080" y2="740" stroke="#1E3A5F" strokeWidth="6" />
        </g>

        {/* 4. Wooden Floor (1420 to 1920) */}
        <g id="floor" transform="translate(0, 1420)">
          <rect width="1080" height="500" fill="#D2BBA0" />
          <line x1="0" y1="0" x2="1080" y2="0" stroke="#785B3F" strokeWidth="8" />
          {/* Floor Planks */}
          <line x1="0" y1="120" x2="1080" y2="120" stroke="#B89B7E" strokeWidth="4" />
          <line x1="0" y1="240" x2="1080" y2="240" stroke="#B89B7E" strokeWidth="4" />
          <line x1="0" y1="360" x2="1080" y2="360" stroke="#B89B7E" strokeWidth="4" />
        </g>

        {/* 5. YOUNG DALE (Standing on Left, matching insp_007.png) */}
        <g id="young-dale" transform="translate(230, 880)">
          {/* Shoes */}
          <rect x="35" y="690" width="60" height="30" rx="8" fill="#FFFFFF" stroke="#111827" strokeWidth="5" />
          <rect x="115" y="690" width="60" height="30" rx="8" fill="#FFFFFF" stroke="#111827" strokeWidth="5" />

          {/* Denim Jeans Legs */}
          <rect x="42" y="470" width="46" height="230" fill="#3B82F6" stroke="#111827" strokeWidth="5" />
          <rect x="122" y="470" width="46" height="230" fill="#3B82F6" stroke="#111827" strokeWidth="5" />

          {/* Blue Hoodie / Sweater Torso */}
          <rect x="25" y="240" width="160" height="240" rx="16" fill="#38BDF8" stroke="#111827" strokeWidth="6" />
          {/* White Stripe across Chest */}
          <rect x="25" y="340" width="160" height="18" fill="#FFFFFF" stroke="#111827" strokeWidth="4" />

          {/* Backpack Straps */}
          <rect x="50" y="240" width="16" height="160" fill="#1E293B" stroke="#0F172A" strokeWidth="4" />
          <rect x="144" y="240" width="16" height="160" fill="#1E293B" stroke="#0F172A" strokeWidth="4" />

          {/* Hands */}
          <ellipse cx="25" cy="460" rx="16" ry="16" fill="#FBCFE8" stroke="#111827" strokeWidth="4" />
          <ellipse cx="185" cy="460" rx="16" ry="16" fill="#FBCFE8" stroke="#111827" strokeWidth="4" />

          {/* Neck */}
          <rect x="88" y="200" width="34" height="45" fill="#FBCFE8" stroke="#111827" strokeWidth="5" />

          {/* Head */}
          <ellipse cx="105" cy="120" rx="75" ry="85" fill="#FED7AA" stroke="#111827" strokeWidth="6" />

          {/* Hair */}
          <path d="M 35,90 C 35,10 175,10 175,90 C 175,10 145,20 105,25 C 65,20 35,10 35,90 Z" fill="#6B4F35" stroke="#111827" strokeWidth="5" />

          {/* Eyeglasses */}
          <rect x="45" y="90" width="55" height="42" rx="8" fill="#FFFFFF" stroke="#111827" strokeWidth="5" />
          <rect x="110" y="90" width="55" height="42" rx="8" fill="#FFFFFF" stroke="#111827" strokeWidth="5" />
          <line x1="100" y1="105" x2="110" y2="105" stroke="#111827" strokeWidth="5" />

          {/* HEART EYES (Love at first sight!) */}
          <g transform={`translate(0, ${heartFloat})`}>
            {/* Left heart eye */}
            <path d="M 72,118 C 72,110 64,102 56,108 C 48,114 56,126 72,134 C 88,126 96,114 88,108 C 80,102 72,110 72,118 Z" fill="#F43F5E" transform="scale(0.8) translate(18, 22)" />
            {/* Right heart eye */}
            <path d="M 72,118 C 72,110 64,102 56,108 C 48,114 56,126 72,134 C 88,126 96,114 88,108 C 80,102 72,110 72,118 Z" fill="#F43F5E" transform="scale(0.8) translate(100, 22)" />
          </g>

          {/* Blushing Cheeks */}
          <ellipse cx="50" cy="142" rx="16" ry="10" fill="#FDA4AF" opacity="0.85" />
          <ellipse cx="160" cy="142" rx="16" ry="10" fill="#FDA4AF" opacity="0.85" />

          {/* Happy Grin */}
          <path d="M 85,150 Q 105,175 125,150 Z" fill="#DE3618" stroke="#111827" strokeWidth="4" />

          {/* Tiny Floating Hearts above head */}
          <g transform="translate(45, -15)">
            <path d="M 15,10 C 15,5 9,0 3,4 C -3,8 3,18 15,24 C 27,18 33,8 27,4 C 21,0 15,5 15,10 Z" fill="#FB7185" transform="scale(0.7)" />
          </g>
          <g transform="translate(140, -15)">
            <path d="M 15,10 C 15,5 9,0 3,4 C -3,8 3,18 15,24 C 27,18 33,8 27,4 C 21,0 15,5 15,10 Z" fill="#FB7185" transform="scale(0.7)" />
          </g>
        </g>

        {/* 6. HIGH SCHOOL MAYA (Standing on Right, matching insp_007.png) */}
        <g id="young-maya" transform="translate(640, 860)">
          {/* Shoes */}
          <rect x="55" y="710" width="60" height="30" rx="8" fill="#FFFFFF" stroke="#111827" strokeWidth="5" />
          <rect x="125" y="710" width="60" height="30" rx="8" fill="#FFFFFF" stroke="#111827" strokeWidth="5" />

          {/* Light Blue Skinny Jeans */}
          <rect x="62" y="470" width="44" height="250" fill="#93C5FD" stroke="#111827" strokeWidth="5" />
          <rect x="132" y="470" width="44" height="250" fill="#93C5FD" stroke="#111827" strokeWidth="5" />

          {/* White Undershirt */}
          <rect x="75" y="270" width="90" height="210" fill="#FFFFFF" stroke="#111827" strokeWidth="5" />

          {/* Red Open Cardigan / Jacket */}
          <path d="M 40,265 L 75,265 L 60,470 L 35,470 Z" fill="#EF4444" stroke="#111827" strokeWidth="5" />
          <path d="M 165,265 L 200,265 L 205,470 L 180,470 Z" fill="#EF4444" stroke="#111827" strokeWidth="5" />

          {/* Left Rest Arm */}
          <path d="M 40,270 L 30,440 L 60,440 L 60,270 Z" fill="#EF4444" stroke="#111827" strokeWidth="5" />
          <circle cx="45" cy="455" r="16" fill="#FBCFE8" stroke="#111827" strokeWidth="4" />

          {/* Long Flowing Brown Hair (Back Layer) */}
          <path d="M 30,120 C 0,300 10,480 35,520 C 55,480 50,300 50,140 Z" fill="#451A03" stroke="#111827" strokeWidth="5" />
          <path d="M 190,120 C 230,300 230,480 205,520 C 185,480 180,300 180,140 Z" fill="#451A03" stroke="#111827" strokeWidth="5" />

          {/* Neck */}
          <rect x="105" y="220" width="30" height="50" fill="#FDE2D0" stroke="#111827" strokeWidth="4" />

          {/* Head */}
          <ellipse cx="120" cy="135" rx="65" ry="78" fill="#FDE2D0" stroke="#111827" strokeWidth="6" />

          {/* Hair Front Bangs */}
          <path d="M 55,100 C 60,30 180,30 185,100 C 160,70 80,70 55,100 Z" fill="#451A03" stroke="#111827" strokeWidth="5" />

          {/* Green Eyes with Eyelashes */}
          <ellipse cx="90" cy="130" rx="14" ry="12" fill="#FFFFFF" stroke="#111827" strokeWidth="3.5" />
          <circle cx="92" cy="130" r="7" fill="#15803D" />
          <circle cx="94" cy="128" r="2.5" fill="#FFFFFF" />
          {/* Eyelashes */}
          <path d="M 78,120 Q 90,112 104,120" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />

          <ellipse cx="148" cy="130" rx="14" ry="12" fill="#FFFFFF" stroke="#111827" strokeWidth="3.5" />
          <circle cx="150" cy="130" r="7" fill="#15803D" />
          <circle cx="152" cy="128" r="2.5" fill="#FFFFFF" />
          {/* Eyelashes */}
          <path d="M 136,120 Q 148,112 162,120" stroke="#111827" strokeWidth="4" fill="none" strokeLinecap="round" />

          {/* Cute Nose & Lips */}
          <path d="M 120,145 L 118,155 L 123,155" stroke="#C27855" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M 108,168 Q 120,178 132,168" stroke="#DC2626" strokeWidth="4" fill="none" strokeLinecap="round" />

          {/* Waving Right Arm (Raised up!) */}
          <g id="maya-wave-arm" transform={`translate(195, 270) rotate(${waveAngle})`}>
            {/* Sleeve */}
            <path d="M 0,0 L 45,-150 L 80,-140 L 25,15 Z" fill="#EF4444" stroke="#111827" strokeWidth="5" />
            {/* White Cuff */}
            <rect x="42" y="-155" width="40" height="15" rx="3" fill="#FFFFFF" stroke="#111827" strokeWidth="4" transform="rotate(14, 42, -155)" />
            {/* Maya Hand Waving */}
            <circle cx="68" cy="-180" r="20" fill="#FDE2D0" stroke="#111827" strokeWidth="4" />
          </g>

          {/* "hi!" Cartoon Speech Bubble (insp_007.png) */}
          <g id="speech-bubble" transform="translate(170, -60)">
            <rect width="170" height="90" rx="24" fill="#FFFFFF" stroke="#111827" strokeWidth="6" />
            <polygon points="50,90 20,130 80,90" fill="#FFFFFF" stroke="#111827" strokeWidth="6" strokeLinejoin="round" />
            <rect x="48" y="80" width="34" height="14" fill="#FFFFFF" /> {/* cover overlap */}
            <text
              x="85"
              y="58"
              fill="#111827"
              fontSize="48"
              fontWeight="900"
              fontFamily="'Montserrat', Impact, sans-serif"
              textAnchor="middle"
            >
              hi!
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};
