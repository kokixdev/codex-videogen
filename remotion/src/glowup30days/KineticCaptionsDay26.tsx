import React from 'react';
import { useCurrentFrame } from 'remotion';
import timingData from './glowupDay26Timing.json';

interface Word {
  word: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
}

export const KineticCaptionsDay26: React.FC = () => {
  const frame = useCurrentFrame();

  // Extract all words from segments
  const words: Word[] = [];
  timingData.segments.forEach((seg: any) => {
    if (seg.words && Array.isArray(seg.words)) {
      words.push(...seg.words);
    }
  });

  const activeWordIdx = words.findIndex(
    (w) => frame >= w.startFrame && frame <= w.endFrame + 3
  );

  if (activeWordIdx === -1) {
    return null;
  }

  // 2-word punchy kinetic chunks
  const pageSize = 2;
  const pageIndex = Math.floor(activeWordIdx / pageSize);
  const pageWords = words.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize);

  const lastWordInPage = pageWords[pageWords.length - 1];
  if (lastWordInPage && frame > lastWordInPage.endFrame + 10) {
    return null;
  }

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 270,
        left: 40,
        right: 40,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 32,
        zIndex: 55,
        pointerEvents: 'none',
      }}
    >
      {pageWords.map((w, idx) => {
        const isCurrent = frame >= w.startFrame && frame <= w.endFrame + 3;
        const lower = w.word.toLowerCase();
        const isYellow =
          lower.includes('92') ||
          lower.includes('tooth') ||
          lower.includes('gold') ||
          lower.includes('teeth') ||
          lower.includes('tartar') ||
          lower.includes('plaque') ||
          lower.includes('fossilized') ||
          lower.includes('pellet');

        const isCyan =
          lower.includes('brush') ||
          lower.includes('scrub') ||
          lower.includes('foam') ||
          lower.includes('enamel') ||
          lower.includes('pearly') ||
          lower.includes('clean');

        const isRed =
          lower.includes('violence') ||
          lower.includes('python') ||
          lower.includes('choking') ||
          lower.includes('detonated') ||
          lower.includes('panic') ||
          lower.includes('crack') ||
          lower.includes('shrapnel') ||
          lower.includes('shave');

        const isGreen =
          lower.includes('14') ||
          lower.includes('shine') ||
          lower.includes('sparkle') ||
          lower.includes('glow') ||
          lower.includes('gps');

        let textColor = '#FFFFFF';
        if (isYellow) textColor = '#FACC15';
        if (isCyan) textColor = '#38BDF8';
        if (isRed) textColor = '#EF4444';
        if (isGreen) textColor = '#34D399';

        return (
          <span
            key={`${w.word}-${w.startFrame}-${idx}`}
            style={{
              fontSize: isCurrent ? 58 : 50,
              fontWeight: 900,
              fontFamily: 'Impact, Arial Black, sans-serif',
              textTransform: 'uppercase',
              color: textColor,
              textShadow: isCurrent
                ? '0 0 24px rgba(0,0,0,0.9), 0 6px 12px rgba(0,0,0,0.9), 0 0 16px rgba(56, 189, 248, 0.6)'
                : '0 0 16px rgba(0,0,0,0.9), 0 4px 8px rgba(0,0,0,0.85)',
              transform: isCurrent ? 'scale(1.12)' : 'scale(1.0)',
              transition: 'transform 0.08s ease-out',
              letterSpacing: '1.5px',
              WebkitTextStroke: '2.5px #020617',
              filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.8))',
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};
