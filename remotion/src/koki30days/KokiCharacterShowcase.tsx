import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {KokiCharacter, KOKI_VARIANTS, KOKI_VARIANT_IDS, KokiVariantId} from './KokiCharacter';

interface KokiCharacterProfileProps {
  variant?: KokiVariantId;
}

const labelStyle: React.CSSProperties = {
  fontFamily: 'Arial, Helvetica, sans-serif',
  fontWeight: 800,
  letterSpacing: 2.5,
};

export const KokiCharacterProfile: React.FC<KokiCharacterProfileProps> = ({variant = 'sporty'}) => {
  const frame = useCurrentFrame();
  const data = KOKI_VARIANTS[variant];
  const float = Math.sin(frame * 0.035) * 7;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(155deg, #FBF8F2 0%, #F2F5EC 48%, #E4F0EA 100%)',
        color: '#302A39',
        overflow: 'hidden',
        fontFamily: 'Arial, Helvetica, sans-serif',
      }}
    >
      <div style={{position: 'absolute', width: 720, height: 720, borderRadius: 400, background: data.surface, opacity: 0.78, left: 180, top: 430}} />
      <div style={{position: 'absolute', width: 240, height: 240, borderRadius: 200, background: data.accent, opacity: 0.12, right: -58, top: 730}} />
      <div style={{position: 'absolute', left: 92, right: 92, top: 102, textAlign: 'center'}}>
        <div style={{...labelStyle, color: '#73867A', fontSize: 26}}>POTENTIAL AI  /  30 DAY GLOW-UP</div>
        <div style={{...labelStyle, fontSize: 78, letterSpacing: 1, marginTop: 24}}>
          THIS IS <span style={{color: data.top}}>{'KOKI.'}</span>
        </div>
        <div style={{fontSize: 30, color: '#726B75', marginTop: 12}}>A new lead, ready to find his look.</div>
      </div>

      <div style={{position: 'absolute', left: 220, top: 336 + float, width: 640, height: 1252}}>
        <KokiCharacter variant={variant} action="wave" glowUpPercent={0} width={640} height={1252} />
      </div>

      <div style={{
        position: 'absolute',
        left: 104,
        right: 104,
        bottom: 116,
        padding: '30px 36px 32px',
        borderRadius: 30,
        background: 'rgba(255,255,255,0.78)',
        border: '2px solid rgba(255,255,255,0.9)',
        boxShadow: '0 18px 48px rgba(50,42,57,0.08)',
        textAlign: 'center',
      }}>
        <div style={{...labelStyle, color: data.top, fontSize: 27}}>{data.title}</div>
        <div style={{fontSize: 24, color: '#6D6871', marginTop: 10}}>{data.subtitle}</div>
        <div style={{margin: '20px auto 0', width: 300, height: 9, borderRadius: 8, background: '#E8E4DC', overflow: 'hidden'}}>
          <div style={{width: '0%', height: '100%', background: data.accent}} />
        </div>
        <div style={{...labelStyle, color: '#8A858B', fontSize: 16, marginTop: 10}}>DAY 30  ·  GLOW-UP 0%</div>
      </div>
    </AbsoluteFill>
  );
};

const positions = [
  {left: 36, top: 288},
  {left: 385, top: 288},
  {left: 734, top: 288},
  {left: 211, top: 986},
  {left: 560, top: 986},
];

export const KokiCharacterShowcase: React.FC = () => {
  const frame = useCurrentFrame();
  const sparkleY = Math.sin(frame * 0.045) * 8;

  return (
    <AbsoluteFill
      style={{
        background: 'linear-gradient(160deg, #FBF8F2 0%, #F3F2E9 50%, #E7F1EB 100%)',
        color: '#302A39',
        overflow: 'hidden',
        fontFamily: 'Arial, Helvetica, sans-serif',
      }}
    >
      <div style={{position: 'absolute', width: 600, height: 600, borderRadius: 400, background: '#D8E8DE', opacity: 0.44, left: -225, top: 540}} />
      <div style={{position: 'absolute', width: 520, height: 520, borderRadius: 400, background: '#F2D9CA', opacity: 0.36, right: -185, top: 1040}} />
      <div style={{position: 'absolute', left: 42, right: 42, top: 62, textAlign: 'center'}}>
        <div style={{...labelStyle, color: '#718477', fontSize: 23}}>30-DAY LOOKSMAX SERIES  ·  CHARACTER DESIGN</div>
        <div style={{...labelStyle, fontSize: 84, letterSpacing: 1, marginTop: 13}}>
          THIS IS <span style={{color: '#C56C5C'}}>KOKI.</span>
        </div>
        <div style={{fontSize: 27, color: '#716C74', marginTop: 7}}>The Sporty One is Koki's canonical design</div>
      </div>

      {KOKI_VARIANT_IDS.map((variantId, index) => {
        const data = KOKI_VARIANTS[variantId];
        const pos = positions[index];
        const featured = variantId === 'sporty';
        return (
          <div
            key={variantId}
            style={{
              position: 'absolute',
              left: pos.left,
              top: pos.top,
              width: 310,
              height: 650,
              borderRadius: 34,
              background: 'linear-gradient(160deg, rgba(255,255,255,0.94), ' + data.surface + ')',
              border: featured ? '3px solid ' + data.top : '2px solid rgba(255,255,255,0.98)',
              boxShadow: '0 20px 55px rgba(48,42,57,0.09)',
              overflow: 'visible',
            }}
          >
            <div style={{position: 'absolute', top: 22, left: 24, right: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8}}>
              <div style={{...labelStyle, color: data.top, fontSize: 16, letterSpacing: 1.2, whiteSpace: 'nowrap', maxWidth: 225}}>{data.title}</div>
              <div style={{...labelStyle, color: '#8A858B', fontSize: 14, flexShrink: 0}}>{'0' + (index + 1)}</div>
            </div>
            <div style={{position: 'absolute', top: 53, left: 22, right: 22, textAlign: 'center', fontSize: 14, color: '#847E86'}}>{data.subtitle}</div>
            <KokiCharacter
              variant={variantId}
              action={featured ? 'wave' : 'idle'}
              glowUpPercent={0}
              width={270}
              height={528}
              style={{position: 'absolute', left: 20, top: 75}}
            />
            <div style={{position: 'absolute', left: 22, right: 22, bottom: 19, height: 2, background: data.accent, opacity: 0.75}} />
          </div>
        );
      })}

      <div style={{position: 'absolute', left: 50, right: 50, bottom: 40, textAlign: 'center', ...labelStyle, fontSize: 19, color: '#788079', transform: 'translateY(' + sparkleY + 'px)'}}>
        CANON DESIGN LOCKED: SPORTY  ·  THE 30-DAY STORY STARTS HERE
      </div>
    </AbsoluteFill>
  );
};



