import os
import json
import subprocess
import soundfile as sf
import numpy as np
from kokoro_onnx import Kokoro
from faster_whisper import WhisperModel

onnx_path = r'C:\Users\myoun\Desktop\codex-videogen\remotion\work\kokoro-model\kokoro-v1.0.onnx'
voices_path = r'C:\Users\myoun\Desktop\codex-videogen\remotion\work\kokoro-model\voices-v1.0.bin'
ffmpeg_exe = r'C:\Users\myoun\Desktop\codex-videogen\tools\ffmpeg\bin\ffmpeg.exe'
whisper_model_path = r'C:\Users\myoun\Desktop\codex-videogen\engine\models\whisper-base.en'

out_dir = r'C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup 30 days\Day 4 - Episode 04 (Story Day 27 - The Unibrow Pluck)\audio'
os.makedirs(out_dir, exist_ok=True)
remotion_public_dir = r'C:\Users\myoun\Desktop\codex-videogen\remotion\public\glowupDay27'
os.makedirs(remotion_public_dir, exist_ok=True)

kokoro = Kokoro(onnx_path, voices_path)
voice = 'am_adam'
speed = 1.14
sample_rate = 24000
pause = np.zeros(int(sample_rate * 0.32), dtype=np.float32)

paragraphs = [
    "Day twenty-seven. Ninety-four percent of you voted to pluck the unibrow. The other six percent clearly work as wildlife rehabilitators and wanted to protect the caterpillar sleeping across his forehead.",
    "Marlon leaned into the mirror. He gave the bridge a gentle tug. His unibrow didn't just resist; it growled. This isn't facial hair; it's a load-bearing suspension bridge of pure follicular menace.",
    "He rummaged through the vanity drawer and unearthed a pair of rusted kitchen tweezers last sanitized during the Clinton administration. The tips were misaligned, sticky, and probably qualified as biological weapons. Perfect.",
    "He clamped down on the central fault line and YANKED. His soul briefly detached from his mortal vessel. A single tear of existential agony rolled down his cheek, but the connection was severed! For the first time since puberty, Marlon has two distinct tectonic plates!",
    "Look at that. Two separate eyebrows. He no longer looks like an angry prehistoric bird; now he just looks like a confused modern accountant. Glow-up: ten percent.",
    "And right on cue, Maya texts. 'Hey Marlon! My mom said you look twenty percent less like a cryptid! Can you practice smiling without flashing the gold tooth gap though? Excited for the rehearsal dinner!!' Poetry.",
    "He's clean, he's deodorized, and his eyebrows are officially divorced. But his lower face is still an ecological disaster. Tomorrow: do we SHAVE the neckbeard, or BRUSH the gold plaque teeth? Comment ONE WORD below: SHAVE or BRUSH. Top voted comment decides Day twenty-six."
]

print("Synthesizing narration for Episode 04 (Story Day 27) with Kokoro voice 'am_adam' @ 1.14x...")
audio_pieces = []
for i, p in enumerate(paragraphs):
    print(f"Generating paragraph {i+1}/{len(paragraphs)}...")
    samples, sr = kokoro.create(p, voice=voice, speed=speed, lang='en-us')
    audio_pieces.append(samples)
    if i < len(paragraphs) - 1:
        audio_pieces.append(pause)

full_audio = np.concatenate(audio_pieces)
raw_wav = os.path.join(out_dir, 'raw_narration.wav')
sf.write(raw_wav, full_audio, sample_rate)
duration = len(full_audio) / sample_rate
print(f"Synthesized full narration: {duration:.2f}s ({len(full_audio)} samples)")

# Resample to 16kHz mono for Whisper alignment and standard 44.1kHz stereo playback
wav_16k = os.path.join(out_dir, 'audio_16k.wav')
master_wav = os.path.join(out_dir, 'audio.wav')
remotion_wav = os.path.join(remotion_public_dir, 'audio.wav')

subprocess.run([ffmpeg_exe, '-y', '-i', raw_wav, '-ar', '16000', '-ac', '1', wav_16k], check=True, capture_output=True)
subprocess.run([ffmpeg_exe, '-y', '-i', raw_wav, '-ar', '44100', '-ac', '2', master_wav], check=True, capture_output=True)
subprocess.run([ffmpeg_exe, '-y', '-i', raw_wav, '-ar', '44100', '-ac', '2', remotion_wav], check=True, capture_output=True)

print("Loading Whisper model for word timestamp alignment...")
whisper_model = WhisperModel(whisper_model_path, device='cpu', compute_type='int8')
audio_16k_data, _ = sf.read(wav_16k, dtype='float32')
segments, info = whisper_model.transcribe(audio_16k_data, word_timestamps=True, language='en')

results = {
    "duration": round(info.duration, 4),
    "fps": 30,
    "segments": []
}

seg_idx = 1
for seg in segments:
    words_data = []
    if seg.words:
        for w in seg.words:
            words_data.append({
                "word": w.word.strip(),
                "start": round(w.start, 3),
                "end": round(w.end, 3),
                "startFrame": int(round(w.start * 30)),
                "endFrame": int(round(w.end * 30))
            })
    results["segments"].append({
        "id": seg_idx,
        "start": round(seg.start, 3),
        "end": round(seg.end, 3),
        "startFrame": int(round(seg.start * 30)),
        "endFrame": int(round(seg.end * 30)),
        "text": seg.text.strip(),
        "words": words_data
    })
    seg_idx += 1

# Save timing json in Day 4 folder and in remotion/src/glowup30days
timing_day4 = os.path.join(r'C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup 30 days\Day 4 - Episode 04 (Story Day 27 - The Unibrow Pluck)', 'glowupDay27Timing.json')
timing_remotion = r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\glowup30days\glowupDay27Timing.json'

with open(timing_day4, 'w', encoding='utf-8') as f:
    json.dump(results, f, indent=2)
with open(timing_remotion, 'w', encoding='utf-8') as f:
    json.dump(results, f, indent=2)

print(f"Success! Aligned {len(results['segments'])} segments across {results['duration']}s.")
print(f"Saved: {timing_day4}")
print(f"Saved: {timing_remotion}")
