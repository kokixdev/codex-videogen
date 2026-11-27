import asyncio
import json
import os
from pathlib import Path
import soundfile as sf
from faster_whisper import WhisperModel
import subprocess
import edge_tts

PUBLIC_DIR = Path(r"C:\Users\myoun\Desktop\codex-videogen\remotion\public\john-model-ranking")
SRC_DIR = Path(r"C:\Users\myoun\Desktop\codex-videogen\remotion\src")
LOCAL_WHISPER_DIR = Path(r"C:\Users\myoun\Desktop\codex-videogen\engine\models\whisper-base.en")
FFMPEG = r"C:\Users\myoun\Desktop\codex-videogen\tools\ffmpeg\bin\ffmpeg.exe"

AUDIO_MP3 = PUBLIC_DIR / "audio.mp3"
AUDIO_WAV = PUBLIC_DIR / "audio.wav"
AUDIO_16K = PUBLIC_DIR / "audio_16k.wav"

APPROVED_SCRIPT = (
    "Could Marlon actually become a male model? Right now, he's sitting at a 2.0 in D-tier. "
    "Total prey eyes, mouth-breather jaw, and wrecked skin. People thought he was cooked. But watch him ascend. "
    "First, the skin glow-up. Nailing the barrier and clearing active acne takes him straight to glass skin. "
    "That alone jumps him to a 4.5 in C-tier. No longer invisible. "
    "Next, forward growth. Fixing mouth breathing and locking in tongue posture sharpens his jawline like a razor. "
    "He leaps to a 6.5 in B-tier. The bone structure is finally waking up. "
    "Now the real cheat code: the eye area. Debuffing dark bags and flipping from prey eyes to positive canthal tilt "
    "unlocks hooded hunter eyes. He's at an 8.0 in A-tier. The gaze changes everything. "
    "Finally, debloating for chiseled hollow cheekbones and finishing with a crisp skin taper buzzcut. "
    "He maxes out at a 9.8 in S-tier. Full male model synergy. Absolute mogger status. "
    "From a 2.0 D-tier to a 9.8 S-tier. You're not cooked—you're just untuned. "
    "Comment POTENTIAL AI below to scan your facial rating and find out your real ceiling."
)

async def synthesize():
    print("Synthesizing narration with edge-tts...")
    communicate = edge_tts.Communicate(APPROVED_SCRIPT, "en-US-ChristopherNeural", rate="+8%")
    await communicate.save(str(AUDIO_MP3))
    print(f"Saved {AUDIO_MP3}")

    # Transcode to 44.1kHz stereo WAV for master playback
    subprocess.run([
        FFMPEG, "-y", "-i", str(AUDIO_MP3),
        "-ar", "44100", "-ac", "2",
        str(AUDIO_WAV)
    ], check=True)

    # Transcode to 16kHz mono WAV for Whisper
    subprocess.run([
        FFMPEG, "-y", "-i", str(AUDIO_MP3),
        "-ar", "16000", "-ac", "1",
        str(AUDIO_16K)
    ], check=True)
    print("Transcoded audio files.")

def align():
    print("Aligning audio with faster-whisper...")
    audio_data, _ = sf.read(str(AUDIO_16K), dtype="float32")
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

    # Merge hyphenated tokens / split numbers in words
    for cap in caption_blocks:
        new_words = []
        words = cap["words"]
        i = 0
        while i < len(words):
            w = words[i]
            next_w = words[i+1] if i + 1 < len(words) else None
            if next_w and (next_w["text"].startswith(".") or next_w["text"].startswith("-")):
                merged_text = w["text"] + next_w["text"]
                merged_word = {
                    "text": merged_text,
                    "startFrame": w["startFrame"],
                    "endFrame": next_w["endFrame"],
                    "start": w["start"],
                    "end": next_w["end"]
                }
                new_words.append(merged_word)
                i += 2
                continue
            new_words.append(w)
            i += 1

        cap["words"] = new_words
        cap["text"] = " ".join(w["text"] for w in new_words)

    # Save captions
    captions_file = SRC_DIR / "johnRankingCaptions.json"
    with open(captions_file, "w", encoding="utf-8") as f:
        json.dump(caption_blocks, f, indent=2)
    print(f"Saved captions to {captions_file}")

    # Find transitions
    def find_phrase_frame(search_text, start_idx=0):
        terms = search_text.lower().split()
        for i in range(start_idx, len(all_words) - len(terms) + 1):
            match = True
            for j, term in enumerate(terms):
                clean_w = all_words[i+j]["text"].lower().strip(".,!?;:\"'—-")
                if clean_w != term:
                    match = False
                    break
            if match:
                return all_words[i]["startFrame"], i
        return None, start_idx

    f_first, idx1 = find_phrase_frame("first the skin")
    f_next, idx2 = find_phrase_frame("next forward growth", idx1)
    f_now, idx3 = find_phrase_frame("now the real", idx2)
    f_finally, idx4 = find_phrase_frame("finally debloating", idx3)
    f_summary, idx5 = find_phrase_frame("from a", idx4)
    f_cta, idx6 = find_phrase_frame("comment potential ai", idx5)

    print(f"Transitions: First={f_first}, Next={f_next}, Now={f_now}, Finally={f_finally}, Summary={f_summary}, CTA={f_cta}")

    total_frames = int(round(info.duration * fps)) + 30
    print(f"Total Duration: {info.duration:.2f}s -> {total_frames} frames")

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
                    "text": "WRECKED SKIN\nBARRIER",
                    "target": {"x": 680, "y": 880},
                    "label": {"x": 680, "y": 700},
                    "start": 40,
                    "end": f_first - 15
                },
                {
                    "text": "MOUTH-BREATHER\nJAW",
                    "target": {"x": 480, "y": 1120},
                    "label": {"x": 80, "y": 1050},
                    "start": 90,
                    "end": f_first - 15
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
            "wipe": {"start": f_first - 6, "end": f_first + 16},
            "cardDrop": {"tier": "C", "start": f_first + 150, "end": f_first + 168},
            "callouts": [
                {
                    "text": "GLASS SKIN\nRESET",
                    "target": {"x": 680, "y": 880},
                    "label": {"x": 680, "y": 700},
                    "start": f_first + 18,
                    "end": f_next - 15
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
            "wipe": {"start": f_next - 6, "end": f_next + 16},
            "cardDrop": {"tier": "B", "start": f_next + 150, "end": f_next + 168},
            "callouts": [
                {
                    "text": "FORWARD JAW\nGROWTH",
                    "target": {"x": 520, "y": 1140},
                    "label": {"x": 680, "y": 1050},
                    "start": f_next + 18,
                    "end": f_now - 15
                },
                {
                    "text": "RAZOR-SHARP\nJAWLINE",
                    "target": {"x": 760, "y": 1020},
                    "label": {"x": 680, "y": 850},
                    "start": f_next + 60,
                    "end": f_now - 15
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
            "wipe": {"start": f_now - 6, "end": f_now + 16},
            "cardDrop": {"tier": "A", "start": f_now + 180, "end": f_now + 198},
            "callouts": [
                {
                    "text": "POSITIVE CANTHAL\nTILT",
                    "target": {"x": 710, "y": 650},
                    "label": {"x": 680, "y": 680},
                    "start": f_now + 18,
                    "end": f_finally - 15
                },
                {
                    "text": "HOODED HUNTER\nEYES",
                    "target": {"x": 370, "y": 650},
                    "label": {"x": 80, "y": 680},
                    "start": f_now + 75,
                    "end": f_finally - 15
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
            "wipe": {"start": f_finally - 6, "end": f_finally + 16},
            "cardDrop": {"tier": "S", "start": f_finally + 110, "end": f_finally + 128},
            "callouts": [
                {
                    "text": "HOLLOW CHEEKBONES",
                    "target": {"x": 320, "y": 830},
                    "label": {"x": 80, "y": 860},
                    "start": f_finally + 18,
                    "end": f_summary - 15
                },
                {
                    "text": "CRISP SKIN\nTAPER",
                    "target": {"x": 720, "y": 480},
                    "label": {"x": 680, "y": 380},
                    "start": f_finally + 65,
                    "end": f_summary - 15
                }
            ]
        },
        {
            "id": "summary",
            "startFrame": f_summary,
            "endFrame": f_cta,
            "glidingTierList": {
                "startLeft": 60,
                "endLeft": 378,
                "startScale": 1.0,
                "endScale": 1.35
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
    print(f"Saved timing to {timing_file} (Total: {total_frames} frames)")

if __name__ == "__main__":
    asyncio.run(synthesize())
    align()
