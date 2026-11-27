import os
import sys
import json
import subprocess
import soundfile as sf
from faster_whisper import WhisperModel

MODELS_DIR = r"C:\Users\myoun\Desktop\codex-videogen\engine\models"
AUDIO_DIR = r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\potential ai story\audio"
WORDS_JSON = r"C:\Users\myoun\Desktop\codex-videogen\remotion\src\potentialAIStoryWords.json"

wav_orig = os.path.join(AUDIO_DIR, "narration.wav")
wav_16k = os.path.join(AUDIO_DIR, "narration_16k.wav")

print("1. Resampling narration to 16000Hz mono via ffmpeg...", flush=True)
subprocess.run(["ffmpeg", "-y", "-i", wav_orig, "-ar", "16000", "-ac", "1", wav_16k], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

print("2. Reading 16kHz audio with soundfile to avoid av.open conflict...", flush=True)
audio_data, sr = sf.read(wav_16k, dtype="float32")
duration = len(audio_data) / sr

print(f"Read {len(audio_data)} samples @ {sr}Hz ({duration:.2f}s). Transcribing with Faster-Whisper...", flush=True)
whisper_dir = os.path.join(MODELS_DIR, "whisper-base.en")
whisper = WhisperModel(whisper_dir, device="cpu", compute_type="int8")

segments, _ = whisper.transcribe(audio_data, language="en", word_timestamps=True, beam_size=1)

words_list = []
for seg in segments:
    for w in seg.words:
        clean = w.word.strip()
        words_list.append({
            "word": clean,
            "start": round(w.start, 2),
            "end": round(w.end, 2)
        })

print(f"Captured {len(words_list)} words over {duration:.2f}s duration.", flush=True)

with open(WORDS_JSON, "w", encoding="utf-8") as f:
    json.dump({"words": words_list, "duration": round(duration, 2)}, f, indent=2)

print(f"Updated {WORDS_JSON} successfully!", flush=True)
print("First words:", words_list[:5])
print("Last words:", words_list[-5:])
