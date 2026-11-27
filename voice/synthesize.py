from __future__ import annotations

import argparse
from pathlib import Path

import numpy as np
import soundfile as sf
from kokoro import KPipeline


def main() -> None:
    parser = argparse.ArgumentParser(description="Synthesize an approved script with local Kokoro.")
    parser.add_argument("--text-file", required=True, type=Path)
    parser.add_argument("--output", required=True, type=Path)
    parser.add_argument("--voice", default="am_michael")
    parser.add_argument("--speed", default=1.1, type=float)
    args = parser.parse_args()

    text = args.text_file.read_text(encoding="utf-8").strip()
    if not text:
        raise SystemExit("The approved script file is empty.")

    pipeline = KPipeline(lang_code="a")
    chunks = [np.asarray(audio, dtype=np.float32) for _, _, audio in pipeline(text, voice=args.voice, speed=args.speed)]
    if not chunks:
        raise SystemExit("Kokoro returned no audio.")

    audio = np.concatenate(chunks)
    args.output.parent.mkdir(parents=True, exist_ok=True)
    sf.write(args.output, audio, 24000)
    print(f"Saved {args.output} using {args.voice} at {args.speed}x")


if __name__ == "__main__":
    main()
