import React from 'react';
import { useCurrentFrame } from 'remotion';
import timingData from './glowupDay30Timing.json';

interface Word {
  word: string;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
}

interface Segment {
  id: number;
  start: number;
  end: number;
  startFrame: number;
  endFrame: number;
  text: string;
  words: Word[];
}

export const KineticCaptions: React.FC = () => {
  const frame = useCurrentFrame();

  // Find active segment
  const activeSegment = (timingData.segments as Segment[]).find(
    (seg) => frame >= seg.startFrame && frame <= seg.endFrame + 4
  );

  if (!activeSegment || !activeSegment.words || activeSegment.words.length === 0) {
    return null;
  }

  const words = activeSegment.words;
  const activeWordIdx = words.findIndex(
    (w) => frame >= w.startFrame && frame <= w.endFrame
  );

  // Group into punchy 2-word chunks (matching original TikTok/Reels 1:1 cadence)
  const pageSize = 2;
  const currentWordIndex = activeWordIdx !== -1 ? activeWordIdx : 0;
  const pageIndex = Math.floor(currentWordIndex / pageSize);
  const pageWords = words.slice(pageIndex * pageSize, (pageIndex + 1) * pageSize);

  // Hide if current frame is past the last word of this page by more than 8 frames
  const lastWordInPage = pageWords[pageWords.length - 1];
  if (lastWordInPage && frame > lastWordInPage.endFrame + 8) {
    return null;
  }

  // Positioning: safe zone around bottom: 270 (y = 1650), matching insp_001 to insp_027
  return (
    <div
      style={{
        position: 'absolute',
        bottom: 270,
        left: 30,
        right: 30,
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 16,
        zIndex: 100,
        pointerEvents: 'none',
      }}
    >
      {pageWords.map((w, idx) => {
        const isCurrent = frame >= w.startFrame && frame <= w.endFrame;
        const cleanWord = w.word.trim();

        return (
          <span
            key={idx}
            style={{
              fontFamily: "'Montserrat', 'Arial Black', Impact, sans-serif",
              fontSize: 66,
              fontWeight: 900,
              textTransform: 'uppercase',
              letterSpacing: '1.5px',
              margin: '0 10px',
              color: isCurrent ? '#FACC15' : '#FFFFFF',
              transform: isCurrent ? 'scale(1.12)' : 'scale(1)',
              transition: 'transform 0.05s ease-out',
              textShadow: `
                -4.5px -4.5px 0 #000,
                 4.5px -4.5px 0 #000,
                -4.5px  4.5px 0 #000,
                 4.5px  4.5px 0 #000,
                 0px  6px 14px rgba(0,0,0,0.95)
              `,
              display: 'inline-block',
            }}
          >
            {cleanWord}
          </span>
        );
      })}
    </div>
  );
};
