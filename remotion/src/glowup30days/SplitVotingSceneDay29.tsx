import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';
import { CharacterMarlon } from './CharacterMarlon';

export const SplitVotingSceneDay29: React.FC = () => {
  const frame = useCurrentFrame();

  // Pulsing glow for Vote button
  const glow = interpolate(Math.sin(frame * 0.15), [-1, 1], [0.4, 0.9]);

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        width: 1080,
        height: 1920,
        display: 'flex',
        flexDirection: 'row',
        zIndex: 50,
        overflow: 'hidden',
      }}
    >
      {/* 1. TOP HEADER BANNER: COMMENT ONE WORD */}
      <div
        style={{
          position: 'absolute',
          top: 175,
          left: 0,
          right: 0,
          display: 'flex',
          justifyContent: 'center',
          zIndex: 80,
        }}
      >
        <div
          style={{
            backgroundColor: '#0F172A',
            border: '4px solid #FACC15',
            borderRadius: 40,
            padding: '16px 44px',
            boxShadow: '0 12px 36px rgba(0,0,0,0.85)',
          }}
        >
          <span
            style={{
              color: '#FACC15',
              fontSize: 34,
              fontWeight: 900,
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              fontFamily: 'Impact, sans-serif',
            }}
          >
            COMMENT ONE WORD TO VOTE
          </span>
        </div>
      </div>

      {/* 2. LEFT SIDE: UNIBROW PLUCK (#1E1B4B Deep Indigo) */}
      <div
        style={{
          width: '50%',
          height: '100%',
          backgroundColor: '#1E1B4B',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          overflow: 'hidden',
          borderRight: '5px solid #000000',
        }}
      >
        {/* Option Header */}
        <div
          style={{
            position: 'absolute',
            top: 290,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            zIndex: 60,
          }}
        >
          <div
            style={{
              color: '#FFFFFF',
              fontSize: 48,
              fontWeight: 900,
              fontFamily: 'Impact, sans-serif',
              letterSpacing: '0.04em',
              textShadow: '0 4px 14px rgba(0,0,0,0.8)',
              textAlign: 'center',
              lineHeight: 1.1,
            }}
          >
            UNIBROW
            <br />
            PLUCK
          </div>
          <div
            style={{
              color: '#93C5FD',
              fontSize: 18,
              fontWeight: 800,
              marginTop: 8,
              letterSpacing: '0.06em',
            }}
          >
            SPLIT THE CONTINENT
          </div>
        </div>

        {/* Tweezers Graphic & Marlon Preview */}
        <div
          style={{
            position: 'absolute',
            top: 560,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            zIndex: 30,
          }}
        >
          {/* Tweezers Icon */}
          <div
            style={{
              width: 140,
              height: 140,
              borderRadius: '50%',
              backgroundColor: '#312E81',
              border: '6px solid #6366F1',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 64,
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
              marginBottom: 20,
            }}
          >
            ✂️
          </div>

          <CharacterMarlon
            glowUpPercent={3}
            expression="shocked"
            showStink={false}
            showFlies={false}
            isWaving={false}
            width={480}
            height={700}
          />
        </div>

        {/* Choice Pill Button */}
        <div
          style={{
            position: 'absolute',
            bottom: 420,
            backgroundColor: '#4338CA',
            border: '4px solid #A5B4FC',
            borderRadius: 30,
            padding: '16px 36px',
            color: '#FFFFFF',
            fontSize: 30,
            fontWeight: 900,
            fontFamily: 'Impact, sans-serif',
            boxShadow: '0 8px 24px rgba(67, 56, 202, 0.6)',
            zIndex: 60,
          }}
        >
          TYPE "PLUCK"
        </div>
      </div>

      {/* 3. RIGHT SIDE: DEODORANT SPRAY (#064E3B Emerald Forest) */}
      <div
        style={{
          width: '50%',
          height: '100%',
          backgroundColor: '#064E3B',
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          overflow: 'hidden',
          borderLeft: '5px solid #000000',
        }}
      >
        {/* Option Header */}
        <div
          style={{
            position: 'absolute',
            top: 290,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            zIndex: 60,
          }}
        >
          <div
            style={{
              color: '#FFFFFF',
              fontSize: 48,
              fontWeight: 900,
              fontFamily: 'Impact, sans-serif',
              letterSpacing: '0.04em',
              textShadow: '0 4px 14px rgba(0,0,0,0.8)',
              textAlign: 'center',
              lineHeight: 1.1,
            }}
          >
            DEODORANT
            <br />
            SPRAY
          </div>
          <div
            style={{
              color: '#86EFAC',
              fontSize: 18,
              fontWeight: 800,
              marginTop: 8,
              letterSpacing: '0.06em',
            }}
          >
            FIRST TIME IN HISTORY
          </div>
        </div>

        {/* Aerosol Spray Icon & Marlon Preview */}
        <div
          style={{
            position: 'absolute',
            top: 560,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            zIndex: 30,
          }}
        >
          {/* Deodorant Can Icon */}
          <div
            style={{
              width: 140,
              height: 140,
              borderRadius: '50%',
              backgroundColor: '#065F46',
              border: '6px solid #10B981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 64,
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
              marginBottom: 20,
            }}
          >
            🧴
          </div>

          <CharacterMarlon
            glowUpPercent={3}
            expression="awkward"
            showStink={true}
            showFlies={true}
            isWaving={false}
            width={480}
            height={700}
          />
        </div>

        {/* Choice Pill Button */}
        <div
          style={{
            position: 'absolute',
            bottom: 420,
            backgroundColor: '#047857',
            border: '4px solid #6EE7B7',
            borderRadius: 30,
            padding: '16px 36px',
            color: '#FFFFFF',
            fontSize: 30,
            fontWeight: 900,
            fontFamily: 'Impact, sans-serif',
            boxShadow: '0 8px 24px rgba(4, 120, 87, 0.6)',
            zIndex: 60,
          }}
        >
          TYPE "DEODORANT"
        </div>
      </div>

      {/* 4. BOTTOM FLOATING CALL TO ACTION BAR */}
      <div
        style={{
          position: 'absolute',
          bottom: 110,
          left: 60,
          right: 60,
          height: 105,
          backgroundColor: '#0F172A',
          border: '5px solid #FACC15',
          borderRadius: 55,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: `0 14px 44px rgba(0,0,0,0.9), 0 0 ${glow * 35}px rgba(250,204,21,0.5)`,
          zIndex: 85,
        }}
      >
        <span
          style={{
            color: '#FACC15',
            fontSize: 34,
            fontWeight: 900,
            letterSpacing: '0.04em',
            fontFamily: 'Impact, sans-serif',
            textTransform: 'uppercase',
          }}
        >
          🔥 TOP VOTED WORD WINS DAY 3 🔥
        </span>
      </div>
    </div>
  );
};
