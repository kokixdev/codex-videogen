import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

interface CommentStickerProps {
  startFrame?: number;
  endFrame?: number;
}

export const CommentSticker: React.FC<CommentStickerProps> = ({
  startFrame = 10,
  endFrame = 150,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (frame < startFrame || frame > endFrame) {
    return null;
  }

  const relFrame = frame - startFrame;
  const exitFrames = endFrame - frame;

  // Spring pop-in animation
  const popScale = spring({
    frame: relFrame,
    fps,
    config: {
      damping: 10,
      mass: 0.6,
      stiffness: 140,
    },
  });

  // Smooth exit fade & slide down
  const exitOpacity = exitFrames < 15 ? interpolate(exitFrames, [0, 15], [0, 1]) : 1;
  const exitTranslateY = exitFrames < 15 ? interpolate(exitFrames, [0, 15], [20, 0]) : 0;

  // Subtle floating idle motion
  const idleFloat = Math.sin(relFrame * 0.1) * 3;

  return (
    <div
      style={{
        position: 'absolute',
        top: 260,
        left: 60,
        right: 60,
        zIndex: 100,
        transform: `scale(${popScale}) translateY(${idleFloat + exitTranslateY}px)`,
        opacity: exitOpacity,
        transformOrigin: '50% 0%',
      }}
    >
      <div
        style={{
          background: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(16px)',
          borderRadius: 24,
          padding: '20px 24px',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.45), 0 0 0 3px rgba(0, 0, 0, 0.85)',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        }}
      >
        {/* Top Header: User info + Tag */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {/* User Avatar */}
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #EC4899, #8B5CF6)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFF',
                fontWeight: 900,
                fontSize: 20,
                boxShadow: '0 4px 10px rgba(139, 92, 246, 0.4)',
              }}
            >
              🧼
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontWeight: 800, fontSize: 20, color: '#0F172A' }}>
                  @glowup_voter
                </span>
                <span
                  style={{
                    backgroundColor: '#0EA5E9',
                    color: '#FFF',
                    borderRadius: '50%',
                    width: 16,
                    height: 16,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 10,
                    fontWeight: 900,
                  }}
                >
                  ✓
                </span>
              </div>
              <span style={{ fontSize: 13, color: '#64748B', fontWeight: 600 }}>
                Top Voted Choice • Episode 01
              </span>
            </div>
          </div>

          {/* Heart / Like count */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              background: '#FEE2E2',
              padding: '6px 12px',
              borderRadius: 20,
              color: '#DC2626',
              fontWeight: 800,
              fontSize: 15,
            }}
          >
            <span>❤️</span>
            <span>18.4K</span>
          </div>
        </div>

        {/* Comment Text with emojis */}
        <div
          style={{
            fontSize: 24,
            fontWeight: 800,
            lineHeight: 1.3,
            color: '#1E293B',
            letterSpacing: '-0.02em',
          }}
        >
          “In Day 1 you chose Marlon to shower... bro smells through the screen 💀🧼”
        </div>

        {/* Bottom pill tag */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span
            style={{
              backgroundColor: '#10B981',
              color: '#FFF',
              padding: '4px 10px',
              borderRadius: 8,
              fontSize: 12,
              fontWeight: 900,
              letterSpacing: '0.05em',
            }}
          >
            WINNING POLL: 94% SHOWER
          </span>
        </div>
      </div>
    </div>
  );
};
