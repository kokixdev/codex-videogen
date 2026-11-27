import os
import sys
import json
import soundfile as sf
import numpy as np
from kokoro_onnx import Kokoro
from faster_whisper import WhisperModel

SCRIPT_DIR = r"C:\Users\myoun\Desktop\codex-videogen\scripts"
MODELS_DIR = r"C:\Users\myoun\Desktop\codex-videogen\engine\models"
OUTPUT_DIR = r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\potential ai story"
REMOTION_PUBLIC = r"C:\Users\myoun\Desktop\codex-videogen\remotion\public\potential-ai-story"
REMOTION_ISOLATED = r"C:\Users\myoun\Desktop\codex-videogen\remotion\public_isolated\potential-ai-story"
WORDS_JSON = r"C:\Users\myoun\Desktop\codex-videogen\remotion\src\potentialAIStoryWords.json"

SCRIPT_TEXT = (
    "Did you know a guy who was dumped for having no jawline came back six months later looking so different his ex literally dropped her coffee in disbelief? "
    "It happened to a 23-year-old student named Rayan. After getting rejected, he looked in the mirror and realized he was a chronic mouth-breather: "
    "recessed chin melting into his neck, puffy cheeks, and zero facial definition. "
    "Instead of buying fake internet jaw gadgets, Rayan scanned his face on Potential AI. "
    "The app revealed a brutal truth: his current facial score was just 3.4. But his genetic ceiling was an 8.9. "
    "Rayan locked in for 180 days. "
    "Every morning: cold water face submersion to tighten his skin, hard mewing to force forward maxilla bone pressure, and masseter tension resets. "
    "Week by week, his soft outline vanished into a razor-sharp jawline. "
    "Six months later, he walked into the downtown café where his ex worked. The room went dead silent. "
    "When she looked up, she froze mid-pour and dropped her cup right on the counter. "
    "He just smiled, took his coffee, and walked out. "
    "Look in the mirror tonight. Are you actually cooked, or are you just untapped? "
    "Comment Potential AI below to find your real score."
)

def synthesize():
    print("1. Initializing Kokoro TTS...", flush=True)
    kokoro = Kokoro(
        os.path.join(MODELS_DIR, "kokoro-v1.0.onnx"),
        os.path.join(MODELS_DIR, "voices-v1.0.bin")
    )
    
    # Natural, cinematic storytelling speed (1.10x instead of 1.35x)
    print("Synthesizing narration at natural pace (speed=1.10)...", flush=True)
    samples, sample_rate = kokoro.create(
        SCRIPT_TEXT,
        voice="am_michael",
        speed=1.10,
        lang="en-us"
    )
    
    duration = len(samples) / sample_rate
    print(f"Generated narration: {duration:.2f} seconds ({len(samples)} samples @ {sample_rate}Hz)", flush=True)
    
    wav_path = os.path.join(OUTPUT_DIR, "audio", "narration.wav")
    os.makedirs(os.path.dirname(wav_path), exist_ok=True)
    sf.write(wav_path, samples, sample_rate)
    
    for d in [REMOTION_PUBLIC, REMOTION_ISOLATED]:
        os.makedirs(d, exist_ok=True)
        sf.write(os.path.join(d, "narration.wav"), samples, sample_rate)
    print("Saved narration.wav to all destinations.", flush=True)
    
    print("\n2. Aligning words with Faster-Whisper...", flush=True)
    whisper_dir = os.path.join(MODELS_DIR, "whisper-base.en")
    whisper = WhisperModel(whisper_dir, device="cpu", compute_type="int8")
    
    # Whisper expects 16kHz float32
    audio_16k = samples[::sample_rate // 16000].astype(np.float32)
    segments, _ = whisper.transcribe(audio_16k, language="en", word_timestamps=True, beam_size=1)
    
    words_list = []
    for seg in segments:
        for w in seg.words:
            words_list.append({
                "word": w.word.strip(),
                "start": round(w.start, 2),
                "end": round(w.end, 2)
            })
            
    print(f"Captured {len(words_list)} word timestamps.", flush=True)
    
    with open(WORDS_JSON, "w", encoding="utf-8") as f:
        json.dump({"words": words_list, "duration": round(duration, 2)}, f, indent=2)
    print(f"Saved word alignments to {WORDS_JSON}", flush=True)
    
    # Save script texts
    with open(os.path.join(OUTPUT_DIR, "script.txt"), "w", encoding="utf-8") as f:
        f.write(SCRIPT_TEXT)
        
    return duration, len(words_list)

if __name__ == "__main__":
    synthesize()
