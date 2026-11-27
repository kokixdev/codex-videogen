import json
from pathlib import Path

SRC_DIR = Path(r"C:\Users\myoun\Desktop\codex-videogen\remotion\src")

# 1. Update captions
captions_file = SRC_DIR / "johnRankingCaptions.json"
captions = json.load(open(captions_file, encoding="utf-8"))

for cap in captions:
    t = cap["text"]
    t = t.replace("2 .0", "2.0").replace("2. 0", "2.0")
    t = t.replace("4 .5", "4.5").replace("4. 5", "4.5")
    t = t.replace("6 .5", "6.5").replace("6. 5", "6.5")
    t = t.replace("8 .0", "8.0").replace("8. 0", "8.0")
    t = t.replace("9 .8", "9.8").replace("9. 8", "9.8")
    t = t.replace("D -tier", "D-tier").replace("C -tier", "C-tier").replace("B -tier", "B-tier")
    t = t.replace("A -tier", "S-tier")
    t = t.replace("razor -fade", "razor fade")
    t = t.replace("periorbital", "peri-orbital")
    t = t.replace("candle tilt", "canthal tilt")
    cap["text"] = t
    for w in cap["words"]:
        wt = w["text"]
        wt = wt.replace("A-tier", "S-tier").replace("candle", "canthal")
        w["text"] = wt

with open(captions_file, "w", encoding="utf-8") as f:
    json.dump(captions, f, indent=2)
print("Updated johnRankingCaptions.json")

# 2. Update timing and exact callouts
timing_file = SRC_DIR / "johnRankingTiming.json"
timing = json.load(open(timing_file, encoding="utf-8"))

# Perfect callouts based on rendered frame visual verification
for sc in timing["scenes"]:
    if sc["id"] == "hook":
        sc["callouts"] = [
            {
                "text": "INFLAMED ACNE &\nBARRIER DAMAGE",
                "target": {"x": 680, "y": 880},
                "label": {"x": 680, "y": 700},
                "start": 50,
                "end": 380
            },
            {
                "text": "RECESSED JAW &\nMOUTH BREATHING",
                "target": {"x": 480, "y": 1120},
                "label": {"x": 80, "y": 1050},
                "start": 120,
                "end": 380
            }
        ]
    elif sc["id"] == "item_tier_c":
        sc["callouts"] = [
            {
                "text": "CLEARED DERMAL\nBARRIER",
                "target": {"x": 680, "y": 880},
                "label": {"x": 680, "y": 700},
                "start": 415,
                "end": 750
            }
        ]
    elif sc["id"] == "item_tier_b":
        sc["callouts"] = [
            {
                "text": "FORWARD CHIN\nPROJECTION",
                "target": {"x": 520, "y": 1140},
                "label": {"x": 680, "y": 1050},
                "start": 790,
                "end": 1070
            },
            {
                "text": "SHARP GONIAL\nANGLE",
                "target": {"x": 760, "y": 1020},
                "label": {"x": 680, "y": 850},
                "start": 840,
                "end": 1070
            }
        ]
    elif sc["id"] == "item_tier_a":
        sc["callouts"] = [
            {
                "text": "POSITIVE CANTHAL\nTILT",
                "target": {"x": 710, "y": 650},
                "label": {"x": 680, "y": 680},
                "start": 1110,
                "end": 1460
            },
            {
                "text": "HOODED HUNTER\nEYES",
                "target": {"x": 370, "y": 650},
                "label": {"x": 80, "y": 680},
                "start": 1170,
                "end": 1460
            }
        ]
    elif sc["id"] == "item_tier_s":
        sc["callouts"] = [
            {
                "text": "HOLLOW CHEEKBONES",
                "target": {"x": 320, "y": 830},
                "label": {"x": 80, "y": 860},
                "start": 1500,
                "end": 1830
            },
            {
                "text": "PRECISION SKIN\nTAPER",
                "target": {"x": 720, "y": 480},
                "label": {"x": 680, "y": 380},
                "start": 1550,
                "end": 1830
            }
        ]

with open(timing_file, "w", encoding="utf-8") as f:
    json.dump(timing, f, indent=2)
print("Updated johnRankingTiming.json with perfected callout coordinates")
