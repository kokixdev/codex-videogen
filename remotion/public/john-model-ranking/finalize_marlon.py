import json
from pathlib import Path

SRC_DIR = Path(r"C:\Users\myoun\Desktop\codex-videogen\remotion\src")
captions_file = SRC_DIR / "johnRankingCaptions.json"
captions = json.load(open(captions_file, encoding="utf-8"))

# Text cleaning
replacements = {
    "candle tilt": "canthal tilt",
    "candle": "canthal",
    "Magger": "mogger",
    "magger": "mogger",
    "de-bloating": "debloating",
    "potential AI": "POTENTIAL AI",
    "potential ai": "POTENTIAL AI",
    "2 .0": "2.0",
    "4 .5": "4.5",
    "6 .5": "6.5",
    "8 .0": "8.0",
    "9 .8": "9.8",
    "D -tier": "D-tier",
    "C -tier": "C-tier",
    "B -tier": "B-tier",
}

for cap in captions:
    t = cap["text"]
    for old_k, new_v in replacements.items():
        t = t.replace(old_k, new_v)
    if "9.8" in t and "A-tier" in t:
        t = t.replace("A-tier", "S-tier")
    cap["text"] = t
    
    for w in cap["words"]:
        for old_k, new_v in replacements.items():
            if old_k.lower() == w["text"].lower().strip(".,!?;:\"'"):
                has_comma = w["text"].endswith(",")
                has_period = w["text"].endswith(".")
                w["text"] = new_v.strip(".,!?") + ("," if has_comma else "") + ("." if has_period else "")
        if w["text"] in ["A-tier.", "A-tier", "A -tier.", "A -tier"]:
            # If after 9.8, change to S-tier
            if cap["startFrame"] >= 1800:
                w["text"] = "S-tier."

with open(captions_file, "w", encoding="utf-8") as f:
    json.dump(captions, f, indent=2)
print("Cleaned captions saved to", captions_file)

# Precise scene boundaries
f_first = 455
f_next = 809
f_now = 1219
f_finally = 1646
f_summary = 2035
f_cta = 2210
total_frames = 2451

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
                "start": 50,
                "end": f_first - 15
            },
            {
                "text": "MOUTH-BREATHER\nJAW",
                "target": {"x": 480, "y": 1120},
                "label": {"x": 80, "y": 1050},
                "start": 100,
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
        "cardDrop": {"tier": "B", "start": f_next + 150, "end": f_next + 168},
        "callouts": [
            {
                "text": "FORWARD JAW\nGROWTH",
                "target": {"x": 520, "y": 1140},
                "label": {"x": 680, "y": 1050},
                "start": f_next + 20,
                "end": f_now - 15
            },
            {
                "text": "RAZOR-SHARP\nJAWLINE",
                "target": {"x": 760, "y": 1020},
                "label": {"x": 680, "y": 850},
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
        "cardDrop": {"tier": "A", "start": f_now + 180, "end": f_now + 198},
        "callouts": [
            {
                "text": "POSITIVE CANTHAL\nTILT",
                "target": {"x": 710, "y": 650},
                "label": {"x": 680, "y": 680},
                "start": f_now + 20,
                "end": f_finally - 15
            },
            {
                "text": "HOODED HUNTER\nEYES",
                "target": {"x": 370, "y": 650},
                "label": {"x": 80, "y": 680},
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
        "cardDrop": {"tier": "S", "start": f_finally + 110, "end": f_finally + 128},
        "callouts": [
            {
                "text": "HOLLOW CHEEKBONES",
                "target": {"x": 320, "y": 830},
                "label": {"x": 80, "y": 860},
                "start": f_finally + 20,
                "end": f_summary - 15
            },
            {
                "text": "CRISP SKIN\nTAPER",
                "target": {"x": 720, "y": 480},
                "label": {"x": 680, "y": 380},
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
    "fps": 30,
    "totalFrames": total_frames,
    "scenes": scenes
}

timing_file = SRC_DIR / "johnRankingTiming.json"
with open(timing_file, "w", encoding="utf-8") as f:
    json.dump(timing_output, f, indent=2)
print("Timing saved to", timing_file, "(Total frames:", total_frames, ")")
