#!/usr/bin/env python3
"""
zeshflow-maps V3 — GeoGlobeTales Audio, Music & SFX Engine

Features:
  - Optional local narration (--voice take.mp3)
  - Score-only output with an explicit --duration; no speech provider or account
  - Two procedural documentary scores:
      --mood upbeat : Crisp GeoGlobeTales curiosity marimba/pluck groove + warm sub bass
      --mood tense  : Dark descending bass + muted strings + struck glass motif
  - Declarative SFX timeline via cues.json (pop, slam, laser, whip, storm, rush, thump, click, water)
  - Crash-proof RMS sidechain ducking + -14.5 LUFS broadcast loudnorm -> out/mix.wav

Usage:
  python mix_audio.py --duration 54 --cues cues.json --mood upbeat --out out/demo.wav
  python mix_audio.py --voice take.mp3 --cues cues.json --mood tense --out out/mix.wav
"""
from pathlib import Path
import argparse, json, math, subprocess as sp, tempfile, wave
import numpy as np
from scipy import signal
from scipy.ndimage import gaussian_filter1d


def call(*args):
    sp.run(args, check=True)


def build_mix(vo_wav: Path | None, out_wav: Path, dur: float, mood: str, cues: list, scratch: Path):
    np.random.seed(314)
    fs = 48000
    N = max(1, int(round(fs * dur)))
    t = np.arange(N, dtype=np.float64) / fs
    s, ex, pi = np.sin, np.exp, np.pi
    T = 2.0 * pi

    def noise(lo, hi):
        n = signal.sosfilt(signal.butter(3, [lo, hi], btype="bandpass", fs=fs, output="sos"), np.random.randn(N))
        return n / (np.std(n) + 1e-9)

    def osc(f):
        return T * np.cumsum(f) / fs

    def env(at, a, d):
        u = t - at
        return np.where(u < 0, ex(np.minimum(0, u / a)), ex(-np.maximum(0, u) / d))

    def smooth(x):
        return np.minimum(1.0, np.maximum(0.0, x))

    fx = np.zeros((N, 2), dtype=np.float64)
    music = np.zeros((N, 2), dtype=np.float64)

    def put(x, pan=0.0, dest=fx):
        dest[:, 0] += x * np.sqrt(np.maximum(0.0, 1.0 - pan))
        dest[:, 1] += x * np.sqrt(np.maximum(0.0, 1.0 + pan))

    # --- SFX Primitives ---
    def rush(at, d=0.55, g=0.09, pan=1.0):
        if at > dur + 0.5:
            return
        u = (t - at) / max(0.08, d)
        f = ex(-u * u * 2.0)
        wave = (noise(90, 620) * 0.45 + noise(220, 2100) * 0.25 + noise(2200, 7500) * 0.08) * f + (
            0.52 * noise(32, 130) + 0.40 * s(osc(140 - 62 * np.tanh(u * 2)))
        ) * ex(-u * u * 1.6)
        put(wave * g * 0.8, 0.68 * np.tanh(3 * u) * pan)

    def whip(at, d=0.30, g=0.16, pan=1.0):
        if at > dur + 0.3:
            return
        u = (t - at) / max(0.06, d)
        f = ex(-u * u * 3.2)
        sweep = s(osc(420 * ex(-np.clip(u, -2, 2) * 0.7) + 90))
        wave = (noise(300, 4800) * 0.55 + sweep * 0.45) * f
        put(wave * g, 0.75 * np.tanh(4 * u) * pan)

    def thump(at, g=0.14, f=58.0, d=0.14):
        if at > dur + 0.2:
            return
        k = np.maximum(0.0, t - at)
        put((s(T * (k * f + 3.8 * (1 - ex(-25 * k)))) + 0.32 * s(T * (k * f * 1.45 + 1.2 * (1 - ex(-50 * k))))) * g * env(at, 0.003, d))
        put(noise(50, 1100) * env(at, 0.001, 0.025) * g * 0.38)

    def slam(at, g=0.22, pan=0.0):
        if at > dur + 0.2:
            return
        thump(at, g=g, f=46.0, d=0.24)
        k = np.maximum(0.0, t - at)
        crack = (noise(450, 5200) * 0.65 + s(T * 190 * k) * 0.35) * env(at, 0.001, 0.055)
        put(crack * g * 0.85, pan)

    def pop(at, pitch=660.0, g=0.13, pan=0.0):
        if at > dur + 0.1:
            return
        k = np.maximum(0.0, t - at)
        freq = pitch * (0.72 + 0.58 * ex(-k * 55))
        tone = (s(T * np.cumsum(freq) / fs) + 0.28 * s(2 * T * np.cumsum(freq) / fs)) * env(at, 0.002, 0.048)
        put(tone * g, pan)

    def laser(at, d=0.55, g=0.11, pan=0.0):
        if at > dur + 0.4:
            return
        u = np.maximum(0.0, t - at)
        mask = (t >= at) & (t <= at + d)
        p = np.clip(u / max(0.05, d), 0.0, 1.0)
        freq = 320.0 + 720.0 * p
        tone = np.where(mask, (s(T * np.cumsum(freq) / fs) * 0.5 + noise(900, 3800) * 0.25) * np.sin(pi * p), 0.0)
        put(tone * g, pan)

    def click(at, pitch=1450.0, g=0.075, pan=0.1):
        if at > dur + 0.1:
            return
        u = np.maximum(0.0, t - at)
        o = T * (pitch * u * 0.24 - pitch * 0.004 * ex(-u * 200))
        put((0.84 * s(o) + 0.55 * s(2 * o + 0.16) + 0.25 * noise(850, 5200)) * g * env(at, 0.001, 0.015), pan)

    def water(at, pitch=460.0, g=0.09, pan=0.0):
        if at > dur + 0.1:
            return
        k = np.maximum(t - at, 0.0)
        put(s(T * pitch * (k + k**2 * 10 - 1.2 * k**3)) * env(at, 0.001, 0.021) * g, pan)

    def storm(at, d=4.0, g=0.11):
        if at > dur + 0.5:
            return
        a = smooth((t - at) / 0.35) * smooth((at + d - t) / 0.45)
        swell = 0.65 + 0.35 * s(T * 0.42 * (t - at))
        wave = (noise(55, 340) * 0.62 + noise(380, 1800) * 0.28 + noise(1900, 5200) * 0.10) * a * swell
        put(wave * g, 0.25 * s(T * 0.28 * t))

    sfx_map = {
        "rush": lambda c: rush(c["at"], c.get("dur", 0.55), c.get("gain", 0.09), c.get("pan", 1.0)),
        "whip": lambda c: whip(c["at"], c.get("dur", 0.30), c.get("gain", 0.16), c.get("pan", 1.0)),
        "thump": lambda c: thump(c["at"], c.get("gain", 0.14), c.get("freq", 58.0), c.get("dur", 0.14)),
        "slam": lambda c: slam(c["at"], c.get("gain", 0.22), c.get("pan", 0.0)),
        "pop": lambda c: pop(c["at"], c.get("pitch", 660.0), c.get("gain", 0.13), c.get("pan", 0.0)),
        "laser": lambda c: laser(c["at"], c.get("dur", 0.55), c.get("gain", 0.11), c.get("pan", 0.0)),
        "click": lambda c: click(c["at"], c.get("pitch", 1450.0), c.get("gain", 0.075), c.get("pan", 0.1)),
        "water": lambda c: water(c["at"], c.get("pitch", 460.0), c.get("gain", 0.09), c.get("pan", 0.0)),
        "storm": lambda c: storm(c["at"], c.get("dur", 4.0), c.get("gain", 0.11)),
    }

    for c in cues:
        fn = sfx_map.get(c.get("type", ""))
        if fn:
            fn(c)

    # --- Procedural Documentary Score ---
    if mood == "upbeat":
        # GeoGlobeTales curiosity marimba + warm plucked bass + crisp shaker groove (114 BPM)
        beat = 60.0 / 114.0  # ~0.5263s
        bar = beat * 4.0
        # D minor / F major curiosity progression: Dm9 -> Bbmaj7 -> Fadd9 -> Csus4
        prog = [
            (38, [57, 62, 65, 69, 72]),
            (34, [58, 62, 65, 69, 74]),
            (41, [57, 60, 65, 69, 72]),
            (36, [55, 60, 64, 67, 72]),
        ]
        n_bars = int(math.ceil(dur / bar))
        shaker_n = noise(4200, 10500)
        for b in range(n_bars):
            bt = b * bar
            root, chord = prog[b % len(prog)]
            end = min(dur, bt + bar)
            # Soft airy pad underneath
            pad_env = smooth((t - bt + 0.08) / 0.25) * smooth((end + 0.12 - t) / 0.35)
            for idx, midi in enumerate(chord[:3]):
                f = 440.0 * 2 ** ((midi - 69) / 12.0)
                put((s(T * f * t) + 0.15 * s(2 * T * f * t)) * 0.011 * pad_env, (-0.4 + 0.4 * idx), music)
            # Syncopated marimba curiosity pattern (8th notes)
            pattern = [0, 2, 3, 1, 4, 2, 3, 1]
            for step in range(8):
                nt = bt + step * (beat * 0.5)
                if nt >= dur:
                    break
                midi = chord[pattern[step] % len(chord)]
                f = 440.0 * 2 ** ((midi - 69) / 12.0)
                u = np.maximum(0.0, t - nt)
                m_env = smooth(u / 0.004) * ex(-u * 11.5)
                accent = 1.0 if step in (0, 3, 6) else 0.62
                tone = (s(T * f * u) + 0.24 * s(T * 2.0 * f * u) * ex(-u * 22) + 0.08 * s(T * 3.98 * f * u) * ex(-u * 35))
                put(tone * 0.026 * accent * m_env, 0.42 * math.sin(step * 1.1 + b), music)
            # Warm pulsing bass on beats 1, 2.5, 3
            for sub_off, gain_b in [(0.0, 0.042), (1.5 * beat, 0.028), (2.0 * beat, 0.036)]:
                st = bt + sub_off
                if st >= dur:
                    break
                f0 = 440.0 * 2 ** ((root - 69) / 12.0)
                u = np.maximum(0.0, t - st)
                b_env = smooth(u / 0.008) * ex(-u * 4.8)
                put((s(T * f0 * u) + 0.30 * s(2 * T * f0 * u)) * gain_b * b_env, 0.0, music)
            # Crisp subtle documentary shaker ticks on off-beats
            for step in range(8):
                st = bt + step * (beat * 0.5)
                if st >= dur:
                    break
                u = np.maximum(0.0, t - st)
                sh_env = smooth(u / 0.002) * ex(-u * 55)
                amp = 0.011 if step % 2 == 1 else 0.005
                put(shaker_n * sh_env * amp, 0.25 if step % 2 else -0.25, music)
    else:
        # Dark tense descending bass + muted strings + struck glass motif
        chords = [
            (0.0, 1.73, [38, 45, 53, 57, 64]),
            (1.73, 3.23, [34, 41, 50, 57, 60]),
            (3.23, 4.62, [36, 43, 51, 55, 62]),
            (4.622, 6.62, [33, 45, 52, 58, 61]),
            (6.62, 7.96, [34, 41, 53, 57, 62]),
            (7.96, 10.0, [38, 45, 53, 57, 64]),
        ]
        glass_hits = [(0.024, 880), (1.743, 1174.66), (4.65, 659), (6.625, 880), (8.04, 1174.66), (9.49, 587.33)]
        for cyc in range(max(1, math.ceil(dur / 10.0))):
            off = cyc * 10.0
            for at0, end0, notes in chords:
                at = off + at0
                end = min(dur, off + end0)
                if at >= dur:
                    break
                a = smooth((t - at + 0.14) / 0.32) * smooth((end + 0.18 - t) / 0.44)
                for i, midi in enumerate(notes):
                    f = 440.0 * 2 ** ((midi - 69) / 12.0)
                    for side in (-1, 1):
                        phase = osc(f * (1 + side * 0.0029 + 0.001 * s(18 * t + i)))
                        put(
                            (s(phase) + 0.27 * s(2 * phase) + 0.1 * s(3 * phase))
                            * (0.025 if i == 0 else 0.009)
                            * a
                            * (0.74 + 0.26 * s(T * 1.88 * t + i)),
                            side * 0.55,
                            music,
                        )
            for hit_t, f in glass_hits:
                a = off + hit_t
                if a >= dur:
                    break
                u = np.maximum(0.0, t - a)
                for d in (0, 0.14, 0.28):
                    v = np.maximum(u - d, 0.0)
                    put((s(T * f * v) + 0.46 * s(T * f * 2.007 * v)) * 0.024 * smooth(v / 0.006) * ex(-v * 6.15) * ex(-d * 6), 0.6 * s(d * 17), music)

    # --- Voice Processing & Crash-Proof Sidechain Ducking ---
    vo = np.zeros(N, dtype=np.float64)
    if vo_wav is not None:
        with wave.open(str(vo_wav), "rb") as wav_file:
            if wav_file.getnchannels() != 1 or wav_file.getframerate() != fs or wav_file.getsampwidth() != 2:
                raise ValueError("Expected normalized 48 kHz mono PCM narration.")
            raw_vo = np.frombuffer(wav_file.readframes(N), dtype="<i2").astype(np.float64) / 32768.0
        vo[:len(raw_vo)] = raw_vo

    vo = signal.sosfilt(signal.butter(2, 82, "high", fs=fs, output="sos"), vo)
    vo += signal.sosfilt(signal.butter(2, [1600, 4700], "band", fs=fs, output="sos"), vo) * 0.15
    vo = np.tanh(vo * 1.14)

    win = min(480, N)
    chunks = max(1, N // win)
    env_pts = gaussian_filter1d(np.abs(vo[: chunks * win].reshape(chunks, win)).mean(axis=1), 6)
    duck = np.interp(t, t[: chunks * win : win], env_pts)

    music_bed = music * (0.95 - 0.48 * smooth(duck / 0.068))[:, None]
    fx_bed = fx * (1.10 - 0.25 * smooth(duck / 0.11))[:, None]
    mix = vo[:, None] + music_bed + fx_bed
    master = np.tanh(mix) * smooth(t / 0.02)[:, None] * smooth((dur - t) / 0.25)[:, None]

    tmp_stereo = scratch / "stereo.wav"
    with wave.open(str(tmp_stereo), "wb") as out:
        out.setparams((2, 2, fs, 0, "NONE", "not compressed"))
        out.writeframes(np.clip(master * 32768.0, -32768, 32767).astype("<i2").tobytes())
    call("ffmpeg", "-v", "error", "-n", "-protocol_whitelist", "file,pipe", "-i", str(tmp_stereo),
         "-af", "loudnorm=I=-14.5:TP=-1.6:LRA=8", "-ar", "48000", str(out_wav))


def main():
    ap = argparse.ArgumentParser(description="Build narration + GeoGlobeTales documentary music & SFX mix.")
    ap.add_argument("--voice", type=Path, help="Existing narration audio (MP3/WAV)")
    ap.add_argument("--cues", type=Path, help="Optional JSON file listing SFX cues")
    ap.add_argument("--mood", choices=["upbeat", "tense"], default="upbeat", help="Background score mood")
    ap.add_argument("--duration", type=float, help="Optional fixed duration in seconds (default: voice + 0.55s)")
    ap.add_argument("--out", type=Path, default=Path("out/mix.wav"), help="Final mastered stereo WAV output")
    a = ap.parse_args()

    voice_path = a.voice.resolve() if a.voice else None
    if not voice_path and a.duration is None:
        ap.error("Provide an existing --voice file, or --duration for a score-only mix.")
    if voice_path and not voice_path.is_file():
        ap.error("--voice must be an existing local audio file.")
    out = a.out.resolve()
    if out.suffix.lower() != ".wav" or out.exists():
        ap.error("Choose a new WAV output path.")
    if a.cues and not a.cues.is_file():
        ap.error("--cues must be an existing local JSON file.")
    raw_dur = 0.0
    if voice_path:
        raw_dur = float(sp.check_output(["ffprobe", "-v", "error", "-protocol_whitelist", "file,pipe",
                                        "-show_entries", "format=duration", "-of", "csv=p=0", str(voice_path)]))
        if not math.isfinite(raw_dur) or raw_dur <= 0:
            ap.error("Could not measure the local narration.")
    target_dur = a.duration if a.duration is not None else round(raw_dur + 0.55, 2)
    if not math.isfinite(target_dur) or not 0.25 <= target_dur <= 120:
        ap.error("--duration must be between 0.25 and 120 seconds.")
    if raw_dur > target_dur + 0.01:
        ap.error("Narration is longer than the requested mix. Use a matching duration to preserve word timing.")
    cues = json.loads(a.cues.read_text(encoding="utf-8")) if a.cues else []
    if not isinstance(cues, list):
        ap.error("--cues must contain a JSON array.")
    out.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(prefix="zeshflow-audio-") as directory:
        scratch = Path(directory)
        vo_wav = None
        if voice_path:
            vo_wav = scratch / "voice.wav"
            call("ffmpeg", "-v", "error", "-n", "-protocol_whitelist", "file,pipe", "-i", str(voice_path),
                 "-vn", "-af", f"apad,atrim=duration={target_dur:.6f}", "-ar", "48000", "-ac", "1",
                 "-c:a", "pcm_s16le", str(vo_wav))
        build_mix(vo_wav, out, target_dur, a.mood, cues, scratch)
    print(f"Mastered {out} ({target_dur:.2f}s, mood={a.mood}, cues={len(cues)})")


if __name__ == "__main__":
    main()
