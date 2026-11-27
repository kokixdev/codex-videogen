import json
from pathlib import Path

PUBLIC_DIR = Path(r"C:\Users\myoun\Desktop\codex-videogen\remotion\public\john-model-ranking")
SRC_DIR = Path(r"C:\Users\myoun\Desktop\codex-videogen\remotion\src")

captions_file = SRC_DIR / "johnRankingCaptions.json"
captions = json.load(open(captions_file, encoding="utf-8"))

# Clean caption texts for high aesthetic presentation while keeping exact frame timestamps
replacements = {
    "job,": "jaw,",
    "candle": "canthal",
    "the cedar": "masseter",
    "cedar": "masseter",
    "cuff.": "cut.",
    "A-tier.": "S-tier.",
    "potential AI": "POTENTIAL AI",
    "potential ai": "POTENTIAL AI",
}

for cap in captions:
    for old_str, new_str in replacements.items():
        if old_str in cap["text"]:
            cap["text"] = cap["text"].replace(old_str, new_str)
    for w in cap["words"]:
        for old_str, new_str in replacements.items():
            if old_str.lower() == w["text"].lower().strip(".,!?;:"):
                # preserve punctuation
                has_comma = w["text"].endswith(",")
                has_period = w["text"].endswith(".")
                w["text"] = new_str.strip(".,!?") + ("," if has_comma else "") + ("." if has_period else "")

with open(captions_file, "w", encoding="utf-8") as f:
    json.dump(captions, f, indent=2)
print("Updated and cleaned johnRankingCaptions.json")

# Transitions based on verified timestamps
f_first = 397    # "First, we reset..."
f_next = 769     # "Next, fixing tongue..."
f_now = 1090     # "Now the most critical..."
f_finally = 1481 # "Finally, dropping body..."
f_summary = 1845 # "From a 2.0 D-tier..."
f_cta = 2072     # "Comment POTENTIAL AI..."
total_frames = 2320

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
                "end": f_first - 15
            },
            {
                "text": "RECESSED JAW &\nMOUTH BREATHING",
                "target": {"x": 480, "y": 790},
                "label": {"x": 100, "y": 620},
                "start": 120,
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
        "cardDrop": {"tier": "C", "start": f_first + 180, "end": f_first + 198},
        "callouts": [
            {
                "text": "CLEARED DERMAL\nBARRIER",
                "target": {"x": 560, "y": 620},
                "label": {"x": 680, "y": 380},
                "start": f_first + 20,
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
        "cardDrop": {"tier": "B", "start": f_next + 185, "end": f_next + 203},
        "callouts": [
            {
                "text": "FORWARD CHIN\nPROJECTION",
                "target": {"x": 520, "y": 790},
                "label": {"x": 680, "y": 480},
                "start": f_next + 20,
                "end": f_now - 15
            },
            {
                "text": "SHARP GONIAL\nANGLE",
                "target": {"x": 620, "y": 720},
                "label": {"x": 680, "y": 280},
                "start": f_next + 70,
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
        "cardDrop": {"tier": "A", "start": f_now + 215, "end": f_now + 233},
        "callouts": [
            {
                "text": "POSITIVE CANTHAL\nTILT",
                "target": {"x": 580, "y": 510},
                "label": {"x": 680, "y": 280},
                "start": f_now + 20,
                "end": f_finally - 15
            },
            {
                "text": "HOODED HUNTER\nEYES",
                "target": {"x": 480, "y": 510},
                "label": {"x": 100, "y": 340},
                "start": f_now + 80,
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
        "cardDrop": {"tier": "S", "start": f_finally + 120, "end": f_finally + 138},
        "callouts": [
            {
                "text": "HOLLOW CHEEKBONES",
                "target": {"x": 450, "y": 640},
                "label": {"x": 100, "y": 420},
                "start": f_finally + 20,
                "end": f_summary - 15
            },
            {
                "text": "PRECISION SKIN\nTAPER",
                "target": {"x": 620, "y": 380},
                "label": {"x": 680, "y": 200},
                "start": f_finally + 70,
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
    "fps": 30,
    "totalFrames": total_frames,
    "scenes": scenes
}

timing_file = SRC_DIR / "johnRankingTiming.json"
with open(timing_file, "w", encoding="utf-8") as f:
    json.dump(timing_output, f, indent=2)
print(f"Saved verified timing specification to {timing_file} (Total: {total_frames} frames)")
