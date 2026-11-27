from __future__ import annotations

import argparse
import json
from pathlib import Path

from faster_whisper import WhisperModel


def main() -> None:
    parser = argparse.ArgumentParser(description="Create word timestamps for a final narration file.")
    parser.add_argument("audio", type=Path)
    parser.add_argument("--output", type=Path, required=True)
    parser.add_argument("--model", default="small")
    parser.add_argument("--device", default="cpu")
    parser.add_argument("--compute-type", default="int8")
    args = parser.parse_args()

    model = WhisperModel(args.model, device=args.device, compute_type=args.compute_type)
    segments, info = model.transcribe(str(args.audio), word_timestamps=True, vad_filter=False)
    words = []
    text = []
    for segment in segments:
        text.append(segment.text.strip())
        for word in segment.words or []:
            words.append({"word": word.word.strip(), "start": round(word.start, 3), "end": round(word.end, 3)})

    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_text(json.dumps({"language": info.language, "text": " ".join(text), "words": words}, indent=2), encoding="utf-8")
    print(f"Saved {len(words)} word timestamps to {args.output}")


if __name__ == "__main__":
    main()
