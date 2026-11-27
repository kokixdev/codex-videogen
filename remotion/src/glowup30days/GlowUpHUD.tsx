import React from 'react';

export interface GlowUpHUDProps {
  daysLeft?: number;
  glowUpPercent?: number;
  eventBannerText?: string;
  hideBanner?: boolean;
  align?: 'left' | 'center';
}

export const GlowUpHUD: React.FC<GlowUpHUDProps> = ({
  daysLeft = 30,
  glowUpPercent = 0,
  eventBannerText = '30 DAYS TO THE WEDDING',
  hideBanner = false,
  align = 'left',
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        top: 80,
        left: align === 'left' ? 70 : 0,
        right: align === 'left' ? 'auto' : 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'left' ? 'flex-start' : 'center',
        gap: 16,
        zIndex: 50,
        fontFamily: "'Inter', 'Montserrat', -apple-system, sans-serif",
      }}
    >
      {/* Top Counters Row (insp_001.png, insp_018.png, insp_025.png) */}
      <div
        style={{
          display: 'flex',
          gap: 14,
          alignItems: 'center',
        }}
      >
        {/* DAYS LEFT BADGE */}
        <div
          style={{
            backgroundColor: '#101726',
            borderRadius: 16,
            padding: '10px 22px',
            border: '2px solid #1E293B',
            boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
            textAlign: 'center',
            minWidth: 120,
          }}
        >
          <div
            style={{
              color: '#94A3B8',
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginBottom: 2,
            }}
          >
            DAYS LEFT
          </div>
          <div
            style={{
              color: '#FACC15',
              fontSize: 42,
              fontWeight: 900,
              lineHeight: 1,
            }}
          >
            {daysLeft}
          </div>
        </div>

        {/* GLOW-UP % BADGE */}
        <div
          style={{
            backgroundColor: '#101726',
            borderRadius: 16,
            padding: '10px 22px',
            border: '2px solid #1E293B',
            boxShadow: '0 8px 24px rgba(0,0,0,0.5)',
            textAlign: 'center',
            minWidth: 120,
          }}
        >
          <div
            style={{
              color: '#94A3B8',
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: '1px',
              textTransform: 'uppercase',
              marginBottom: 2,
            }}
          >
            GLOW-UP
          </div>
          <div
            style={{
              color: '#22C55E',
              fontSize: 42,
              fontWeight: 900,
              lineHeight: 1,
            }}
          >
            {glowUpPercent}%
          </div>
        </div>
      </div>

      {/* EVENT BANNER (Yellow Bordered Pill) */}
      {!hideBanner && (
        <div
          style={{
            backgroundColor: '#090D16',
            borderRadius: 9999,
            padding: '10px 34px',
            border: '3px solid #F59E0B',
            boxShadow: '0 0 20px rgba(245, 158, 11, 0.4), 0 8px 24px rgba(0,0,0,0.6)',
            textAlign: 'center',
          }}
        >
          <span
            style={{
              color: '#FFFFFF',
              fontSize: 24,
              fontWeight: 900,
              letterSpacing: '2px',
              textTransform: 'uppercase',
            }}
          >
            {eventBannerText}
          </span>
        </div>
      )}
    </div>
  );
};
