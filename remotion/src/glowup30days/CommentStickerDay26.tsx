import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';

interface CommentStickerDay26Props {
  startFrame?: number;
  width?: number;
}

export const CommentStickerDay26: React.FC<CommentStickerDay26Props> = ({
  startFrame = 8,
  width = 680,
}) => {
  const frame = useCurrentFrame();
  const relFrame = Math.max(0, frame - startFrame);

  // High-energy spring pop-in
  const popProgress = spring({
    frame: relFrame,
    fps: 30,
    config: {
      damping: 11,
      stiffness: 150,
      mass: 0.8,
    },
  });

  // Floating gentle bob after entry
  const floatBobY = Math.sin(relFrame * 0.08) * 4;
  const floatRot = Math.sin(relFrame * 0.05) * 1.4 - 0.8;

  // Gentle exit fade
  const opacity = interpolate(relFrame, [0, 4, 210, 230], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (frame < startFrame || opacity <= 0.01) return null;

  return (
    <div
      style={{
        width,
        transform: `scale(${popProgress}) translateY(${floatBobY}px) rotate(${floatRot}deg)`,
        transformOrigin: 'top center',
        opacity,
        zIndex: 50,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          background: 'rgba(15, 23, 42, 0.95)',
          border: '3.5px solid #38BDF8',
          boxShadow: `0 16px 36px rgba(0,0,0,0.55), 0 0 ${24 + Math.sin(relFrame * 0.15) * 12}px rgba(56, 189, 248, 0.55)`,
          borderRadius: 22,
          padding: '20px 26px',
          backdropFilter: 'blur(14px)',
          fontFamily: 'Impact, Arial Black, sans-serif',
          color: '#FFFFFF',
        }}
      >
        {/* Header with platform badge & username */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #0284C7, #38BDF8)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 24,
              boxShadow: '0 2px 10px rgba(2, 132, 199, 0.5)',
            }}
          >
            🦷
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 21, color: '#38BDF8', fontWeight: 900 }}>@DentalDr_Trent</span>
              <span
                style={{
                  background: 'linear-gradient(90deg, #0284C7, #0EA5E9)',
                  color: '#FFFFFF',
                  fontSize: 11,
                  fontWeight: 900,
                  padding: '3px 9px',
                  borderRadius: 10,
                  letterSpacing: '0.05em',
                  boxShadow: '0 2px 6px rgba(14, 165, 233, 0.4)',
                }}
              >
                TOP VOTED (92%)
              </span>
            </div>
            <span style={{ fontSize: 13, color: '#94A3B8', fontFamily: 'sans-serif' }}>
              Replying to Day 4: The Unibrow Severing
            </span>
          </div>
        </div>

        {/* Comment Body */}
        <div
          style={{
            fontSize: 23,
            lineHeight: 1.25,
            color: '#F8FAFC',
            textShadow: '0 2px 4px rgba(0,0,0,0.8)',
            marginBottom: 14,
          }}
        >
          DAY 26: BRUSH THE GODDAMN TEETH! Four years of yellow plaque is a biochemical weapon. Maya's gonna call off the wedding 🪥⚠️
        </div>

        {/* Interactive Audience Vote Tug-of-War Bar */}
        <div style={{ marginBottom: 14 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 900, marginBottom: 5 }}>
            <span style={{ color: '#38BDF8' }}>🪥 BRUSH (92%)</span>
            <span style={{ color: '#F87171' }}>🪒 SHAVE (8%)</span>
          </div>
          <div
            style={{
              height: 12,
              borderRadius: 6,
              background: 'rgba(255,255,255,0.1)',
              overflow: 'hidden',
              display: 'flex',
              boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.5)',
            }}
          >
            <div
              style={{
                width: '92%',
                height: '100%',
                background: 'linear-gradient(90deg, #0284C7, #38BDF8)',
                boxShadow: '0 0 10px rgba(56, 189, 248, 0.6)',
              }}
            />
            <div
              style={{
                width: '8%',
                height: '100%',
                background: '#EF4444',
                opacity: 0.8,
              }}
            />
          </div>
        </div>

        {/* Footer Metrics */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(255,255,255,0.12)',
            paddingTop: 10,
            fontSize: 14,
            color: '#94A3B8',
            fontFamily: 'sans-serif',
          }}
        >
          <div style={{ display: 'flex', gap: 14 }}>
            <span>❤️ 38.4K</span>
            <span>💬 4,210 replies</span>
          </div>
          <div
            style={{
              color: '#F59E0B',
              fontWeight: 800,
              fontSize: 12,
              background: 'rgba(245, 158, 11, 0.15)',
              padding: '3px 8px',
              borderRadius: 6,
            }}
          >
            🚫 8% SHAVE REJECTED
          </div>
        </div>
      </div>
    </div>
  );
};
