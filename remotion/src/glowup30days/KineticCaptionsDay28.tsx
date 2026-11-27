import React from 'react';
import { useCurrentFrame } from 'remotion';
import timingData from './glowupDay28Timing.json';

interface Word {
  word: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
}

export const KineticCaptionsDay28: React.FC = () => {
  const frame = useCurrentFrame();

  const words = timingData.words as Word[];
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
        const isHighlight =
          w.word.toLowerCase().includes('deodorant') ||
          w.word.toLowerCase().includes('ninety-eight') ||
          w.word.toLowerCase().includes('fumes') ||
          w.word.toLowerCase().includes('shutdown') ||
          w.word.toLowerCase().includes('excavation') ||
          w.word.toLowerCase().includes('hypothermia') ||
          w.word.toLowerCase().includes('seven') ||
          w.word.toLowerCase().includes('maya') ||
          w.word.toLowerCase().includes('pluck') ||
          w.word.toLowerCase().includes('trim');

        const wordColor = isCurrent
          ? isHighlight
            ? '#FACC15'
            : '#38BDF8'
          : '#FFFFFF';

        return (
          <span
            key={idx}
            style={{
              fontFamily: 'Impact, Arial Black, sans-serif',
              fontSize: 54,
              fontWeight: 900,
              textTransform: 'uppercase',
              color: wordColor,
              WebkitTextStroke: '10px #000000',
              paintOrder: 'stroke fill',
              letterSpacing: 2,
              transform: isCurrent ? 'scale(1.12)' : 'scale(1.0)',
              transition: 'transform 0.06s ease-out',
              textShadow: '0 8px 24px rgba(0,0,0,0.9)',
            }}
          >
            {w.word.toUpperCase()}
          </span>
        );
      })}
    </div>
  );
};
