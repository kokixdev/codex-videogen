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

day5_dir = r'C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup 30 days\Day 5 - Episode 05 (Story Day 26 - The Dental Plaque Scrub)'
out_dir = os.path.join(day5_dir, 'audio')
os.makedirs(out_dir, exist_ok=True)
remotion_public_dir = r'C:\Users\myoun\Desktop\codex-videogen\remotion\public\glowupDay26'
os.makedirs(remotion_public_dir, exist_ok=True)

kokoro = Kokoro(onnx_path, voices_path)
voice = 'am_adam'
speed = 1.14
sample_rate = 24000
pause = np.zeros(int(sample_rate * 0.32), dtype=np.float32)

paragraphs = [
    "Day twenty-six. Ninety-two percent of you voted to brush the teeth. The other eight percent wanted to shave the neckbeard, but Maya's text about Marlon's gold tooth gap triggered a collective dental panic across the internet.",
    "Marlon leaned into the mirror and pulled back his lower lip. It was an archaeological excavation. Four solid years of fossilized yellow tartar had formed a calcified defensive fortress across his enamel. When he breathed out, the bathroom mirror actually tried to crack itself.",
    "From the countertop tumbler, he retrieved a manual toothbrush whose bristles were splayed out at ninety-degree angles like a crushed highway sweeper. Beside it lay an ancient tube of 2017 tartar control paste, petrified into solid chalk. Marlon squeezed the tube with both hands like he was choking a python until a single, rubbery blue pellet popped onto the brush with a squeak.",
    "He jammed the bristles into his mouth and initiated the scrub. Total sonic violence! His cheeks vibrated, foam erupted into a frothy blue volcano across his mustache, and chunks of prehistoric plaque literally detonated off his teeth like tectonic shrapnel! CRITICAL SCRUB!",
    "He spat a majestic tidal wave of neon blue foam into the sink, rinsed, and looked up into the mirror.",
    "Look at that. Pearly white enamel. And in the center of the gap, the legendary gold tooth was polished to a blinding mirror shine. He flashed a gentleman's grin, and an actual specular sparkle pinged off his canine! Glow-up: fourteen percent.",
    "Then, right on schedule, the phone buzzed. Maya texts: 'Wait... did you just brush your teeth?! The glare off your gold tooth just blinded my GPS! Now what are we doing about the bird's nest on your neck? Rehearsal starts in twenty-six days!!'",
    "The breath is fresh, the brows are divorced, but the rest of the man is still a wilderness. Tomorrow: do we SHAVE the scraggly neckbeard, or TAME the greasy receding antenna hair? Comment ONE WORD below: SHAVE or HAIR. Top voted comment decides Day twenty-five."
]

print("Synthesizing narration for Episode 05 (Story Day 26) with Kokoro voice 'am_adam' @ 1.14x...")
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

# Save timing json in Day 5 folder and in remotion/src/glowup30days
timing_day5 = os.path.join(day5_dir, 'glowupDay26Timing.json')
timing_remotion = r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\glowup30days\glowupDay26Timing.json'

with open(timing_day5, 'w', encoding='utf-8') as f:
    json.dump(results, f, indent=2)
with open(timing_remotion, 'w', encoding='utf-8') as f:
    json.dump(results, f, indent=2)

print("\n=======================================================")
print(f"SUCCESS! Day 5 audio generated ({info.duration:.2f}s) and aligned.")
print(f"Master audio: {master_wav}")
print(f"Remotion audio: {remotion_wav}")
print(f"Timing JSON 1: {timing_day5}")
print(f"Timing JSON 2: {timing_remotion}")
print("=======================================================\n")
