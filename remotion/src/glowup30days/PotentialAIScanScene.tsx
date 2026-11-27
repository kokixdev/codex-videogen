import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export const PotentialAIScanScene: React.FC = () => {
  const frame = useCurrentFrame();

  // Scan line animation
  const scanY = interpolate(Math.sin(frame * 0.15), [-1, 1], [300, 1100]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        backgroundColor: 'rgba(5, 10, 24, 0.88)',
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 40px',
        overflow: 'hidden',
      }}
    >
      {/* Top App Branding */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          marginBottom: 30,
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: 12,
            background: 'linear-gradient(135deg, #3B82F6, #8B5CF6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            fontWeight: 900,
            fontSize: 26,
          }}
        >
          P
        </div>
        <span
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: 34,
            fontWeight: 900,
            letterSpacing: '2px',
            color: '#FFFFFF',
          }}
        >
          POTENTIAL AI
        </span>
      </div>

      {/* Biometric Face Target Reticle */}
      <div
        style={{
          width: 580,
          height: 620,
          borderRadius: 40,
          border: '3px solid #3B82F6',
          boxShadow: '0 0 40px rgba(59, 130, 246, 0.45), inset 0 0 40px rgba(59, 130, 246, 0.2)',
          position: 'relative',
          overflow: 'hidden',
          marginBottom: 40,
        }}
      >
        {/* Animated Laser Scanning Line */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: scanY - 300,
            height: 4,
            backgroundColor: '#38BDF8',
            boxShadow: '0 0 16px #38BDF8, 0 0 32px #0284C7',
          }}
        />

        {/* Biometric Reticle Corners */}
        <div style={{ position: 'absolute', top: 20, left: 20, width: 40, height: 40, borderTop: '4px solid #38BDF8', borderLeft: '4px solid #38BDF8' }} />
        <div style={{ position: 'absolute', top: 20, right: 20, width: 40, height: 40, borderTop: '4px solid #38BDF8', borderRight: '4px solid #38BDF8' }} />
        <div style={{ position: 'absolute', bottom: 20, left: 20, width: 40, height: 40, borderBottom: '4px solid #38BDF8', borderLeft: '4px solid #38BDF8' }} />
        <div style={{ position: 'absolute', bottom: 20, right: 20, width: 40, height: 40, borderBottom: '4px solid #38BDF8', borderRight: '4px solid #38BDF8' }} />

        {/* Target Status Tag */}
        <div
          style={{
            position: 'absolute',
            bottom: 24,
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: 'rgba(239, 68, 68, 0.25)',
            border: '1px solid #EF4444',
            color: '#FCA5A5',
            padding: '6px 18px',
            borderRadius: 20,
            fontSize: 16,
            fontWeight: 800,
            letterSpacing: '1px',
          }}
        >
          TARGET: DALE (BASELINE: 0%)
        </div>
      </div>

      {/* Biometric Scores Card */}
      <div
        style={{
          width: 580,
          backgroundColor: '#0F172A',
          border: '2px solid #1E293B',
          borderRadius: 28,
          padding: '24px 28px',
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
          boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#94A3B8', fontSize: 20, fontWeight: 700 }}>SKIN QUALITY</span>
          <span style={{ color: '#EF4444', fontSize: 22, fontWeight: 900 }}>1.2 / 10 (COOKED)</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#94A3B8', fontSize: 20, fontWeight: 700 }}>CANTHAL TILT</span>
          <span style={{ color: '#F59E0B', fontSize: 22, fontWeight: 900 }}>-4.2° (NEGATIVE)</span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#94A3B8', fontSize: 20, fontWeight: 700 }}>JAWLINE / GONIAL</span>
          <span style={{ color: '#EF4444', fontSize: 22, fontWeight: 900 }}>UNRECOGNIZED (CHIN)</span>
        </div>

        <div style={{ height: 1, backgroundColor: '#1E293B', margin: '4px 0' }} />

        {/* Ascension Potential */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ color: '#38BDF8', fontSize: 22, fontWeight: 900 }}>ASCENSION CEILING</span>
          <span style={{ color: '#10B981', fontSize: 26, fontWeight: 900 }}>10 / 10 CHAD</span>
        </div>
      </div>
    </div>
  );
};
