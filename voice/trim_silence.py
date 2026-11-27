from __future__ import annotations

import argparse
from pathlib import Path

import numpy as np
import soundfile as sf


def main() -> None:
    parser = argparse.ArgumentParser(description="Shorten only near-silent pauses longer than the configured limit.")
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--window-ms", type=float, default=30.0)
    parser.add_argument("--max-silence-ms", type=float, default=240.0)
    parser.add_argument("--threshold-dbfs", type=float, default=-55.0)
    args = parser.parse_args()

    audio, sample_rate = sf.read(args.source, dtype="float32", always_2d=True)
    window = max(1, round(sample_rate * args.window_ms / 1000))
    keep = np.ones(len(audio), dtype=bool)
    silent = []

    for start in range(0, len(audio), window):
        end = min(len(audio), start + window)
        samples = audio[start:end]
        rms = float(np.sqrt(np.mean(np.square(samples), dtype=np.float64)))
        dbfs = 20 * np.log10(max(rms, 1e-12))
        silent.append((start, end, dbfs <= args.threshold_dbfs))

    runs = []
    index = 0
    while index < len(silent):
        if not silent[index][2]:
            index += 1
            continue
        first = index
        while index < len(silent) and silent[index][2]:
            index += 1
        run_start = silent[first][0]
        run_end = silent[index - 1][1]
        if (run_end - run_start) / sample_rate * 1000 > args.max_silence_ms:
            keep_ms = args.max_silence_ms / 2
            left = run_start + round(sample_rate * keep_ms / 1000)
            right = run_end - round(sample_rate * keep_ms / 1000)
            keep[left:right] = False
            runs.append((run_start, run_end))

    args.output.parent.mkdir(parents=True, exist_ok=True)
    sf.write(args.output, audio[keep], sample_rate)
    print(f"Shortened {len(runs)} near-silent pause(s); checked {args.window_ms:g} ms windows at {args.threshold_dbfs:g} dBFS.")


if __name__ == "__main__":
    main()
