import React from 'react';
import { interpolate, spring, useCurrentFrame } from 'remotion';

interface CommentStickerDay27Props {
  startFrame?: number;
  width?: number;
}

export const CommentStickerDay27: React.FC<CommentStickerDay27Props> = ({
  startFrame = 8,
  width = 640,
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
  const floatRot = Math.sin(relFrame * 0.05) * 1.5 - 1.0;

  // Gentle exit fade
  const opacity = interpolate(relFrame, [0, 4, 185, 200], [0, 1, 1, 0], {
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
          background: 'rgba(15, 23, 42, 0.94)',
          border: '3.5px solid #F59E0B',
          boxShadow: '0 16px 36px rgba(0,0,0,0.5), 0 0 24px rgba(245, 158, 11, 0.4)',
          borderRadius: 22,
          padding: '18px 24px',
          backdropFilter: 'blur(12px)',
          fontFamily: 'Impact, Arial Black, sans-serif',
          color: '#FFFFFF',
        }}
      >
        {/* Header with platform badge & username */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #F59E0B, #EF4444)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 22,
              boxShadow: '0 2px 8px rgba(0,0,0,0.4)',
            }}
          >
            🦅
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 20, color: '#FCD34D', fontWeight: 900 }}>@BrowWhisperer</span>
              <span
                style={{
                  background: '#EF4444',
                  color: '#FFFFFF',
                  fontSize: 11,
                  padding: '2px 8px',
                  borderRadius: 10,
                  letterSpacing: '0.05em',
                }}
              >
                TOP VOTED (94%)
              </span>
            </div>
            <span style={{ fontSize: 13, color: '#94A3B8', fontFamily: 'sans-serif' }}>Replying to Day 3: The Deodorant</span>
          </div>
        </div>

        {/* Comment Body */}
        <div
          style={{
            fontSize: 23,
            lineHeight: 1.25,
            color: '#F8FAFC',
            letterSpacing: '0.01em',
            textShadow: '0 2px 4px rgba(0,0,0,0.6)',
          }}
        >
          <span style={{ color: '#FACC15' }}>94% OF US VOTED PLUCK.</span> BRO THAT UNIBROW HAS SQUATTER'S RIGHTS PLEASE SEVER THE CONNECTION 😭💀
        </div>

        {/* Likes / Reply Stats */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            marginTop: 12,
            fontSize: 13,
            color: '#94A3B8',
            fontFamily: 'sans-serif',
          }}
        >
          <span>❤️ 19.4K</span>
          <span>💬 982 replies</span>
          <span style={{ marginLeft: 'auto', color: '#10B981', fontWeight: 'bold' }}>DAY 27 VERDICT</span>
        </div>
      </div>
    </div>
  );
};
