"""Extract a recurring sound cue from an already decoded stereo PCM reference."""
import argparse
import json
from pathlib import Path
import re

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, correlate, istft, sosfiltfilt, stft

PREROLL_SECONDS = .012
CLIP_SECONDS = .245


def estimate_cue(track, high, rate, onsets):
    length = round(CLIP_SECONDS * rate)
    preroll = round(PREROLL_SECONDS * rate)
    width = round(.028 * rate)
    radius = round(.021 * rate)
    centers = [round(t * rate) for t in onsets]
    reference = centers[(len(centers) - 1) // 2]
    template = high[reference - preroll:reference + width]
    if not np.any(template):
        raise ValueError("The reference onset has no signal.")
    starts = []
    for center in centers:
        left = center - preroll - radius
        right = center + width + radius
        if left < 0 or right >= len(track) or center + length + radius >= len(track):
            raise ValueError("The onset needs a complete search window and cue tail.")
        match = int(np.argmax(correlate(high[left:right], template, mode="valid")))
        starts.append(left + match)

    takes = np.stack([track[start:start + length] for start in starts])
    _, _, spectra = stft(takes, rate, nperseg=512, noverlap=384, axis=1)
    center = np.median(spectra.real, axis=0) + 1j * np.median(spectra.imag, axis=0)
    dispersion = np.median(np.abs(spectra - center), axis=0)
    magnitude = np.abs(center)**2
    mask = magnitude / (magnitude + 2.4 * dispersion**2 + 1e-10)
    _, cue = istft(center * mask, rate, nperseg=512, noverlap=384, freq_axis=0, time_axis=2)
    cue = cue.T[:length].copy()
    fade_in = round(.005 * rate)
    fade_out = round(.065 * rate)
    cue[:fade_in] *= np.linspace(0, 1, fade_in)[:, None]
    cue[-fade_out:] *= np.linspace(1, 0, fade_out)[:, None]
    peak = max(float(np.abs(cue).max()), .01)
    return cue * (.86 / peak), [start + preroll for start in starts]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("reference", type=Path)
    parser.add_argument("onset_json", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    rate, samples = wavfile.read(args.reference)
    if rate != 44100 or samples.ndim != 2 or samples.shape[1] != 2 or samples.dtype != np.int16:
        parser.error("Reference must be 44.1 kHz stereo 16-bit PCM WAV.")
    track = samples.astype(float) / 32768
    high = sosfiltfilt(butter(4, 1600, "highpass", fs=rate, output="sos"), track.mean(axis=1))
    groups = json.loads(args.onset_json.read_text(encoding="utf-8-sig"))
    if not isinstance(groups, dict) or not groups:
        parser.error("Supply a JSON object of cue names and onset lists.")
    args.output.mkdir(parents=True, exist_ok=True)
    result = {"sampleRate": rate, "fps": 30, "cuePrerollSamples": round(PREROLL_SECONDS * rate), "cues": {}}
    for name, onsets in groups.items():
        if not re.fullmatch(r"[a-z0-9-]+", name) or not isinstance(onsets, list) or len(onsets) < 5:
            parser.error("Cue names use lowercase letters, numbers and hyphens. Each cue needs at least five takes.")
        if any(not isinstance(t, (int, float)) or not np.isfinite(t) or t <= .04 for t in onsets):
            parser.error("Onsets must be finite positive seconds with enough lead-in.")
        cue, samples_at = estimate_cue(track, high, rate, onsets)
        wavfile.write(args.output / (name + ".wav"), rate, np.rint(cue * 32767).astype("<i2"))
        result["cues"][name] = [
            {"sourceSample": at, "sourceSeconds": round(at / rate, 6), "frame": round(at * 30 / rate)}
            for at in samples_at
        ]
    (args.output / "extracted-cues.json").write_text(json.dumps(result, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()

