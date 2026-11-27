import React from 'react';
import { Easing, interpolate, useCurrentFrame } from 'remotion';
import { CharacterDale } from './CharacterDale';

export const BusScene: React.FC = () => {
  const rawFrame = useCurrentFrame();
  // Support both full composition (frames 1760-1860) and standalone preview (0-100)
  const relFrame = rawFrame >= 1700 ? Math.max(0, rawFrame - 1760) : rawFrame;

  // 1. Outside City Scenery Scroll (Smooth right-to-left translation)
  const cityScroll = (relFrame * 14) % 1800;
  // Walker and dog travel along the sidewalk
  const walkerX = 860 - ((relFrame * 11) % 1500);

  // 2. Window Shade Snaps Down at end of scene (Matching insp_021.png 1:1)
  // Voiceover: "...and pulls down the shade." [SFX_BLINDS_SHUT] snap!
  // Frame 1760 to 1828 (relFrame 0 to 68): Dale looking at reflection
  // Frame 1828 to 1850 (relFrame 68 to 90): Shade pulls down
  // Frame 1850 to 1860 (relFrame 90 to 100): Shade completely shut over face
  const shadeProgress = interpolate(relFrame, [68, 90], [0, 1], {
    easing: Easing.bezier(0.25, 0.1, 0.25, 1),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  // Shade descends down to ~940px, covering Dale's face reflection and leaving dirty shirt bottom visible (insp_021.png)
  const shadeHeight = shadeProgress * 940;

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: '#D7CBB5', // Authentic warm transit / bus interior wall color
        overflow: 'hidden',
      }}
    >
      {/* ========================================================= */}
      {/* 1. BUS / TRAIN WINDOW (Rounded viewport showing city & reflection) */}
      {/* ========================================================= */}
      <div
        style={{
          position: 'absolute',
          left: 136,
          top: 200,
          width: 808,
          height: 1180,
          borderRadius: 36,
          overflow: 'hidden',
          backgroundColor: '#93C5FD', // Daytime sky
        }}
      >
        {/* A. OUTSIDE SCENERY: BUILDINGS & CLOUDS (Vector cartoon cityscape matching train_insp_15.png) */}
        <svg
          viewBox="0 0 808 1180"
          width={808}
          height={1180}
          style={{ position: 'absolute', inset: 0 }}
        >
          {/* Sunny Daytime Sky Base */}
          <rect width="808" height="1180" fill="#93C5FD" />

          {/* Drifting Clouds */}
          <g opacity="0.6">
            <ellipse cx="200" cy="180" rx="90" ry="34" fill="#FFFFFF" />
            <ellipse cx="260" cy="170" rx="70" ry="40" fill="#FFFFFF" />
            <ellipse cx="640" cy="220" rx="110" ry="40" fill="#FFFFFF" />
            <ellipse cx="720" cy="210" rx="80" ry="45" fill="#FFFFFF" />
          </g>

          {/* Scrolling Cartoon Buildings (2 identical sets across 3600px width for seamless loop) */}
          <g transform={`translate(${-cityScroll}, 0)`}>
            {[0, 1800].map((baseX) => (
              <g key={baseX} transform={`translate(${baseX}, 0)`}>
                {/* Building 1: Mint Green */}
                <rect x="0" y="240" width="280" height="560" fill="#34D399" stroke="#1E293B" strokeWidth="5" />
                {[0, 1, 2, 3].map((row) => (
                  <g key={`b1-${row}`} transform={`translate(0, ${280 + row * 110})`}>
                    <rect x="40" y="0" width="80" height="70" rx="4" fill="#FEF08A" stroke="#1E293B" strokeWidth="3.5" />
                    <rect x="160" y="0" width="80" height="70" rx="4" fill="#FEF08A" stroke="#1E293B" strokeWidth="3.5" />
                  </g>
                ))}

                {/* Building 2: Vibrant Peach / Orange */}
                <rect x="280" y="200" width="300" height="600" fill="#FB923C" stroke="#1E293B" strokeWidth="5" />
                {[0, 1, 2, 3, 4].map((row) => (
                  <g key={`b2-${row}`} transform={`translate(0, ${240 + row * 105})`}>
                    <rect x="320" y="0" width="65" height="65" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
                    <rect x="410" y="0" width="65" height="65" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
                    <rect x="500" y="0" width="65" height="65" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
                  </g>
                ))}

                {/* Building 3: Sky Blue */}
                <rect x="580" y="220" width="310" height="580" fill="#38BDF8" stroke="#1E293B" strokeWidth="5" />
                {[0, 1, 2, 3, 4].map((row) => (
                  <g key={`b3-${row}`} transform={`translate(0, ${260 + row * 105})`}>
                    <rect x="620" y="0" width="68" height="65" rx="4" fill="#FEF08A" stroke="#1E293B" strokeWidth="3.5" />
                    <rect x="710" y="0" width="68" height="65" rx="4" fill="#FEF08A" stroke="#1E293B" strokeWidth="3.5" />
                    <rect x="800" y="0" width="68" height="65" rx="4" fill="#FEF08A" stroke="#1E293B" strokeWidth="3.5" />
                  </g>
                ))}

                {/* Building 4: Coral / Rose Pink */}
                <rect x="890" y="260" width="290" height="540" fill="#FB7185" stroke="#1E293B" strokeWidth="5" />
                {[0, 1, 2, 3].map((row) => (
                  <g key={`b4-${row}`} transform={`translate(0, ${300 + row * 115})`}>
                    <rect x="930" y="0" width="80" height="70" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
                    <rect x="1050" y="0" width="80" height="70" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
                  </g>
                ))}

                {/* Building 5: Sunflower Yellow */}
                <rect x="1180" y="210" width="320" height="590" fill="#FACC15" stroke="#1E293B" strokeWidth="5" />
                {[0, 1, 2, 3, 4].map((row) => (
                  <g key={`b5-${row}`} transform={`translate(0, ${250 + row * 105})`}>
                    <rect x="1220" y="0" width="70" height="65" rx="4" fill="#FEF08A" stroke="#1E293B" strokeWidth="3.5" />
                    <rect x="1315" y="0" width="70" height="65" rx="4" fill="#FEF08A" stroke="#1E293B" strokeWidth="3.5" />
                    <rect x="1410" y="0" width="70" height="65" rx="4" fill="#FEF08A" stroke="#1E293B" strokeWidth="3.5" />
                  </g>
                ))}

                {/* Building 6: Soft Purple / Lilac */}
                <rect x="1500" y="230" width="300" height="570" fill="#A78BFA" stroke="#1E293B" strokeWidth="5" />
                {[0, 1, 2, 3, 4].map((row) => (
                  <g key={`b6-${row}`} transform={`translate(0, ${270 + row * 105})`}>
                    <rect x="1545" y="0" width="75" height="65" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
                    <rect x="1665" y="0" width="75" height="65" rx="4" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3.5" />
                  </g>
                ))}
              </g>
            ))}
          </g>

          {/* Sidewalk Barrier / Concrete Curb at y = 800 (Horizontal band across window) */}
          <rect x="0" y="800" width="808" height="150" fill="#E2E8F0" stroke="#1E293B" strokeWidth="5" />
          <line x1="0" y1="800" x2="808" y2="800" stroke="#0F172A" strokeWidth="6" />

          {/* Street Level Asphalt below sidewalk */}
          <rect x="0" y="950" width="808" height="230" fill="#334155" />

          {/* B. PEDESTRIAN WALKING A LITTLE BROWN DOG (Matching train_insp_15.png & train_insp_21.png) */}
          <g transform={`translate(${walkerX}, 720)`}>
            {/* Person */}
            {/* Head */}
            <circle cx="0" cy="0" r="18" fill="#ECCCA2" stroke="#221C16" strokeWidth="3.5" />
            {/* Brown Hair */}
            <path d="M -18,-2 C -18,-24 18,-24 18,-2 C 16,-8 6,-14 -2,-12 C -10,-10 -16,-6 -18,-2 Z" fill="#451A03" />
            {/* Happy Eye & Smile */}
            <circle cx="6" cy="-2" r="2.5" fill="#221C16" />
            <path d="M 4,6 Q 8,11 12,6" stroke="#221C16" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Blue Shirt Torso */}
            <path d="M -14,18 L 14,18 L 18,72 L -18,72 Z" fill="#2563EB" stroke="#221C16" strokeWidth="3.5" strokeLinejoin="round" />
            {/* Grey Trousers Legs (walking oscillation) */}
            <rect x="-12" y="72" width="10" height="38" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
            <rect x="2" y="72" width="10" height="38" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="3" />
            {/* Arm holding leash */}
            <path d="M 10,34 L 28,48" stroke="#ECCCA2" strokeWidth="7" strokeLinecap="round" />
            {/* Red Leash String */}
            <path d="M 28,48 Q 50,66 65,82" stroke="#EF4444" strokeWidth="3.5" fill="none" />

            {/* Little Brown Dog */}
            <g transform="translate(65, 80)">
              {/* Dog Body */}
              <ellipse cx="0" cy="0" rx="22" ry="14" fill="#D97706" stroke="#221C16" strokeWidth="3" />
              {/* Dog Head */}
              <circle cx="-16" cy="-7" r="10" fill="#D97706" stroke="#221C16" strokeWidth="3" />
              {/* Dog Ear */}
              <path d="M -14,-14 Q -22,-6 -18,2" stroke="#92400E" strokeWidth="3.5" fill="none" strokeLinecap="round" />
              {/* Dog Eye & Nose */}
              <circle cx="-20" cy="-8" r="2" fill="#221C16" />
              <circle cx="-26" cy="-6" r="2.5" fill="#221C16" />
              {/* 4 Little Stick Legs */}
              <line x1="-12" y1="12" x2="-14" y2="24" stroke="#221C16" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="-5" y1="12" x2="-4" y2="24" stroke="#221C16" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="8" y1="12" x2="6" y2="24" stroke="#221C16" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="15" y1="12" x2="16" y2="24" stroke="#221C16" strokeWidth="3.5" strokeLinecap="round" />
              {/* Wagging Tail */}
              <path d="M 18,-4 Q 28,-14 24,-20" stroke="#D97706" strokeWidth="3.5" fill="none" strokeLinecap="round" />
            </g>
          </g>
        </svg>

        {/* C. GLASS TINT OVERLAY (Provides realistic semi-transparent glass reflection depth) */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundColor: 'rgba(15, 23, 42, 0.20)',
            pointerEvents: 'none',
          }}
        />

        {/* ========================================================= */}
        {/* D. DALE'S AUTHENTIC CHARACTER REFLECTION (train_insp_15.png 1:1) */}
        {/* Medium Close-Up: Head, shoulders, dirty shirt & belly filling window */}
        {/* ========================================================= */}
        <div
          style={{
            position: 'absolute',
            top: 50,
            left: '50%',
            transform: 'translateX(-50%)',
            width: 1220,
            height: 1800,
            opacity: 0.65, // Authentic semi-transparent reflection
            filter: 'contrast(1.06) brightness(0.92)',
            pointerEvents: 'none',
          }}
        >
          <CharacterDale
            glowUpPercent={0}
            expression="awkward" // Sad, dejected self-conscious expression seeing his reflection
            showStink={true}
            showFlies={true}
            isWaving={false}
            width={1220}
            height={1800}
          />
        </div>

        {/* E. GLASS SPECULAR GLARE LINES (Diagonal glossy reflections on window pane) */}
        <svg
          viewBox="0 0 808 1180"
          width={808}
          height={1180}
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}
        >
          {/* Main Diagonal Glass Glare */}
          <polygon
            points="120,0 260,0 60,1180 -80,1180"
            fill="#FFFFFF"
            opacity="0.12"
          />
          {/* Secondary Thin Glare */}
          <polygon
            points="340,0 410,0 210,1180 140,1180"
            fill="#FFFFFF"
            opacity="0.08"
          />
          {/* Third Subtle Glare */}
          <polygon
            points="620,0 670,0 470,1180 420,1180"
            fill="#FFFFFF"
            opacity="0.06"
          />
        </svg>

        {/* ========================================================= */}
        {/* F. ROLLER SHADE PULLING DOWN (Matching insp_021.png 1:1) */}
        {/* ========================================================= */}
        {shadeHeight > 0 && (
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              height: shadeHeight,
              overflow: 'visible',
              zIndex: 30,
            }}
          >
            {/* 1. Tan Wooden Slatted Shade Fabric */}
            <svg
              width="100%"
              height="100%"
              style={{ display: 'block' }}
            >
              <defs>
                <pattern id="shadeSlatTexture" width="100" height="48" patternUnits="userSpaceOnUse">
                  <rect width="100" height="48" fill="#CBB285" />
                  <line x1="0" y1="46" x2="100" y2="46" stroke="#9A7B4F" strokeWidth="2.5" />
                  <line x1="0" y1="48" x2="100" y2="48" stroke="#7A5F3A" strokeWidth="1.5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#shadeSlatTexture)" />
            </svg>

            {/* 2. Bottom Wooden Slat Bar with Center Pull Tab Ring */}
            <div
              style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: 32,
                backgroundColor: '#8C734B',
                borderTop: '3px solid #A88E62',
                borderBottom: '4px solid #4A3A22',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              {/* Pull Ring Tab at Center */}
              <div
                style={{
                  position: 'absolute',
                  top: 14,
                  width: 58,
                  height: 58,
                  borderRadius: '50%',
                  backgroundColor: '#DEB887',
                  border: '5px solid #3E2C1A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 8px rgba(0,0,0,0.4)',
                }}
              >
                {/* Center hole of pull ring */}
                <div
                  style={{
                    width: 24,
                    height: 24,
                    borderRadius: '50%',
                    backgroundColor: '#D7CBB5',
                    border: '3.5px solid #3E2C1A',
                  }}
                />
              </div>

              {/* 3. DALE'S REFLECTION'S HAND GRIPPING THE PULL RING (insp_021.png) */}
              {shadeProgress > 0.05 && (
                <svg
                  width="120"
                  height="120"
                  viewBox="-60 0 120 120"
                  style={{
                    position: 'absolute',
                    top: 14,
                    left: '50%',
                    transform: 'translateX(-50%)',
                    overflow: 'visible',
                    pointerEvents: 'none',
                  }}
                >
                  {/* Fleshy cartoon fist cupping the bottom ring tab */}
                  <circle cx="0" cy="30" r="20" fill="#ECCCA2" stroke="#221C16" strokeWidth="4.5" />
                  {/* Thumb wrapped around front of ring */}
                  <ellipse cx="-11" cy="21" rx="8" ry="11" fill="#ECCCA2" stroke="#221C16" strokeWidth="3.5" transform="rotate(-15 -11 21)" />
                  {/* Finger creases */}
                  <path d="M 0,38 L 0,48" stroke="#221C16" strokeWidth="2.5" strokeLinecap="round" />
                  <path d="M 8,36 L 8,46" stroke="#221C16" strokeWidth="2.5" strokeLinecap="round" />
                  {/* 3 Gold knuckle rings matching Dale's iconic rings! */}
                  <rect x="-11" y="37" width="7" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                  <rect x="-3" y="39" width="7" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                  <rect x="5" y="38" width="7" height="6" rx="1.5" fill="#FACC15" stroke="#78350F" strokeWidth="1.2" />
                </svg>
              )}
            </div>
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* 2. WINDOW FRAME OVERLAY (Thick dark charcoal rounded border) */}
      {/* ========================================================= */}
      <div
        style={{
          position: 'absolute',
          left: 120,
          top: 184,
          width: 840,
          height: 1212,
          borderRadius: 44,
          border: '16px solid #2B3440',
          boxShadow: 'inset 0 0 16px rgba(0,0,0,0.6), 0 12px 36px rgba(0,0,0,0.4)',
          pointerEvents: 'none',
        }}
      />

      {/* ========================================================= */}
      {/* 3. BUS / TRAIN PASSENGER SEAT FOREGROUND (insp_021.png) */}
      {/* ========================================================= */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 480,
          overflow: 'hidden',
          zIndex: 40,
        }}
      >
        {/* Black Rubber Protective Grab Top Rail */}
        <div
          style={{
            height: 28,
            backgroundColor: '#0F172A',
            borderBottom: '3px solid #020617',
          }}
        />
        {/* Classic Blue Velour Passenger Seat Back */}
        <div
          style={{
            height: 452,
            backgroundColor: '#2563EB',
            position: 'relative',
          }}
        >
          {/* Subtle Fabric Texture Stitch Lines */}
          <div style={{ position: 'absolute', top: 90, left: 0, right: 0, height: 3, backgroundColor: '#1D4ED8' }} />
          <div style={{ position: 'absolute', top: 190, left: 0, right: 0, height: 3, backgroundColor: '#1D4ED8' }} />
          <div style={{ position: 'absolute', top: 290, left: 0, right: 0, height: 3, backgroundColor: '#1D4ED8' }} />
        </div>
      </div>
    </div>
  );
};
