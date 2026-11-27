import asyncio
import json
import os
from pathlib import Path
from PIL import Image
import soundfile as sf
from faster_whisper import WhisperModel
import subprocess

PUBLIC_DIR = Path(r"C:\Users\myoun\Desktop\codex-videogen\remotion\public\john-model-ranking")
SRC_DIR = Path(r"C:\Users\myoun\Desktop\codex-videogen\remotion\src")
BRAIN_DIR = Path(r"C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace")
LOCAL_WHISPER_DIR = Path(r"C:\Users\myoun\Desktop\codex-videogen\engine\models\whisper-base.en")

# 1. Process and copy images
images_map = {
    "tier_d": list(BRAIN_DIR.glob("tier_d_baseline_*.jpg"))[0],
    "tier_c": list(BRAIN_DIR.glob("tier_c_skin_cleared_*.jpg"))[0],
    "tier_b": list(BRAIN_DIR.glob("tier_b_jawline_fixed_*.jpg"))[0],
    "tier_a": list(BRAIN_DIR.glob("tier_a_eyes_fixed_*.jpg"))[0],
    "tier_s": list(BRAIN_DIR.glob("tier_s_peak_model_*.jpg"))[0],
}

print("Converting and cropping images...")
for key, src_path in images_map.items():
    img = Image.open(src_path).convert("RGB")
    dest_path = PUBLIC_DIR / f"{key}.png"
    img.save(dest_path, "PNG")
    print(f"Saved full image: {dest_path}")
    
    # Create thumbnail (140x160) focusing on face
    w, h = img.size
    crop_top = int(h * 0.10)
    crop_bottom = int(h * 0.55)
    crop_height = crop_bottom - crop_top
    crop_width = int(crop_height * (140 / 160))
    crop_left = int((w - crop_width) / 2)
    crop_right = crop_left + crop_width
    
    thumb = img.crop((crop_left, crop_top, crop_right, crop_bottom))
    thumb = thumb.resize((140, 160), Image.Resampling.LANCZOS)
    thumb_path = PUBLIC_DIR / f"thumb_{key}.png"
    thumb.save(thumb_path, "PNG")
    print(f"Saved thumbnail: {thumb_path}")

# Copy Potential AI app icon
icon_src = Path(r"C:\Users\myoun\Desktop\codex-videogen\remotion\public\haircut-tier-list\potential-ai-app-icon.png")
if icon_src.exists():
    img_icon = Image.open(icon_src)
    img_icon.save(PUBLIC_DIR / "potential-ai-app-icon.png")
    print("Copied potential-ai-app-icon.png")

# 2. Whisper alignment via 16kHz mono audio
AUDIO_WAV = PUBLIC_DIR / "audio.wav"
AUDIO_16K = PUBLIC_DIR / "audio_16k.wav"

subprocess.run([
    r"C:\Users\myoun\Desktop\codex-videogen\tools\ffmpeg\bin\ffmpeg.exe",
    "-y", "-i", str(AUDIO_WAV),
    "-ar", "16000", "-ac", "1",
    str(AUDIO_16K)
], check=True)

audio_data, _ = sf.read(str(AUDIO_16K), dtype="float32")

print(f"Transcribing with local model {LOCAL_WHISPER_DIR}...")
model = WhisperModel(str(LOCAL_WHISPER_DIR), device="cpu", compute_type="int8")
segments, info = model.transcribe(audio_data, word_timestamps=True, vad_filter=False)

fps = 30
all_words = []
caption_blocks = []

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
            "endFrame": seg_words[-1]["endFrame"] + 8,
            "text": segment.text.strip(),
            "words": seg_words
        })

print(f"Transcribed {len(all_words)} words across {len(caption_blocks)} caption blocks.")

captions_file = SRC_DIR / "johnRankingCaptions.json"
with open(captions_file, "w", encoding="utf-8") as f:
    json.dump(caption_blocks, f, indent=2)
print(f"Saved captions to {captions_file}")

# Calculate scene boundaries
def find_word_frame(search_text, start_idx=0):
    terms = search_text.lower().split()
    for i in range(start_idx, len(all_words) - len(terms) + 1):
        match = True
        for j, term in enumerate(terms):
            clean_w = all_words[i+j]["text"].lower().strip(".,!?;:\"'")
            if clean_w != term:
                match = False
                break
        if match:
            return all_words[i]["startFrame"], i
    return None, start_idx

f_first, idx1 = find_word_frame("first we reset")
f_next, idx2 = find_word_frame("next fixing tongue", idx1)
f_now, idx3 = find_word_frame("now the most", idx2)
f_finally, idx4 = find_word_frame("finally dropping body", idx3)
f_summary, idx5 = find_word_frame("from a 2.0", idx4)
f_cta, idx6 = find_word_frame("comment potential ai", idx5)

print(f"Found scene transitions: First={f_first}, Next={f_next}, Now={f_now}, Finally={f_finally}, Summary={f_summary}, CTA={f_cta}")

total_frames = int(round(info.duration * fps)) + 30

# Build scenes
scenes = [
    {
        "id": "hook",
        "image": "tier_d.png",
        "startFrame": 0,
        "endFrame": f_first,
        "activeTier": "D",
        "activeScore": "2.0",
        "callouts": [
            {
                "text": "INFLAMED ACNE &\nBARRIER DAMAGE",
                "target": {"x": 580, "y": 640},
                "label": {"x": 680, "y": 380},
                "start": 50,
                "end": f_first - 10
            },
            {
                "text": "RECESSED JAW &\nMOUTH BREATHING",
                "target": {"x": 480, "y": 780},
                "label": {"x": 120, "y": 620},
                "start": 60,
                "end": f_first - 10
            }
        ]
    },
    {
        "id": "item_tier_c",
        "image": "tier_c.png",
        "prevImage": "tier_d.png",
        "startFrame": f_first,
        "endFrame": f_next,
        "activeTier": "C",
        "activeScore": "4.5",
        "wipe": {"start": f_first - 6, "end": f_first + 14},
        "cardDrop": {"tier": "C", "start": f_first + 80, "end": f_first + 98},
        "callouts": [
            {
                "text": "CLEARED DERMAL\nBARRIER",
                "target": {"x": 560, "y": 620},
                "label": {"x": 680, "y": 380},
                "start": f_first + 18,
                "end": f_next - 10
            }
        ]
    },
    {
        "id": "item_tier_b",
        "image": "tier_b.png",
        "prevImage": "tier_c.png",
        "startFrame": f_next,
        "endFrame": f_now,
        "activeTier": "B",
        "activeScore": "6.5",
        "wipe": {"start": f_next - 6, "end": f_next + 14},
        "cardDrop": {"tier": "B", "start": f_next + 80, "end": f_next + 98},
        "callouts": [
            {
                "text": "FORWARD CHIN\nPROJECTION",
                "target": {"x": 520, "y": 790},
                "label": {"x": 680, "y": 480},
                "start": f_next + 18,
                "end": f_now - 10
            },
            {
                "text": "SHARP GONIAL\nANGLE",
                "target": {"x": 620, "y": 720},
                "label": {"x": 680, "y": 280},
                "start": f_next + 28,
                "end": f_now - 10
            }
        ]
    },
    {
        "id": "item_tier_a",
        "image": "tier_a.png",
        "prevImage": "tier_b.png",
        "startFrame": f_now,
        "endFrame": f_finally,
        "activeTier": "A",
        "activeScore": "8.0",
        "wipe": {"start": f_now - 6, "end": f_now + 14},
        "cardDrop": {"tier": "A", "start": f_now + 75, "end": f_now + 93},
        "callouts": [
            {
                "text": "POSITIVE CANTHAL\nTILT",
                "target": {"x": 580, "y": 510},
                "label": {"x": 680, "y": 280},
                "start": f_now + 18,
                "end": f_finally - 10
            },
            {
                "text": "HOODED HUNTER\nEYES",
                "target": {"x": 480, "y": 510},
                "label": {"x": 120, "y": 340},
                "start": f_now + 28,
                "end": f_finally - 10
            }
        ]
    },
    {
        "id": "item_tier_s",
        "image": "tier_s.png",
        "prevImage": "tier_a.png",
        "startFrame": f_finally,
        "endFrame": f_summary,
        "activeTier": "S",
        "activeScore": "9.8",
        "wipe": {"start": f_finally - 6, "end": f_finally + 14},
        "cardDrop": {"tier": "S", "start": f_finally + 80, "end": f_finally + 98},
        "callouts": [
            {
                "text": "HOLLOW CHEEKBONES",
                "target": {"x": 450, "y": 640},
                "label": {"x": 120, "y": 420},
                "start": f_finally + 18,
                "end": f_summary - 10
            },
            {
                "text": "PRECISION SKIN\nTAPER",
                "target": {"x": 620, "y": 380},
                "label": {"x": 680, "y": 200},
                "start": f_finally + 28,
                "end": f_summary - 10
            }
        ]
    },
    {
        "id": "summary",
        "startFrame": f_summary,
        "endFrame": f_cta,
        "glidingTierList": {
            "startLeft": 60,
            "endLeft": 390,
            "startScale": 1.0,
            "endScale": 1.25
        }
    },
    {
        "id": "cta",
        "startFrame": f_cta,
        "endFrame": total_frames,
        "ctaText": "Comment POTENTIAL AI",
        "commentsCard": True
    }
]

timing_output = {
    "fps": fps,
    "totalFrames": total_frames,
    "scenes": scenes
}

timing_file = SRC_DIR / "johnRankingTiming.json"
with open(timing_file, "w", encoding="utf-8") as f:
    json.dump(timing_output, f, indent=2)
print(f"Saved timing to {timing_file} (Total frames: {total_frames})")
