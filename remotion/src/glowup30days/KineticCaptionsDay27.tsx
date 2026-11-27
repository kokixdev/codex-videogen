import React from 'react';
import { useCurrentFrame } from 'remotion';
import timingData from './glowupDay27Timing.json';

interface Word {
  word: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
}

export const KineticCaptionsDay27: React.FC = () => {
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
        gap: 16,
        zIndex: 55,
        pointerEvents: 'none',
      }}
    >
      {pageWords.map((w, idx) => {
        const isCurrent = frame >= w.startFrame && frame <= w.endFrame + 3;
        const lower = w.word.toLowerCase();
        const isHighlight =
          lower.includes('unibrow') ||
          lower.includes('pluck') ||
          lower.includes('ninety-four') ||
          lower.includes('caterpillar') ||
          lower.includes('growled') ||
          lower.includes('menace') ||
          lower.includes('tweezers') ||
          lower.includes('clinton') ||
          lower.includes('biological') ||
          lower.includes('yanked') ||
          lower.includes('severed') ||
          lower.includes('tectonic') ||
          lower.includes('separate') ||
          lower.includes('accountant') ||
          lower.includes('ten') ||
          lower.includes('maya') ||
          lower.includes('cryptid') ||
          lower.includes('shave') ||
          lower.includes('brush');

        let textColor = '#FFFFFF';
        if (isHighlight) {
          textColor = '#FACC15'; // Vibrant comedy gold
        }
        if (lower.includes('severed') || lower.includes('yanked') || lower.includes('cryptid')) {
          textColor = '#EF4444'; // Savage red
        }
        if (lower.includes('ten') || lower.includes('separate')) {
          textColor = '#10B981'; // Glow-up green
        }

        return (
          <span
            key={`${w.word}-${w.startFrame}-${idx}`}
            style={{
              fontSize: isCurrent ? 58 : 50,
              fontWeight: 900,
              fontFamily: 'Impact, Arial Black, sans-serif',
              textTransform: 'uppercase',
              color: textColor,
              textShadow: '0 4px 12px rgba(0,0,0,0.9), 0 0 16px rgba(0,0,0,0.7)',
              letterSpacing: 1.5,
              transform: isCurrent ? 'scale(1.12)' : 'scale(1.0)',
              transition: 'transform 0.08s ease-out',
              display: 'inline-block',
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};
