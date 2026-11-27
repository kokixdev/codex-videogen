import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const PhoneChatSceneDay26: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Notification card drops down from top with bouncy spring
  const dropProgress = spring({
    frame,
    fps,
    config: { damping: 13, stiffness: 140 },
  });

  const translateY = (1 - dropProgress) * -220;

  return (
    <div
      style={{
        position: 'absolute',
        top: 285, // Sits cleanly below the HUD banner at top: 80-220
        left: 40,
        right: 40,
        transform: `translateY(${translateY}px)`,
        zIndex: 55,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          background: 'rgba(15, 23, 42, 0.96)',
          border: '3px solid #F43F5E',
          borderRadius: 24,
          padding: '22px 26px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.7), 0 0 32px rgba(244, 63, 94, 0.4)',
          backdropFilter: 'blur(16px)',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
          color: '#FFFFFF',
        }}
      >
        {/* Header with App badge, contact name, and timestamp */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
          <div
            style={{
              width: 50,
              height: 50,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #F43F5E, #FB7185)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 26,
              boxShadow: '0 4px 12px rgba(244, 63, 94, 0.5)',
            }}
          >
            💍
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 23, fontWeight: 800, color: '#F8FAFC' }}>Maya</span>
              <span
                style={{
                  fontSize: 12,
                  color: '#FFFFFF',
                  background: '#F43F5E',
                  fontWeight: 800,
                  padding: '2px 8px',
                  borderRadius: 8,
                }}
              >
                FIANCÉE
              </span>
            </div>
            <span style={{ fontSize: 13, color: '#94A3B8' }}>iMessage • Just now</span>
          </div>
        </div>

        {/* Message body */}
        <div
          style={{
            fontSize: 24,
            lineHeight: 1.35,
            fontWeight: 500,
            color: '#F1F5F9',
            letterSpacing: '-0.01em',
            marginBottom: 8,
          }}
        >
          Wait... did you just <span style={{ color: '#38BDF8', fontWeight: 800 }}>BRUSH</span> your teeth?! The glare off your gold tooth{' '}
          <span style={{ color: '#FACC15', fontWeight: 800 }}>literally just blinded my GPS</span> on the turnpike 💀✨
        </div>
        <div
          style={{
            fontSize: 22,
            lineHeight: 1.3,
            color: '#CBD5E1',
            fontStyle: 'italic',
          }}
        >
          "Now what are we doing about the bird's nest on your neck? 26 days left!!"
        </div>

        {/* Subtle delivery stamp */}
        <div style={{ marginTop: 12, fontSize: 13, color: '#64748B', textAlign: 'right' }}>
          Delivered • 26 Days to the Wedding
        </div>
      </div>
    </div>
  );
};
