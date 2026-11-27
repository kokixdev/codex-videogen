import asyncio
import json
import os
from pathlib import Path
import edge_tts
from faster_whisper import WhisperModel
import subprocess

OUT_DIR = Path(r"C:\Users\myoun\Desktop\codex-videogen\remotion\public\john-model-ranking")
SRC_DIR = Path(r"C:\Users\myoun\Desktop\codex-videogen\remotion\src")
OUT_DIR.mkdir(parents=True, exist_ok=True)

AUDIO_MP3 = OUT_DIR / "audio.mp3"
AUDIO_WAV = OUT_DIR / "audio.wav"

# Script with scene markers
SCENES_SCRIPT = [
    {
        "id": "hook",
        "tier": None,
        "text": "How would John look as a male model? He started with a 2.0 rating. Recessed jaw, negative canthal tilt, and damaged skin barrier. But watch how every feature gets unlocked."
    },
    {
        "id": "item_tier_c",
        "tier": "C",
        "score": "4.5",
        "text": "First, we reset his skin barrier. Clearing active inflammation and hyperpigmentation alone instantly jumps him from a 2.0 to a 4.5 in C-tier. Clean canvas unlocked."
    },
    {
        "id": "item_tier_b",
        "tier": "B",
        "score": "6.5",
        "text": "Next, fixing tongue posture and neck alignment. Pulling the hyoid tight and developing masseter tone brings out his jawline definition, leaping straight to a 6.5 in B-tier."
    },
    {
        "id": "item_tier_a",
        "tier": "A",
        "score": "8.0",
        "text": "Now the most critical feature: the peri-orbital area. Debuffing dark circles and correcting his eye slant into a positive canthal tilt unlocks an 8.0 rating in A-tier. The gaze changes everything."
    },
    {
        "id": "item_tier_s",
        "tier": "S",
        "score": "9.8",
        "text": "Finally, dropping body fat for hollow cheekbones and finishing with a tailored razor-fade buzzcut. He maxes out his genetic ceiling at a 9.8 in S-tier. Total facial synergy."
    },
    {
        "id": "summary",
        "tier": None,
        "text": "From a 2.0 D-tier to a 9.8 S-tier. Most guys aren't cooked—they're just untuned."
    },
    {
        "id": "cta",
        "tier": None,
        "text": "Comment POTENTIAL AI below, and we'll scan your facial rating and show you how to unlock your peak potential."
    }
]

FULL_TEXT = " ".join(s["text"] for s in SCENES_SCRIPT)

async def generate_speech():
    communicate = edge_tts.Communicate(FULL_TEXT, "en-US-ChristopherNeural", rate="+8%")
    await communicate.save(str(AUDIO_MP3))
    print(f"Saved {AUDIO_MP3}")
    
    # Convert to WAV with ffmpeg for precise Whisper alignment and Remotion compatibility
    subprocess.run([
        r"C:\Users\myoun\Desktop\codex-videogen\tools\ffmpeg\bin\ffmpeg.exe",
        "-y", "-i", str(AUDIO_MP3),
        "-ar", "44100", "-ac", "2",
        str(AUDIO_WAV)
    ], check=True)
    print(f"Saved {AUDIO_WAV}")

def align_words():
    print("Aligning words with faster-whisper...")
    model = WhisperModel("small", device="cpu", compute_type="int8")
    segments, info = model.transcribe(str(AUDIO_WAV), word_timestamps=True, vad_filter=False)
    
    all_words = []
    caption_blocks = []
    
    fps = 30
    for segment in segments:
        seg_words = []
        for w in segment.words or []:
            start_f = max(0, int(round(w.start * fps)))
            end_f = max(start_f + 1, int(round(w.end * fps)))
            cleaned_word = w.word.strip()
            word_obj = {
                "text": cleaned_word,
                "startFrame": start_f,
                "endFrame": end_f,
                "start": round(w.start, 2),
                "end": round(w.end, 2)
            }
            seg_words.append(word_obj)
            all_words.append(word_obj)
            
        if seg_words:
            caption_blocks.append({
                "startFrame": seg_words[0]["startFrame"],
                "endFrame": seg_words[-1]["endFrame"] + 10,
                "text": segment.text.strip(),
                "words": seg_words
            })
            
    print(f"Transcribed {len(all_words)} words across {len(caption_blocks)} caption segments.")
    
    # Save captions
    captions_file = SRC_DIR / "johnRankingCaptions.json"
    with open(captions_file, "w", encoding="utf-8") as f:
        json.dump(caption_blocks, f, indent=2)
    print(f"Saved {captions_file}")
    
    total_duration_sec = info.duration
    total_frames = int(round(total_duration_sec * fps)) + 45 # add buffer at end
    print(f"Audio duration: {total_duration_sec:.2f}s -> {total_frames} frames @ {fps}fps")
    
    return all_words, caption_blocks, total_frames

if __name__ == "__main__":
    asyncio.run(generate_speech())
    all_words, caption_blocks, total_frames = align_words()
