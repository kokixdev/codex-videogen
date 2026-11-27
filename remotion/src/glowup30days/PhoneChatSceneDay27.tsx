import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const PhoneChatSceneDay27: React.FC = () => {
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
          background: 'rgba(15, 23, 42, 0.95)',
          border: '3px solid #F43F5E',
          borderRadius: 24,
          padding: '20px 24px',
          boxShadow: '0 20px 40px rgba(0,0,0,0.7), 0 0 30px rgba(244, 63, 94, 0.35)',
          backdropFilter: 'blur(16px)',
          fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
          color: '#FFFFFF',
        }}
      >
        {/* Header with App badge, contact name, and timestamp */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 12 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #F43F5E, #EC4899)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 24,
            }}
          >
            🌸
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 22, fontWeight: 800, color: '#F8FAFC' }}>Maya</span>
              <span style={{ fontSize: 13, color: '#F43F5E', fontWeight: 700 }}>MAID OF HONOR</span>
            </div>
            <span style={{ fontSize: 13, color: '#94A3B8' }}>iMessage • Just now</span>
          </div>
        </div>

        {/* Message body */}
        <div
          style={{
            fontSize: 25,
            lineHeight: 1.35,
            fontWeight: 500,
            color: '#F1F5F9',
            letterSpacing: '-0.01em',
          }}
        >
          Hey Marlon! My mom said you look{' '}
          <span style={{ color: '#FACC15', fontWeight: 700 }}>20% less like a cryptid</span>! Can you practice smiling without flashing the gold tooth gap though? Excited for the rehearsal dinner!!
        </div>

        {/* Subtle delivery stamp */}
        <div style={{ marginTop: 10, fontSize: 12, color: '#64748B', textAlign: 'right' }}>
          Delivered • 27 Days to the Wedding
        </div>
      </div>
    </div>
  );
};
