// Historical ranking projects have word timings in seconds, frames, or both.
type SourceWord = {
  word?: string;
  text?: string;
  start?: number;
  end?: number;
  startFrame?: number;
  endFrame?: number;
};

type Caption = {
  text?: string;
  startFrame: number;
  endFrame: number;
  words?: readonly SourceWord[];
};

export const rankingCaptionWords = (caption: Caption, fps: number) => {
  if (caption.words?.length) {
    return caption.words.map((entry) => {
      const startFrame = entry.startFrame ?? (entry.start === undefined ? caption.startFrame : Math.round(entry.start * fps));
      return {
        word: entry.word ?? entry.text ?? '',
        startFrame,
        endFrame: Math.max(startFrame + 1, entry.endFrame ?? (entry.end === undefined ? caption.endFrame : Math.round(entry.end * fps))),
      };
    });
  }
  return (caption.text ?? '').trim().split(/\s+/).filter(Boolean).map((word) => ({
    word,
    startFrame: caption.startFrame,
    endFrame: caption.endFrame,
  }));
};
